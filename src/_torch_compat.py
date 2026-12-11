"""
_torch_compat.py - Windows + torchaudio 2.x compatibility shims
================================================================
Must be imported FIRST (before pyannote, speechbrain, df, torchaudio itself)
so all three patch layers are in place before any downstream library
touches torchaudio's module object.

Fixes:
  1. [WinError 127] libtorchaudio.pyd dependency resolution failure on
     Windows Python 3.8+: registers PyTorch's C++ DLL directory into
     os.add_dll_directory() so Windows LoadLibraryExW can find torch_cpu.dll
     and friends when loading torchaudio's .pyd extension.

  2. torchaudio.backend.common.AudioMetaData missing (ModuleNotFoundError):
     deepfilternet's df.io does `from torchaudio.backend.common import
     AudioMetaData` at import time. torchaudio 2.x dropped this entirely.
     We inject a compat stub module into sys.modules before df is imported.

  3. torchaudio legacy backend API missing (AttributeError):
     pyannote.audio.core.io calls  torchaudio.set_audio_backend("soundfile")
     speechbrain calls             torchaudio.list_audio_backends()
                                   torchaudio.get_audio_backend()
     torchaudio.AudioMetaData is also used by pyannote.
     torchaudio 2.x removed all of these; we shim them onto the live module.
"""

import os
import sys


# ── 0. Force NVIDIA GPU on dual-GPU (Optimus) systems ─────────────────────────
# Must happen BEFORE `import torch` - PyTorch reads CUDA_VISIBLE_DEVICES at
# import time. On Dell Precision / Optimus laptops the Intel iGPU can be
# index 0 in the Windows GPU scheduler, keeping the NVIDIA Quadro idle.
# CUDA_VISIBLE_DEVICES=0 in .env ensures we get the NVIDIA device (the only
# CUDA-capable one). If already set from environment, don't override.
if "CUDA_VISIBLE_DEVICES" not in os.environ:
    os.environ["CUDA_VISIBLE_DEVICES"] = "0"
if "NVIDIA_VISIBLE_DEVICES" not in os.environ:
    os.environ["NVIDIA_VISIBLE_DEVICES"] = "all"
# Optimus: hint to Windows GPU scheduler to prefer discrete NVIDIA GPU
os.environ.setdefault("DISABLE_LAYER_AMD_SWITCHABLE_GRAPHICS_1", "1")

if sys.platform == "win32":
    try:
        import torch as _torch
        _torch_lib = os.path.join(os.path.dirname(_torch.__file__), "lib")
        if os.path.exists(_torch_lib):
            os.add_dll_directory(_torch_lib)
            os.environ["PATH"] = _torch_lib + ";" + os.environ.get("PATH", "")
    except Exception:
        pass


# ── 2. torchaudio.backend.common.AudioMetaData stub ───────────────────────────
import types as _types

if "torchaudio.backend.common" not in sys.modules:
    class _AudioMetaData:
        def __init__(self, sample_rate, num_frames, num_channels,
                     bits_per_sample=0, encoding=""):
            self.sample_rate = sample_rate
            self.num_frames = num_frames
            self.num_channels = num_channels
            self.bits_per_sample = bits_per_sample
            self.encoding = encoding

    _common_mod = _types.ModuleType("torchaudio.backend.common")
    _common_mod.AudioMetaData = _AudioMetaData

    _backend_mod = _types.ModuleType("torchaudio.backend")
    _backend_mod.common = _common_mod

    sys.modules.setdefault("torchaudio.backend", _backend_mod)
    sys.modules["torchaudio.backend.common"] = _common_mod


# ── 3. torchaudio legacy API shims ────────────────────────────────────────────
# Import torchaudio now (DLL path is already registered above) and patch
# the missing legacy attributes onto the live module object so pyannote,
# speechbrain, and any other caller that does
#     torchaudio.set_audio_backend(...)
#     torchaudio.list_audio_backends()
#     torchaudio.get_audio_backend()
#     torchaudio.AudioMetaData(...)
# don't raise AttributeError.
try:
    import torchaudio as _torchaudio

    if not hasattr(_torchaudio, "AudioMetaData"):
        class _AudioMetaData2:
            def __init__(self, sample_rate, num_frames, num_channels,
                         bits_per_sample=0, encoding=""):
                self.sample_rate = sample_rate
                self.num_frames = num_frames
                self.num_channels = num_channels
                self.bits_per_sample = bits_per_sample
                self.encoding = encoding
        _torchaudio.AudioMetaData = _AudioMetaData2

    if not hasattr(_torchaudio, "list_audio_backends"):
        _torchaudio.list_audio_backends = lambda: ["soundfile"]

    if not hasattr(_torchaudio, "get_audio_backend"):
        _torchaudio.get_audio_backend = lambda: "soundfile"

    if not hasattr(_torchaudio, "set_audio_backend"):
        _torchaudio.set_audio_backend = lambda name: None

except Exception:
    pass
