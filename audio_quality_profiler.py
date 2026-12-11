"""
Root bridge proxy to src/audio_quality_profiler.py
Allows direct imports (`from audio_quality_profiler import AudioQualityProfiler`) to resolve cleanly
both at runtime and in IDE static analysis / language servers.
"""

from src.audio_quality_profiler import *  # noqa: F401, F403
from src.audio_quality_profiler import AudioQualityProfiler  # noqa: F401
