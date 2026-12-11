"""
Root bridge proxy to src/study_api.py
Allows direct imports (`from study_api import router`) to resolve cleanly
both at runtime and in IDE static analysis / language servers.
"""

from src.study_api import *  # noqa: F401, F403
from src.study_api import router  # noqa: F401
# Private names not exported by * but patched by tests/conftest.py
from src.study_api import _OUTPUTS_DIR, get_llm  # noqa: F401
