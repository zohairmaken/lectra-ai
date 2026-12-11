"""
Root bridge proxy to src/audio_quality_metrics.py
Allows direct imports (`from audio_quality_metrics import AudioQualityMetrics`) to resolve cleanly
both at runtime and in IDE static analysis / language servers.
"""

from src.audio_quality_metrics import *  # noqa: F401, F403
from src.audio_quality_metrics import AudioQualityMetrics  # noqa: F401
