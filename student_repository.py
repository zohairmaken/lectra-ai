"""
Root bridge proxy to src/student_repository.py
Allows direct imports (`from student_repository import get_repository`) to resolve cleanly
both at runtime and in IDE static analysis / language servers.
"""

from src.student_repository import *  # noqa: F401, F403
from src.student_repository import get_repository, StudentRepository  # noqa: F401
