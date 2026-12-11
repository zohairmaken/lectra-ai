"""
Root bridge proxy to src/auth_api.py
Allows direct imports (`from auth_api import router, get_current_student`) to resolve cleanly
both at runtime and in IDE static analysis / language servers.
"""

from src.auth_api import *  # noqa: F401, F403
from src.auth_api import router, get_current_student, _failed_logins  # noqa: F401
