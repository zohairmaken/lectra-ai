"""
Root bridge proxy to src/optimized_utils.py
Allows direct imports (`from optimized_utils import ...`) to resolve cleanly
both at runtime and in IDE static analysis / language servers.
"""

from src.optimized_utils import *  # noqa: F401, F403
from src.optimized_utils import (  # noqa: F401
    VectorizedAudioProcessor,
    NUMBA_AVAILABLE,
    _compute_frame_energies_numpy,
    _compute_frame_energies_numba,
    _estimate_snr_numpy,
    _estimate_snr_numba,
    _calculate_rms_numpy,
    _calculate_rms_numba,
)
