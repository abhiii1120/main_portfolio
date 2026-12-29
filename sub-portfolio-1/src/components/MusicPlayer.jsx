import { useEffect, useState } from "react";
import { useMusic } from "../context/MusicContext";
import { playlistTracks } from "../data/portfolioData";

export default function MusicPlayer() {
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    if (!isExpanded) return;

    const handleScroll = () => {
      setIsExpanded(false);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isExpanded]);
  const {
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
  } = useMusic();

  if (!playlistTracks.length || !isVisible || isDismissed) return null;

  const handleStart = () => {
    setIsExpanded(false);
    startMusic();
  };

  return (
    <aside
      className={`music-widget ${hasStarted ? "is-playing-bar" : "is-prompt"}`}
      aria-label="Background music player"
    >
      {!hasStarted ? (
        <div
          className="music-prompt-card"
          role="button"
          tabIndex={0}
          onClick={handleStart}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleStart();
            }
          }}
        >
          <span className="music-badge-icon" aria-hidden="true">
            <i className="ri-music-2-line" />
          </span>
          <div className="music-prompt-text">
            <span className="music-prompt-title">
              Would you like to hear my fav songs?
            </span>
            <span className="music-prompt-sub">
              Click to play while you scroll
            </span>
          </div>
          <button
            type="button"
            className="music-dismiss-btn"
            onClick={dismiss}
            aria-label="Dismiss music prompt"
          >
            <i className="ri-close-line" />
          </button>
        </div>
      ) : (
        <div
          className={`music-player-pill ${isExpanded ? "is-expanded" : "is-collapsed"} ${isPlaying ? "is-playing" : ""}`}
        >
          <button
            type="button"
            className="music-eq-btn"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-label={isExpanded ? "Minimize music player" : "Expand music player"}
            aria-expanded={isExpanded}
            title={
              isExpanded
                ? "Minimize"
                : `${currentTrack.title} — Tap to open controls`
            }
          >
            <span
              className={`music-eq ${isPlaying ? "active" : ""}`}
              aria-hidden="true"
            >
              <span />
              <span />
              <span />
            </span>
          </button>

          <div className="music-expandable-content" aria-hidden={!isExpanded}>
            <div className="music-track-info">
              <span className="music-track-title">{currentTrack.title}</span>
              <span className="music-track-artist">{currentTrack.artist}</span>
            </div>

            <div className="music-controls">
              <button
                type="button"
                className="music-ctrl-btn"
                onClick={prevTrack}
                tabIndex={isExpanded ? 0 : -1}
                aria-label="Previous song"
              >
                <i className="ri-skip-back-fill" />
              </button>
              <button
                type="button"
                className="music-ctrl-btn"
                onClick={togglePlay}
                tabIndex={isExpanded ? 0 : -1}
                aria-label={isPlaying ? "Pause music" : "Play music"}
              >
                <i className={isPlaying ? "ri-pause-fill" : "ri-play-fill"} />
              </button>
              <button
                type="button"
                className="music-ctrl-btn"
                onClick={nextTrack}
                tabIndex={isExpanded ? 0 : -1}
                aria-label="Next song"
              >
                <i className="ri-skip-forward-fill" />
              </button>
              <button
                type="button"
                className="music-ctrl-btn music-close-btn"
                onClick={dismiss}
                tabIndex={isExpanded ? 0 : -1}
                aria-label="Close music player"
              >
                <i className="ri-close-line" />
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
