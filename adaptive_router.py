"""
Root bridge proxy to src/adaptive_router.py
Allows direct imports (`from adaptive_router import AdaptiveRouter`) to resolve cleanly
both at runtime and in IDE static analysis / language servers.
"""

from src.adaptive_router import *  # noqa: F401, F403
from src.adaptive_router import AdaptiveRouter  # noqa: F401
