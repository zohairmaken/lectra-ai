"""
Root bridge proxy to src/lecture_repository.py
Allows direct imports (`from lecture_repository import get_repository`) to resolve cleanly
both at runtime and in IDE static analysis / language servers.
"""

from src.lecture_repository import *  # noqa: F401, F403
from src.lecture_repository import get_repository  # noqa: F401
