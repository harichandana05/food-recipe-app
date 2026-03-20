import React, { useState, useRef, useEffect } from "react";
import "../styles/SoftMusicPlayer.css";

const SoftMusicPlayer = () => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.4);

  // Royalty-free soft acoustic/lofi music from Pixabay
  const audioSrc = "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112191.mp3";

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log("Audio play failed:", e));
    }
    setIsPlaying(!isPlaying);
  };

  const handleVolumeChange = (e) => {
    setVolume(e.target.value);
  };

  return (
    <div className={`soft-music-player ${isPlaying ? "playing" : ""}`}>
      <audio ref={audioRef} src={audioSrc} loop preload="none" />
      
      <div className="music-icon-wrapper" onClick={togglePlay}>
        <div className={`music-icon ${isPlaying ? "spin" : ""}`}>🎧</div>
      </div>
      
      <div className="music-controls">
        <div className="music-info">
          <h4>Relaxing Cooking Ambience</h4>
          <p>{isPlaying ? "Now Playing (Looped)" : "Paused"}</p>
        </div>

        <div className="music-actions">
          <button className="play-pause-btn" onClick={togglePlay}>
            {isPlaying ? "⏸ Pause" : "▶ Start"}
          </button>
          
          <div className="volume-control">
            <span className="volume-icon">{volume === "0" ? "🔇" : "🔉"}</span>
            <input 
              type="range" 
              min="0" max="1" 
              step="0.05" 
              value={volume} 
              onChange={handleVolumeChange} 
              className="volume-slider"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SoftMusicPlayer;
