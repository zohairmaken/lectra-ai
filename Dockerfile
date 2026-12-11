FROM python:3.11-slim

# System deps: ffmpeg for audio, libsndfile for soundfile, build tools for
# deepfilternet's Rust extension, curl for health checks
RUN apt-get update && apt-get install -y --no-install-recommends \
    ffmpeg \
    libsndfile1 \
    curl \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Install Python deps first (layer-cached unless requirements change)
COPY requirements-prod.txt .
RUN pip install --no-cache-dir -r requirements-prod.txt

# Copy all application code
COPY src/        ./src/
COPY backend.py  ./
COPY config.yaml ./
# Root-level import bridges (thin re-exports of src/ modules)
COPY _torch_compat.py adaptive_router.py audio_file_repository.py \
     audio_quality_metrics.py audio_quality_profiler.py auth_api.py \
     document_extractor.py lecture_repository.py lecture_session_repository.py \
     llm_client.py optimized_utils.py pipeline.py quiz_repository.py \
     rag_engine.py remote_pipeline.py session_store.py spaced_repetition.py \
     spectral_restoration.py student_repository.py study_api.py \
     study_plan_repository.py study_tools.py tts_engine.py utils.py ./

# Persistent runtime directories (models download here on first use)
RUN mkdir -p /app/models /app/outputs /app/data /app/cache

EXPOSE 8000

HEALTHCHECK --interval=30s --timeout=10s --start-period=60s --retries=3 \
  CMD curl -f http://localhost:8000/api/health || exit 1

CMD ["python", "backend.py"]
