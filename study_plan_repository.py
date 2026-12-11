"""
Root bridge proxy to src/study_plan_repository.py
Allows direct imports (`from study_plan_repository import get_repository`) to resolve cleanly
both at runtime and in IDE static analysis / language servers.
"""

from src.study_plan_repository import *  # noqa: F401, F403
from src.study_plan_repository import get_repository  # noqa: F401
