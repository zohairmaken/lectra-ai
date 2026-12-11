"""
Root bridge proxy to src/audio_file_repository.py
Allows top-level imports (`from audio_file_repository import get_repository`) to resolve cleanly
both at runtime and in IDE static analysis / language servers.
"""

from src.audio_file_repository import *  # noqa: F401, F403
from src.audio_file_repository import get_repository  # noqa: F401
