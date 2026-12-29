import { createContext, useContext, useEffect, useRef, useState } from "react";
import { playlistTracks } from "../data/portfolioData";

const MusicContext = createContext(null);

export function MusicProvider({ children }) {
  const audioRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);

  const currentTrack = playlistTracks[trackIndex] || playlistTracks[0];

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsVisible(true);
    }, 15000);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !hasStarted) return;

    if (isPlaying) {
      audio.volume = 0.6;
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [hasStarted, isPlaying, trackIndex]);

  const startMusic = () => {
    const audio = audioRef.current;
    setIsVisible(true);
    setIsDismissed(false);
    setHasStarted(true);
    setIsPlaying(true);
    if (audio) {
      audio.volume = 0.6;
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    }
  };

  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  const prevTrack = () => {
    setTrackIndex(
      (prev) => (prev - 1 + playlistTracks.length) % playlistTracks.length,
    );
    setIsPlaying(true);
  };

  const nextTrack = () => {
    setTrackIndex((prev) => (prev + 1) % playlistTracks.length);
    setIsPlaying(true);
  };

  const dismiss = (e) => {
    e?.stopPropagation?.();
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
    }
    setIsPlaying(false);
    setIsDismissed(true);
  };

  const openFromNavbar = () => {
    if (isDismissed || !hasStarted || !isVisible) {
      startMusic();
    } else {
      togglePlay();
    }
  };

  return (
    <MusicContext.Provider
      value={{
        audioRef,
        isVisible,
        isDismissed,
        hasStarted,
        isPlaying,
        currentTrack,
        startMusic,
        togglePlay,
        prevTrack,
        nextTrack,
        dismiss,
        openFromNavbar,
      }}
    >
      {children}
      {playlistTracks.length > 0 && (
        <audio
          ref={audioRef}
          src={currentTrack.src}
          preload="none"
          onEnded={nextTrack}
        />
      )}
    </MusicContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) {
    throw new Error("useMusic must be used within a MusicProvider");
  }
  return ctx;
}
