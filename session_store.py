"""
Root bridge proxy to src/session_store.py
Allows direct imports (`from session_store import SessionStore`) to resolve cleanly
both at runtime and in IDE static analysis / language servers.
"""

from src.session_store import *  # noqa: F401, F403
from src.session_store import SessionStore, get_session_store  # noqa: F401
