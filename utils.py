"""
Root bridge proxy to src/utils.py
Allows top-level imports (`from utils import get_audio_files`) to resolve cleanly
both at runtime and in IDE static analysis / language servers.
"""

from src.utils import *  # noqa: F401, F403
from src.utils import get_audio_files  # noqa: F401
