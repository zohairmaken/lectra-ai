"""
Root bridge proxy to src/_torch_compat.py
Allows top-level imports (`import _torch_compat`) to resolve cleanly
both at runtime and in IDE static analysis / language servers.
"""

from src._torch_compat import *  # noqa: F401, F403
