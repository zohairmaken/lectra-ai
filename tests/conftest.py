"""
Shared pytest fixtures for the FastAPI test suite.

- isolated_repos (autouse): points every file-backed repository (lecture,
  student, session, lecture-session, quiz, study-plan, audio-file) at fresh
  temp directories for every test, so nothing here ever touches real
  data/lectures, data/students, data/sessions.json, etc.
- fake_llm (autouse): replaces study_api's LLM client with a deterministic
  stand-in — no network/credits needed to test routing/validation/persistence.
- auth: signs up a fresh throwaway student via the real signup endpoint and
  returns headers + student_id for tests that need a logged-in session.
"""

import os
import sys
from dataclasses import dataclass

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src"))
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

import pytest

# ── Clear all LLM/API env vars so tests are hermetic regardless of .env ──────
# Without this, a local .env with GEMINI_API_KEY causes get_llm() to return a
# real Gemini client instead of FakeLLM, breaking tests like test_llm_status_configured.
_LLM_ENV_VARS = [
    "GEMINI_API_KEY", "GEMINI_MODEL", "GEMINI_BASE_URL",
    "OPENROUTER_API_KEY", "OPENROUTER_API_KEY_2", "OPENROUTER_API_KEY_3",
    "OPENROUTER_MODEL", "OPENROUTER_MODEL_2", "OPENROUTER_MODEL_3",
    "OPENROUTER_BASE_URL",
    "HF_TOKEN", "HUGGING_FACE_HUB_TOKEN",
    "GPU_TUNNEL_URL", "GPU_TUNNEL_TOKEN",
]
for _var in _LLM_ENV_VARS:
    os.environ.pop(_var, None)
from fastapi.testclient import TestClient

from backend import app
import lecture_repository
import student_repository
import session_store
import lecture_session_repository
import quiz_repository
import study_plan_repository
import audio_file_repository
import study_api
# src modules — needed to patch both sides of the bridge so get_repository()
# in backend.py sees the same isolated instance as the bridge module does.
import src.lecture_repository as _src_lecture_repo
import src.student_repository as _src_student_repo
import src.session_store as _src_session_store
import src.lecture_session_repository as _src_lsession_repo
import src.quiz_repository as _src_quiz_repo
import src.study_plan_repository as _src_studyplan_repo
import src.audio_file_repository as _src_audiofile_repo
import src.study_api as _src_study_api

client = TestClient(app)


@pytest.fixture(autouse=True)
def isolated_repos(tmp_path, monkeypatch):
    _lec = lecture_repository.LectureRepository(data_dir=str(tmp_path / "lectures"))
    _stu = student_repository.StudentRepository(data_dir=str(tmp_path / "students"))
    _ses = session_store.SessionStore(path=str(tmp_path / "sessions.json"))
    _lses = lecture_session_repository.LectureSessionRepository(data_dir=str(tmp_path / "lecture_sessions"))
    _quiz = quiz_repository.QuizRepository(data_dir=str(tmp_path / "quizzes"))
    _splan = study_plan_repository.StudyPlanRepository(data_dir=str(tmp_path / "study_plans"))
    _audio = audio_file_repository.AudioFileRepository(data_dir=str(tmp_path / "audio_files"))

    # Patch both the bridge module AND the src module so every code path
    # (backend.py imports from bridge, src modules import from each other)
    # sees the same isolated instance.
    for mod, attr, val in [
        (lecture_repository,         "_default_repo",   _lec),
        (_src_lecture_repo,          "_default_repo",   _lec),
        (student_repository,         "_default_repo",   _stu),
        (_src_student_repo,          "_default_repo",   _stu),
        (session_store,              "_default_store",  _ses),
        (_src_session_store,         "_default_store",  _ses),
        (lecture_session_repository, "_default_repo",   _lses),
        (_src_lsession_repo,         "_default_repo",   _lses),
        (quiz_repository,            "_default_repo",   _quiz),
        (_src_quiz_repo,             "_default_repo",   _quiz),
        (study_plan_repository,      "_default_repo",   _splan),
        (_src_studyplan_repo,        "_default_repo",   _splan),
        (audio_file_repository,      "_default_repo",   _audio),
        (_src_audiofile_repo,        "_default_repo",   _audio),
    ]:
        monkeypatch.setattr(mod, attr, val)
    yield


class FakeLLM:
    """Stand-in for llm_client.LLMClient — deterministic canned output, no network."""

    model = "fake-model"

    def is_configured(self):
        return True

    def complete(self, prompt, system=None, **kwargs):
        return "This is a fake LLM answer."

    def chat(self, messages, **kwargs):
        return "This is a fake LLM answer."

    def chat_stream(self, messages, **kwargs):
        """Mirrors chat()'s canned response, yielded word-by-word — enough
        for streaming-route tests to assert both incremental delivery and
        the same final text as the non-streaming path."""
        for word in "This is a fake LLM answer.".split(" "):
            yield word + " "

    def complete_json(self, prompt, system=None, **kwargs):
        # Route on a phrase unique to each study_tools prompt (careful:
        # "questions" alone is NOT unique — evaluate()'s JSON schema also
        # contains "comprehension_questions").
        if "multiple-choice" in prompt:
            return {
                "questions": [
                    {
                        "question": "What does photosynthesis produce?",
                        "options": ["Glucose", "Salt", "Iron", "Sand"],
                        "answer_index": 0,
                        "explanation": "Photosynthesis produces glucose and oxygen.",
                    }
                ]
            }
        if "study plan" in prompt:
            return {
                "plan": [
                    {
                        "day": 1,
                        "focus": "Intro",
                        "tasks": ["Read notes"],
                        "est_minutes": 30,
                    }
                ],
                "tips": ["Review daily"],
            }
        # evaluate_lecture's prompt
        return {
            "main_topics": ["Photosynthesis"],
            "difficulty": "beginner",
            "estimated_study_minutes": 30,
            "prerequisites": [],
            "comprehension_questions": ["What is photosynthesis?"],
            "summary": "A summary.",
        }


@pytest.fixture(autouse=True)
def isolated_outputs(tmp_path, monkeypatch):
    """Recap audio is written under study_api._OUTPUTS_DIR; point it at a temp
    folder so test runs never create files in the real outputs/ directory."""
    monkeypatch.setattr(study_api, "_OUTPUTS_DIR", str(tmp_path / "outputs"))
    yield


@pytest.fixture(autouse=True)
def fake_llm(monkeypatch):
    fake = FakeLLM()
    # Patch both the bridge module AND the src module — src.study_api.py
    # imports "from llm_client import get_llm" directly, so we need to patch
    # the function in both places it might be called from.
    monkeypatch.setattr(study_api, "get_llm", lambda: fake)
    monkeypatch.setattr(_src_study_api, "get_llm", lambda: fake)
    yield fake


@pytest.fixture(autouse=True)
def fake_tts(request, monkeypatch):
    """Real Piper synthesis is proved separately in test_tts_engine.py (a
    small, bounded cost worth paying once there) — that file tests the real
    tts_engine module directly, so it's excluded here or this fixture would
    fake out the very thing it's trying to verify. Every other, API-level
    test cares about the /recap route's plumbing (caching, persistence,
    auth) — a fake that writes a tiny real WAV file (so file-exists/cache
    checks still behave correctly) without invoking Piper keeps them fast.
    Tests that need the unavailable/503 path override
    tts_engine.is_available explicitly."""
    if request.module.__name__.rsplit(".", 1)[-1] == "test_tts_engine":
        yield
        return

    import tts_engine
    import wave

    monkeypatch.setattr(tts_engine, "is_available", lambda: True)

    def _fake_synthesize(text, output_path):
        os.makedirs(os.path.dirname(output_path), exist_ok=True)
        with wave.open(output_path, "wb") as f:
            f.setnchannels(1)
            f.setsampwidth(2)
            f.setframerate(16000)
            f.writeframes(b"\x00\x00" * 100)
        return True

    monkeypatch.setattr(tts_engine, "synthesize", _fake_synthesize)
    yield


@pytest.fixture(autouse=True)
def no_real_embedding_model(monkeypatch):
    """API-level tests exercise chat's plumbing (auth, retrieval wiring,
    persistence), not retrieval quality — that's rag_engine.py's own test
    suite, with a fast deterministic fake. Without this, the real
    sentence-transformers model would load on the first chat-touching test
    (a one-time ~30-45s hit per test run) purely to prove things that don't
    need real embeddings at all. Forces the TF-IDF fallback path instead,
    same as this project mocks other heavy models (DeepFilterProcessor,
    ASRProcessor, ...) out of the unit-test suite."""
    import rag_engine

    monkeypatch.setattr(rag_engine, "_get_embedding_model", lambda: None)


@dataclass
class AuthedStudent:
    headers: dict
    student_id: str
    username: str
    token: str


@pytest.fixture
def auth(isolated_repos) -> AuthedStudent:
    """Sign up a fresh throwaway student via the real /api/auth/signup route."""
    username = f"test_{os.urandom(4).hex()}"
    r = client.post(
        "/api/auth/signup", json={"username": username, "password": "Test#Pass123"}
    )
    assert r.status_code == 200, r.text
    body = r.json()
    return AuthedStudent(
        headers={"Authorization": f"Bearer {body['token']}"},
        student_id=body["student"]["id"],
        username=username,
        token=body["token"],
    )
