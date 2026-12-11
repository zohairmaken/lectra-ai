"""
Root bridge proxy to src/study_api.py
Allows direct imports (`from study_api import router`) to resolve cleanly
both at runtime and in IDE static analysis / language servers.
"""

from src.study_api import *  # noqa: F401, F403
from src.study_api import router  # noqa: F401
