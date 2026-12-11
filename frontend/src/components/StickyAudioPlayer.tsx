import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Music } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useAudio } from '../lib/AudioContext';

function formatTime(s: number) {
  if (!isFinite(s)) return '0:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, '0')}`;
}

export function StickyAudioPlayer() {
  const { track, playing, currentTime, duration, togglePlay, seekTo, skip, setVolume, volume } = useAudio();

  return (
    <AnimatePresence>
      {track && (
        <motion.div
          key="sticky-player"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          className="fixed bottom-0 left-0 right-0 z-50 h-16 bg-surface/90 backdrop-blur-md border-t border-border/60 flex items-center px-4 md:px-8 gap-4 shadow-soft-lg"
        >
          {/* Track info */}
          <div className="flex items-center gap-2.5 w-48 shrink-0 min-w-0">
            <div className="w-8 h-8 rounded-md bg-primary-light flex items-center justify-center shrink-0">
              <Music className="w-3.5 h-3.5 text-primary" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-text truncate leading-tight">{track.title}</p>
              <p className="text-[10px] text-muted truncate">Audio</p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => skip(-5)}
              title="Back 5s"
              className="w-8 h-8 flex items-center justify-center rounded-full text-muted hover:text-text hover:bg-surface2 transition-colors"
            >
              <SkipBack className="w-4 h-4" />
            </button>
            <button
              onClick={togglePlay}
              title={playing ? 'Pause' : 'Play'}
              className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary-dark transition-colors shadow-soft"
            >
              {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </button>
            <button
              onClick={() => skip(5)}
              title="Forward 5s"
              className="w-8 h-8 flex items-center justify-center rounded-full text-muted hover:text-text hover:bg-surface2 transition-colors"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>

          {/* Progress */}
          <div className="flex-1 flex items-center gap-2 min-w-0">
            <span className="text-[11px] text-muted tabular-nums shrink-0">{formatTime(currentTime)}</span>
            <div className="relative flex-1 h-1.5 bg-surface2 rounded-full cursor-pointer group"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const pct = (e.clientX - rect.left) / rect.width;
                seekTo(pct * (duration || 0));
              }}
            >
              <div
                className="absolute inset-y-0 left-0 bg-primary rounded-full transition-none"
                style={{ width: duration ? `${(currentTime / duration) * 100}%` : '0%' }}
              />
              {/* Thumb */}
              <div
                className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-primary rounded-full shadow opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ left: duration ? `calc(${(currentTime / duration) * 100}% - 6px)` : '0' }}
              />
            </div>
            <span className="text-[11px] text-muted tabular-nums shrink-0">{formatTime(duration)}</span>
          </div>

          {/* Volume */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <button
              onClick={() => setVolume(volume > 0 ? 0 : 1)}
              title={volume > 0 ? 'Mute' : 'Unmute'}
              className="text-muted hover:text-text transition-colors"
            >
              {volume > 0 ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-20 accent-primary"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

