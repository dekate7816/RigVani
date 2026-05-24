import React, { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX, RotateCcw, Loader } from "lucide-react";
import { AUDIO } from "../data/mantras.js";

/**
 * AudioPlayer — connects to archive.org CDN for each mantra
 * Props: mantraId (string)
 */
export function AudioPlayer({ mantraId }) {
  const audioRef = useRef(null);
  const [state, setState] = useState("idle"); // idle | loading | playing | paused | error
  const [progress, setProgress] = useState(0);  // 0–100
  const [duration, setDuration] = useState(0);
  const [current, setCurrent] = useState(0);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.85);

  // We now use direct CDN URLs since Wikimedia supports CORS natively
  const hasAudio = !!AUDIO[mantraId];
  const src = hasAudio ? AUDIO[mantraId] : "";

  // Sync volume / mute
  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = muted ? 0 : volume;
  }, [volume, muted]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
      }
    };
  }, []);

  // Re-init when mantraId changes
  useEffect(() => {
    setState("idle");
    setProgress(0);
    setCurrent(0);
    setDuration(0);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "";
    }
  }, [mantraId]);

  function fmt(s) {
    if (!s || isNaN(s)) return "0:00";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60).toString().padStart(2, "0");
    return `${m}:${sec}`;
  }

  function handlePlay() {
    const audio = audioRef.current;
    if (!audio) return;
    if (!src) { setState("error"); return; }

    if (state === "idle") {
      audio.src = src;
      audio.load();
      setState("loading");
      audio.play().then(() => setState("playing")).catch(() => setState("error"));
    } else if (state === "playing") {
      audio.pause();
      setState("paused");
    } else if (state === "paused") {
      audio.play().then(() => setState("playing")).catch(() => setState("error"));
    } else if (state === "error") {
      // retry
      audio.src = src;
      audio.load();
      setState("loading");
      audio.play().then(() => setState("playing")).catch(() => setState("error"));
    }
  }

  function handleRestart() {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    if (state === "playing" || state === "paused") {
      audio.play().then(() => setState("playing")).catch(() => setState("error"));
    }
  }

  function handleSeek(e) {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    audio.currentTime = ratio * duration;
  }

  const isPlaying = state === "playing";
  const isLoading = state === "loading";
  const isError   = state === "error";

  return (
    <div className="audio-player">
      <audio
        ref={audioRef}
        onLoadedMetadata={e => setDuration(e.target.duration)}
        onTimeUpdate={e => {
          const t = e.target;
          setCurrent(t.currentTime);
          setProgress(t.duration ? (t.currentTime / t.duration) * 100 : 0);
        }}
        onEnded={() => { setState("paused"); setProgress(100); }}
        onError={() => setState("error")}
        onCanPlay={() => { if (state === "loading") setState("loading"); }}
        preload="none"
      />

      {/* Controls row */}
      <div className="ap-controls">
        {/* Play/Pause */}
        <button
          className={`ap-play-btn ${isPlaying ? "playing" : ""} ${isError ? "error" : ""}`}
          onClick={handlePlay}
          disabled={!hasAudio || isLoading}
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {isLoading ? <Loader size={18} className="ap-spin" /> :
           isPlaying  ? <Pause  size={18} /> :
                        <Play   size={18} />}
        </button>

        {/* Progress bar */}
        <div className="ap-progress-area">
          <div className="ap-track" onClick={handleSeek} role="slider"
            aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}
            aria-label="Seek">
            <div className="ap-track-fill" style={{ width: `${progress}%` }} />
            <div className="ap-thumb" style={{ left: `${progress}%` }} />
          </div>
          <div className="ap-times">
            <span>{fmt(current)}</span>
            <span>{fmt(duration)}</span>
          </div>
        </div>

        {/* Restart */}
        <button className="ap-icon-btn" onClick={handleRestart}
          disabled={!duration} aria-label="Restart">
          <RotateCcw size={15} />
        </button>

        {/* Volume */}
        <button className="ap-icon-btn" onClick={() => setMuted(m => !m)} aria-label="Toggle mute">
          {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
        </button>
        <input
          className="ap-volume"
          type="range" min={0} max={1} step={0.05}
          value={muted ? 0 : volume}
          onChange={e => { setVolume(+e.target.value); setMuted(false); }}
          aria-label="Volume"
        />
      </div>

      {/* Status */}
      {isError && (
        <p className="ap-error">
          Could not load audio. The CDN file may be unavailable. Try again or check your connection.
        </p>
      )}
      {!hasAudio && (
        <p className="ap-hint">Audio not yet linked for this mantra.</p>
      )}
      {hasAudio && state === "idle" && (
        <p className="ap-hint">Press play to stream audio.</p>
      )}
    </div>
  );
}
