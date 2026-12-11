# Contributing to Lectra AI

Thanks for considering a contribution. Here is everything you need to know.

---

## Development setup

```bash
git clone https://github.com/zohairmaken/lectra-ai.git
cd lectra-ai

python -m venv venv
venv\Scripts\activate          # Windows
# source venv/bin/activate     # macOS / Linux

pip install -r requirements.txt
pip install -r requirements-dev.txt    # adds pytest, black, flake8, mypy, pre-commit

cp .env.example .env           # fill in HF_TOKEN and OPENROUTER_API_KEY

cd frontend && npm install
```

Install the pre-commit hooks once:

```bash
pre-commit install
```

---

## Running the project locally

```bash
# Backend
python backend.py              # → http://localhost:8000  (docs at /docs)

# Frontend (separate terminal)
cd frontend && npm run dev     # → http://localhost:3000

# Windows shortcut: start_both.bat opens both in separate windows
```

---

## Before opening a PR

### Code style

```bash
black .                                                        # format Python
flake8 --max-line-length=127 --select=E9,F63,F7,F82           # lint Python
# or just:
pre-commit run --all-files
```

TypeScript/React — run `tsc --noEmit` from `frontend/` to catch type errors.

### Tests

```bash
pytest tests/ -v               # full suite (229 tests)
pytest tests/ --cov=src        # with coverage
```

All 229 tests must pass. If you are adding a new feature, add tests for it.

---

## Branch naming

| Type | Pattern |
|---|---|
| Feature | `feat/short-description` |
| Bug fix | `fix/short-description` |
| Docs | `docs/short-description` |
| Refactor | `refactor/short-description` |

---

## What we welcome

- Bug fixes with a reproducing test case
- Performance improvements with before/after benchmark numbers
- New pipeline stages (must not break existing tests or change default behavior — add a config flag)
- Frontend improvements
- Documentation corrections
- Additional test coverage

## What we ask you to avoid

- Unrequested refactors of working code
- Removing content from `AUDIT_REPORT.md` without replacing it with equivalent evidence
- Adding new dependencies without documenting why in `docs/DEPENDENCIES.md`

---

## Reporting bugs

Open an issue. Include:
- Operating system and Python version
- Full traceback
- The command or action that triggered the error
- If it is a pipeline bug, the approximate duration of the audio file and whether diarization was enabled

---

## Questions

Open a Discussion on GitHub if something is unclear.
