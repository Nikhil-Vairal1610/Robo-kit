import "../styles/Hero.css";
import heroKit from "../assets/hero-kit.png";

const Hero = () => {
  return (
    <section className="hero" id="hero">
      <div className="hero-glow hero-glow-1"></div>
      <div className="hero-glow hero-glow-2"></div>
      <div className="hero-content">
        <div className="hero-image-side">
          <img src={heroKit} alt="Smart Robotics Kit" className="hero-img" />
        </div>
        <div className="hero-text-side">
          <div className="hero-badge">🚀 India's #1 STEM Kit</div>
          <h1 className="hero-title">
            Smart<br />
            <span className="hero-title-accent">Robotics Kit</span>
          </h1>
          <p className="hero-subtitle">
            Learn by Doing — Build Your Own Future!
          </p>
          <p className="hero-desc">
            The InventoBox Smart Robotics Kit is the ultimate hands-on learning experience for students aged 12–18. 
            Build 10+ real-life electronics projects, code from your phone, and earn a certification — no laptop required!
          </p>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-num">10+</span>
              <span className="stat-label">Projects</span>
            </div>
            <div className="stat">
              <span className="stat-num">12-18</span>
              <span className="stat-label">Age Group</span>
            </div>
            <div className="stat">
              <span className="stat-num">100%</span>
              <span className="stat-label">App Based</span>
            </div>
          </div>
          <div className="hero-actions">
            <a href="#" className="btn-primary">Buy Now — ₹1799</a>
            <a href="#showcase" className="btn-secondary">Explore Kit</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
