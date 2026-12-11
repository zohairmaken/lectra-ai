"""
src package — Lectra AI core modules.

Heavy ML imports (pipeline, media_loader, deepfilter, diarization, asr)
are NOT imported here at package level because they require torch/soundfile/
deepfilternet which are only available in the full runtime environment, not
in the CI environment that runs the fast test suite.

Import each module directly where you need it:
    from src.pipeline import LectraAIPipeline
    from src.media_loader import MediaLoader
"""

__version__ = "1.0.0"
