"""
Root bridge proxy to src/spectral_restoration.py
Allows direct imports (`from spectral_restoration import SpectralRestoration`) to resolve cleanly
both at runtime and in IDE static analysis / language servers.
"""

from src.spectral_restoration import *  # noqa: F401, F403
from src.spectral_restoration import SpectralRestoration  # noqa: F401
