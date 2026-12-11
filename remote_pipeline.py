"""
Root bridge proxy to src/remote_pipeline.py
Allows top-level imports (`from remote_pipeline import RemoteGpuPipeline`) to resolve cleanly
both at runtime and in IDE static analysis / language servers.
"""

from src.remote_pipeline import *  # noqa: F401, F403
from src.remote_pipeline import (  # noqa: F401
    RemoteGpuPipeline,
    build_pipeline_from_env,
    VIDEO_EXTENSIONS,
)
