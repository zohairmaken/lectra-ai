"""
Root bridge proxy to src/pipeline.py
Allows top-level imports (`from pipeline import LectraAIPipeline`) to resolve cleanly
both at runtime and in IDE static analysis / language servers.
"""

from src.pipeline import *  # noqa: F401, F403
from src.pipeline import LectraAIPipeline  # noqa: F401
