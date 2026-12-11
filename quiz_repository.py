"""
Root bridge proxy to src/quiz_repository.py
Allows direct imports (`from quiz_repository import get_repository`) to resolve cleanly
both at runtime and in IDE static analysis / language servers.
"""

from src.quiz_repository import *  # noqa: F401, F403
from src.quiz_repository import get_repository  # noqa: F401
