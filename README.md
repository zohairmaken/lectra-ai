<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:6366f1,100:a855f7&height=200&section=header&text=LECTRA%20AI&fontSize=72&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=Turn%20any%20lecture%20into%20a%20complete%20study%20kit&descAlignY=58&descAlign=50" width="100%"/>

<br/>

[![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-Vite-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tests](https://img.shields.io/badge/Tests-229%20passing-22c55e?style=for-the-badge&logo=pytest&logoColor=white)](tests/)
[![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b?style=for-the-badge)](LICENSE)

<br/>

> **Upload a lecture recording. Walk away with a full study kit.**
> Noise-cleaned audio → speaker-diarized transcript → study notes → quiz → spaced-repetition schedule → RAG chat → audio recap. Every piece is real, wired end to end, and covered by 229 automated tests.

<br/>

[**Live Demo**](#quick-start) · [**Docs**](#documentation) · [**Architecture**](#architecture) · [**Performance**](#performance)

</div>

---

## What it does

You upload an `.mp3`, `.wav`, `.mp4`, or `.mkv` lecture recording. Lectra AI runs it through a two-stage neural noise-removal chain, identifies every speaker, transcribes the whole thing with per-word confidence scores, and hands the result to a Study Assistant that generates everything a student actually needs:

| Output | What it is |
|---|---|
| **Cleaned audio** | DeepFilterNet3 → MetricGAN+ two-stage enhancement, ~39 dB SNR floor |
| **Diarized transcript** | Per-speaker segments with clickable timestamps and confidence flags |
| **Study notes** | LLM-generated, streamed token-by-token, grounded in the transcript |
| **Self-grading quiz** | Multiple-choice, generated from the lecture content |
| **Spaced-repetition schedule** | Real SM-2 algorithm over your quiz history (the same one Anki uses) |
| **Lecture evaluation** | Delivery quality, pacing, and coverage analysis |
| **RAG chat** | Ask anything about the lecture — answers grounded via semantic search |
| **Audio recap** | A short spoken summary narrated by an offline neural TTS voice (Piper) |
| **Full export** | Everything above in one Markdown file |

Nothing is stubbed. The audio pipeline runs. The LLM calls are real. The RAG retrieval uses sentence-embedding cosine similarity. The spaced repetition runs the actual SM-2 equations. The TTS renders an audio file you can listen to.

---

## Architecture

```
                        ┌─────────────────────────────────────────────────────┐
                        │                   LECTRA AI                         │
                        └─────────────────────────────────────────────────────┘

  Upload (mp3 / wav / mp4 / mkv)
         │
         ▼
  ┌──────────────────────────────────────────────────────────────────────────┐
  │                        AUDIO PIPELINE                                    │
  │                                                                          │
  │  DeepFilterNet3 ──► MetricGAN+ ──► Pyannote 3.1 ──► faster-whisper      │
  │  (bulk noise)       (residual     (speaker          (CTranslate2 ASR     │
  │                      polish)       diarization)      + confidence)       │
  │                                                                          │
  │  Optional: Voice Beautify master · Custom DSP research layer             │
  └──────────────────────────────────────────────────────────────────────────┘
         │
         │  diarized transcript + cleaned audio
         ▼
  ┌──────────────────────────────────────────────────────────────────────────┐
  │                      STUDY ASSISTANT                                     │
  │                                                                          │
  │  LLM Client (OpenRouter, provider-agnostic, multi-key rotation)          │
  │       │                                                                  │
  │       ├─► Notes & Evaluation (streaming)                                 │
  │       ├─► Quiz generation + SM-2 spaced-repetition scheduling            │
  │       ├─► RAG chat  ◄── sentence-transformers (all-MiniLM-L6-v2)        │
  │       └─► Piper TTS recap narration (fully offline)                      │
  │                                                                          │
  │  Auth: session tokens + PBKDF2 hashing, per-student data isolation       │
  │  Storage: JSON-file repositories (documented swap point for a real DB)   │
  └──────────────────────────────────────────────────────────────────────────┘
         │
         ▼
  ┌──────────────────────────────────────────────────────────────────────────┐
  │                FastAPI backend  (:8000)  +  React 19 frontend (:3000)    │
  └──────────────────────────────────────────────────────────────────────────┘
```

---

## Quick Start

### Prerequisites

- Python 3.10+
- Node.js 18+
- 8 GB RAM minimum (16 GB recommended)
- ffmpeg — bundled automatically via `imageio-ffmpeg`

### Install

```bash
git clone https://github.com/zohairmaken/lectra-ai.git
cd lectra-ai

python -m venv venv
venv\Scripts\activate          # Windows
# source venv/bin/activate     # macOS / Linux

pip install -r requirements.txt
cp .env.example .env
```

> **After cloning?** The `models/` directory is not committed. DeepFilterNet3, MetricGAN+, Whisper, and the sentence-transformer model all download automatically on first use. The only manual step is Piper TTS (audio recap voice):
> ```bash
> python -m piper.download_voices --download-dir models/piper en_US-lessac-medium
> ```
> See [models/README.md](models/README.md) for the full breakdown of what downloads where and how big each model is.

### Configure `.env`

```env
# Required for speaker diarization — accept the gated model terms at
# huggingface.co/pyannote/speaker-diarization-3.1 first
HF_TOKEN=your_huggingface_token

# Required for Study Assistant (notes / quiz / chat / recap)
# Without it those routes return a clean 503, not a crash
OPENROUTER_API_KEY=your_openrouter_key
```

Full variable reference is in [`.env.example`](.env.example).

### Run

```bash
# Backend — API on :8000, interactive docs at http://localhost:8000/docs
python backend.py

# Frontend — dev server on :3000
cd frontend && npm install && npm run dev
```

On Windows, `start_both.bat` opens both in separate terminal windows.

**Docker:**

```bash
docker-compose up --build
```

**CLI (no server required):**

```bash
python clean_voice.py input.mp3
python clean_voice.py audio.wav --transcript --transcript-format srt
python clean_voice.py ./folder/                # batch mode
```

---

## Project Structure

```
lectra-ai/
│
├── backend.py                        # FastAPI entry point — audio pipeline routes + study API
├── clean_voice.py                    # Standalone CLI, runs the full pipeline without a server
├── config.yaml                       # Single source of truth for all pipeline stage settings
│
├── src/                              # All application code
│   │
│   ├── pipeline.py                   # Orchestrates the full audio pipeline
│   ├── deepfilter_processor.py       # Stage 1 noise removal — DeepFilterNet3
│   ├── metricgan_processor.py        # Stage 2 noise polish — MetricGAN+ (SpeechBrain)
│   ├── diarization.py                # Speaker diarization — Pyannote 3.1
│   ├── asr_processor.py              # Transcription — faster-whisper + per-word confidence
│   ├── vad_processor.py              # Voice activity detection
│   ├── voice_beautify.py             # Optional post-chain master (tone, loudness, air)
│   ├── target_voice_isolation.py     # Target speaker isolation
│   ├── speaker_confidence_gate.py    # Low-confidence segment flagging
│   ├── media_loader.py               # Audio/video loading and format conversion
│   │
│   ├── study_api.py                  # Study Assistant REST routes (notes/quiz/chat/recap…)
│   ├── study_tools.py                # LLM orchestration for each study feature
│   ├── llm_client.py                 # Provider-agnostic LLM client, retry + multi-key rotation
│   ├── rag_engine.py                 # Semantic search — sentence-transformers + TF-IDF fallback
│   ├── spaced_repetition.py          # SM-2 algorithm over real quiz-score history
│   ├── tts_engine.py                 # Piper TTS audio recap generation (fully offline)
│   ├── document_extractor.py         # Transcript segmentation and chunking for RAG
│   │
│   ├── auth_api.py                   # Auth routes — signup / login / logout
│   ├── auth_utils.py                 # PBKDF2 hashing, session token generation
│   ├── student_repository.py         # Student record persistence
│   ├── session_store.py              # In-memory session management
│   ├── lecture_repository.py         # Lecture record persistence
│   ├── lecture_session_repository.py # Active lecture session tracking
│   ├── quiz_repository.py            # Quiz persistence
│   ├── study_plan_repository.py      # Study plan persistence
│   ├── audio_file_repository.py      # Processed audio file management
│   ├── cache_manager.py              # Result caching layer
│   │
│   ├── optimized_utils.py            # Numba/SIMD-accelerated audio math
│   ├── adaptive_router.py            # [academic] Adaptive processing router
│   ├── spectral_restoration.py       # [academic] Spectral restoration module
│   ├── audio_quality_metrics.py      # [academic] Nine-metric audio quality scorer
│   ├── audio_quality_profiler.py     # [academic] Input quality profiler
│   └── _torch_compat.py              # Windows DLL and torchaudio shim (loads first)
│
├── frontend/                         # React 19 + TypeScript + Vite + Tailwind v4
│   └── src/
│       ├── components/               # Audio player, transcript, quiz, chat, notes UI
│       └── pages/                    # Dashboard, lecture view, auth pages
│
├── tests/                            # 229 tests — pipeline, auth, study API, RAG, TTS, SM-2
├── docs/                             # Architecture, pipeline deep-dives, API references
├── data/                             # Sample audio and test fixtures
├── scripts/                          # Utility and maintenance scripts
├── docker-compose.yml
├── Dockerfile
├── requirements.txt
├── .env.example
└── AUDIT_REPORT.md                   # Evidence-cited audit of every claim in this repo
```

---

## Audio Pipeline — Deep Dive

The pipeline is a strict linear chain. Each stage's output is the next stage's input.

### Stage 1 — DeepFilterNet3

A real-time-capable deep neural network trained specifically on speech enhancement. Configured at 30 dB attenuation with post-filter disabled — the post-filter trades quiet consonants for a marginally lower noise floor, which degrades transcription accuracy more than it helps.

### Stage 2 — MetricGAN+ (SpeechBrain)

A GAN-based enhancer trained to maximize PESQ (perceptual speech quality). It cleans the residual noise that DeepFilterNet3 leaves — the two models handle different frequency-domain characteristics, which is why both together reach ~39 dB SNR when neither alone does.

### Stage 3 — Pyannote 3.1 Speaker Diarization

Identifies who is speaking in each segment. Runs both speech detection and per-speaker attribution. The diarization output drives segment boundaries for transcription — faster-whisper gets speaker-labelled slices, not one continuous stream.

### Stage 4 — faster-whisper (CTranslate2)

CTranslate2-optimized Whisper inference. Per-segment and per-word confidence scores are retained and surfaced in the transcript — not discarded, not averaged away. Low-confidence lines are flagged in the UI rather than presented as equally certain.

### Optional layers

| Layer | Default | What it does |
|---|---|---|
| Voice Beautify | Off | Adaptive EQ, loudness leveling, high-band air. SNR-guarded so it cannot add noise back. |
| Custom DSP research layer | Off | Input quality profiler, spectral restoration, nine-metric scorer, adaptive router, Numba benchmark helpers. For academic demonstration. Enable via `config.yaml`. |
| GPU Tunnel | Off | Offloads the pipeline to a Kaggle GPU worker via Cloudflare Tunnel. See `gpu_tunnel/`. |

Full pipeline reference: [docs/NOISE_REMOVAL_AND_DIARIZATION.md](docs/NOISE_REMOVAL_AND_DIARIZATION.md)

---

## Study Assistant — Deep Dive

### Real accounts and data isolation

Signup, login, and sessions are real. A lecture belongs to exactly one student account and is not visible to any other. Passwords are hashed with PBKDF2. Sessions use secure random tokens.

### Notes and evaluation — streaming

Notes and lecture evaluation are streamed token-by-token from the LLM as they are written, not sent as one blocking response after a 30-second wait. The frontend renders each token as it arrives.

### RAG chat — real semantic search

The RAG engine embeds the transcript with `sentence-transformers/all-MiniLM-L6-v2` and retrieves the most relevant passages by cosine similarity for each chat question. If the sentence-transformer model cannot load (no internet, missing model files), it falls back to TF-IDF overlap automatically — the chat still works, just with keyword matching instead of semantic understanding.

### Spaced repetition — real SM-2

The review schedule is not improvised by the LLM. It runs the actual SM-2 algorithm — the same equations Anki uses — over the student's real quiz-score history to compute a next-review date with an evidence-based interval.

### LLM client — provider-agnostic, resilient

The LLM client targets the OpenAI-compatible API (OpenRouter by default). It retries with exponential backoff on transient errors, rotates to a second or third API key on key-exhaustion or persistent rate-limiting, and handles empty-response edge cases. A single key failure does not fail the request.

### Audio recap — offline neural TTS

Piper generates the recap audio fully offline — no cloud TTS API, no network call. The output is a real `.wav` file the frontend plays back.

Full Study Assistant API reference: [docs/STUDY_ASSISTANT.md](docs/STUDY_ASSISTANT.md)

---

## Configuration

All pipeline stage switches live in `config.yaml`:

```yaml
deepfilternet:
  atten_lim_db: 30        # noise suppression strength
  post_filter: false       # off → preserves quiet consonants

neural_enhancer:
  enabled: true            # MetricGAN+ final polish

beautify:
  enabled: false           # optional master, off by default

diarization:
  enabled: true
  min_speakers: 1
  max_speakers: 10

asr:
  model: "turbo"           # turbo | large-v3 | large | medium | small | base | tiny
  language: null            # null = auto-detect
```

---

## Performance

Measured on a 2-core CPU with no GPU, against a 2.3-minute real lecture recording:

| Stage | Time | % of total |
|---|---|---|
| DeepFilterNet3 | ~18 s | ~8% |
| MetricGAN+ | ~12 s | ~5% |
| Pyannote diarization | ~8 min | ~43% |
| faster-whisper ASR | ~3 min | ~38% |
| Study Assistant (notes + quiz + schedule) | ~30–60 s | ~6% |
| **Total** | **~11 min** | **—** |

That is **~4.7× real-time**, down from ~21× after two verified fixes: single-pass transcription and batched diarization inference. Two further optimizations were tested and rejected — they measurably degraded transcription accuracy.

Closing the remaining gap requires a GPU or an accepted quality trade-off. The numbers above are real. They are not presented as anything other than what they are.

---

## Testing

```bash
pytest tests/                                                   # full suite (229 tests)
pytest tests/test_pipeline.py -v                                 # audio pipeline
pytest tests/test_study_api.py -v                                # Study Assistant API
pytest tests/test_rag_engine.py -v                               # RAG retrieval
pytest tests/test_spaced_repetition.py tests/test_tts_engine.py # SM-2 + TTS
pytest --cov=src tests/                                          # with coverage
```

Coverage spans the full audio pipeline, the auth layer, every Study Assistant endpoint, RAG retrieval (embedding path and TF-IDF fallback), SM-2 scheduling, Piper TTS, ASR confidence scoring, and the LLM client's retry/rotation logic. A meaningful share of these was verified against real models and a live LLM, not exclusively mocks — see [AUDIT_REPORT.md](AUDIT_REPORT.md) for the full breakdown.

---

## Documentation

| Document | What's in it |
|---|---|
| [NOISE_REMOVAL_AND_DIARIZATION.md](docs/NOISE_REMOVAL_AND_DIARIZATION.md) | Full signal chain, stage-by-stage engineering decisions, configuration reference |
| [PIPELINE_EXPLAINED.md](docs/PIPELINE_EXPLAINED.md) | The same pipeline in plain language, without jargon |
| [STUDY_ASSISTANT.md](docs/STUDY_ASSISTANT.md) | Full REST API reference for every Study Assistant endpoint |
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | System design, component relationships, data flow |
| [CUSTOM_DSP.md](docs/CUSTOM_DSP.md) | The academic DSP layer — API reference, benchmark numbers |
| [OPTIMIZATION.md](docs/OPTIMIZATION.md) | CPU optimization techniques and what was tried |
| [INTEGRATION.md](docs/INTEGRATION.md) | How to wire the custom DSP modules into the production chain |
| [DEPENDENCIES.md](docs/DEPENDENCIES.md) | Every dependency and why it's there |
| [AUDIT_REPORT.md](AUDIT_REPORT.md) | Evidence-cited audit — every claim in this repo backed by a live test, not asserted |

---

## Technology Stack

| Layer | Technology |
|---|---|
| Backend | FastAPI + Python 3.11 |
| Frontend | React 19 + TypeScript + Vite + Tailwind v4 |
| Noise removal stage 1 | DeepFilterNet3 |
| Noise removal stage 2 | MetricGAN+ (SpeechBrain) |
| Speaker diarization | Pyannote 3.1 |
| Speech recognition | faster-whisper (CTranslate2) |
| RAG retrieval | sentence-transformers (`all-MiniLM-L6-v2`) + TF-IDF fallback |
| LLM | OpenRouter — provider-agnostic, OpenAI-compatible, multi-key rotation |
| TTS | Piper — fully offline neural text-to-speech |
| Auth | PBKDF2 password hashing + secure session tokens |
| DSP acceleration | NumPy · SciPy · Numba |
| Storage | JSON-file repositories (documented swap point for a real DB) |
| Containerization | Docker + docker-compose |
| Testing | pytest (229 tests) |

---

## Roadmap

Items still genuinely open, from the project's own audit — not aspirational:

- **GPU support** — largest remaining performance gap; a `device` config switch on top of the existing pipeline is the path forward.
- **Topic-level weak-area detection** — per-question quiz feedback and spaced-repetition history both exist; the computation to surface "you're weak on topic X" does not yet.
- **Real database** — the JSON-file storage is a disclosed, documented placeholder. Every repository module's docstring names it as the swap point.
- **Multi-language transcription** — faster-whisper already supports it; not yet exposed through the Study Assistant end to end.
- **`QuizResult` as its own repository** — currently still embedded on the Lecture record.

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the full guide. Quick version:

```bash
# Fork → branch → code → test → PR
git checkout -b feat/your-feature

# Before committing:
black .
flake8 --max-line-length=127 --select=E9,F63,F7,F82
# or simply:
pre-commit run --all-files
```

All 229 existing tests must continue to pass. New features need new tests.

---

## License

MIT — see [LICENSE](LICENSE).

---

## Acknowledgments

- **DeepFilterNet** (Schröter et al.) — stage 1 noise removal
- **MetricGAN+ / SpeechBrain** (Fu et al.) — stage 2 speech enhancement
- **faster-whisper** (Systran) · **Whisper** (OpenAI) — speech recognition
- **Pyannote** (Hervé Bredin) — speaker diarization
- **Piper** (OHF Voice) — offline neural TTS

---

## Citation

```bibtex
@software{lectra_ai_2026,
  title   = {Lectra AI — Lecture-to-Study-Kit Pipeline},
  author  = {zohairmaken and contributors},
  year    = {2026},
  url     = {https://github.com/zohairmaken/lectra-ai},
  license = {MIT}
}
```

---

<div align="center">

**229 tests passing · audio pipeline and Study Assistant wired end to end · frontend fully connected**

Built at NUCES CFD by [Muhammad Zohair Hassnain](https://github.com/zohairmaken), [M Hanzala Yaqoob](https://github.com/Hanzala-12), and Hassan Raza. Supervised by M. Umer Iqbal.

See [AUDIT_REPORT.md](AUDIT_REPORT.md) for the evidence-cited breakdown of exactly what has been verified and what is honestly still open.

<br/>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:a855f7,100:6366f1&height=100&section=footer" width="100%"/>

</div>
