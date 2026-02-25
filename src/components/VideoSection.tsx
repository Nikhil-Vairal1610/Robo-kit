import { useState } from "react";
import "../styles/VideoSection.css";

const VideoSection = () => {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="video-section" id="video">
      <div className="video-inner">
        <div className="video-header">
          <p className="section-tag">WATCH IN ACTION</p>
          <h2 className="section-title">See the <span className="text-accent">Magic</span> Happen</h2>
          <p className="section-subtitle">Watch students build real projects with the InventoBox Smart Robotics Kit.</p>
        </div>
        <div className="video-container">
          {!playing ? (
            <div className="video-placeholder" onClick={() => setPlaying(true)}>
              <div className="video-bg-text">InventoBox Demo</div>
              <div className="play-btn-wrap">
                <button className="play-btn">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </button>
                <span className="play-label">Watch Demo Video</span>
              </div>
              <div className="video-overlay-details">
                <span>🎬 3:45 min</span>
                <span>|</span>
                <span>10+ Projects Showcase</span>
              </div>
            </div>
          ) : (
            <iframe
              className="video-iframe"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
              title="InventoBox Demo"
              allow="autoplay; fullscreen"
              allowFullScreen
            />
          )}
        </div>
        <div className="video-features">
          <div className="vf-item">
            <span className="vf-icon">📦</span>
            <span>Unboxing Experience</span>
          </div>
          <div className="vf-item">
            <span className="vf-icon">🔧</span>
            <span>Assembly Guide</span>
          </div>
          <div className="vf-item">
            <span className="vf-icon">📱</span>
            <span>App Setup Demo</span>
          </div>
          <div className="vf-item">
            <span className="vf-icon">💡</span>
            <span>Live Project Build</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
