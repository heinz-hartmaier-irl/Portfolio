"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Radio, SkipForward, Volume2, X } from "lucide-react";
import { tracks } from "@/lib/radio";

export function AudioDock() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const resumeNextRef = useRef(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [open, setOpen] = useState(false);
  const [volume, setVolume] = useState(0.05);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const track = tracks[trackIndex];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = track.src;
    audio.load();
    if (!resumeNextRef.current) return;
    const resume = () => {
      resumeNextRef.current = false;
      audio.play().catch(() => setPlaying(false));
    };
    audio.addEventListener("canplay", resume, { once: true });
    return () => audio.removeEventListener("canplay", resume);
  }, [track.src]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  const togglePlayback = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) audio.play().catch(() => setPlaying(false));
    else audio.pause();
  };

  const nextTrack = () => {
    resumeNextRef.current = Boolean(audioRef.current && !audioRef.current.paused);
    setTrackIndex((index) => (index + 1) % tracks.length);
  };

  const formatTime = (seconds: number) => {
    if (!Number.isFinite(seconds)) return "0:00";
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60).toString().padStart(2, "0");
    return `${min}:${sec}`;
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <audio
        ref={audioRef}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onLoadedMetadata={(event) => {
          const audio = event.currentTarget;
          setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
          setCurrentTime(audio.currentTime);
        }}
        onDurationChange={(event) => {
          const audio = event.currentTarget;
          setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
        }}
        onTimeUpdate={(event) => {
          const audio = event.currentTarget;
          const nextDuration = Number.isFinite(audio.duration) ? audio.duration : 0;
          setCurrentTime(audio.currentTime);
          setDuration(nextDuration);
          setProgress(nextDuration ? (audio.currentTime / nextDuration) * 100 : 0);
        }}
        onEnded={() => {
          resumeNextRef.current = true;
          setTrackIndex((index) => (index + 1) % tracks.length);
        }}
      />
      {!open ? (
        <button type="button" className="audio-dock-button" onClick={() => setOpen(true)} aria-label="Open radio">
          <Radio size={14} /> {playing ? "NOW PLAYING" : "RADIO"}
        </button>
      ) : (
        <aside className="audio-dock-panel">
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0"><p className="truncate text-xs font-medium">{track.title}</p><p className="mt-1 truncate text-[10px] text-muted">{track.artist}</p></div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={togglePlayback} aria-label={playing ? "Pause" : "Play"}>{playing ? <Pause size={15} /> : <Play size={15} />}</button>
              <button type="button" onClick={nextTrack} aria-label="Next track"><SkipForward size={15} /></button>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close radio"><X size={15} /></button>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <span className="text-[9px] text-muted">{formatTime(currentTime)}</span>
            <input
              aria-label="Playback position"
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={(event) => {
                const audio = audioRef.current;
                if (audio && duration > 0) {
                  const nextProgress = Number(event.currentTarget.value);
                  const nextTime = (nextProgress / 100) * duration;
                  audio.currentTime = nextTime;
                  setCurrentTime(nextTime);
                  setProgress(nextProgress);
                }
              }}
              className="w-full"
            />
            <span className="text-[9px] text-muted">{formatTime(duration)}</span>
          </div>
          <div className="mt-2 flex items-center gap-2"><Volume2 size={12} /><input aria-label="Volume" type="range" min="0" max="100" value={Math.round(volume * 100)} onChange={(event) => setVolume(Number(event.target.value) / 100)} className="w-full" /><span className="w-8 text-right text-[9px] text-muted">{Math.round(volume * 100)}%</span></div>
        </aside>
      )}
    </div>
  );
}
