import React, { createContext, useContext, useRef, useState, useCallback } from 'react';

export interface AudioTrack {
  src: string;
  title: string;
  lectureId?: string;
}

interface AudioContextValue {
  track: AudioTrack | null;
  playing: boolean;
  currentTime: number;
  duration: number;
  playTrack: (track: AudioTrack) => void;
  togglePlay: () => void;
  seekTo: (time: number) => void;
  skip: (delta: number) => void;
  setVolume: (v: number) => void;
  volume: number;
  audioRef: React.RefObject<HTMLAudioElement | null>;
}

const Ctx = createContext<AudioContextValue | null>(null);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [track, setTrack] = useState<AudioTrack | null>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);

  const getAudio = useCallback(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.volume = volume;
      audioRef.current.ontimeupdate = () => setCurrentTime(audioRef.current?.currentTime ?? 0);
      audioRef.current.ondurationchange = () => setDuration(audioRef.current?.duration ?? 0);
      audioRef.current.onplay = () => setPlaying(true);
      audioRef.current.onpause = () => setPlaying(false);
      audioRef.current.onended = () => setPlaying(false);
    }
    return audioRef.current;
  }, [volume]);

  const playTrack = useCallback((t: AudioTrack) => {
    const audio = getAudio();
    if (audio.src !== t.src) {
      audio.src = t.src;
      audio.load();
    }
    audio.play().catch(() => {});
    setTrack(t);
  }, [getAudio]);

  const togglePlay = useCallback(() => {
    const audio = getAudio();
    if (!audio.src) return;
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
  }, [getAudio]);

  const seekTo = useCallback((time: number) => {
    const audio = getAudio();
    if (!audio.src) return;
    audio.currentTime = time;
  }, [getAudio]);

  const skip = useCallback((delta: number) => {
    const audio = getAudio();
    if (!audio.src) return;
    audio.currentTime = Math.max(0, Math.min((audio.duration || 0), audio.currentTime + delta));
  }, [getAudio]);

  const handleSetVolume = useCallback((v: number) => {
    setVolume(v);
    if (audioRef.current) audioRef.current.volume = v;
  }, []);

  return (
    <Ctx.Provider value={{ track, playing, currentTime, duration, playTrack, togglePlay, seekTo, skip, setVolume: handleSetVolume, volume, audioRef }}>
      {children}
    </Ctx.Provider>
  );
}

export function useAudio() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useAudio must be inside AudioProvider');
  return ctx;
}

