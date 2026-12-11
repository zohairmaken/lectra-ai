"""
Root bridge proxy to src/lecture_session_repository.py
Allows top-level imports (`from lecture_session_repository import get_repository`) to resolve cleanly
both at runtime and in IDE static analysis / language servers.
"""

from src.lecture_session_repository import *  # noqa: F401, F403
from src.lecture_session_repository import get_repository  # noqa: F401
