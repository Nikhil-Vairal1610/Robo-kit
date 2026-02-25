import "../styles/ProductShowcase.css";
import kitBox from "../assets/kit-box.png";
import kitOpen from "../assets/kit-open.png";

const features = [
  {
    icon: "🔌",
    title: "NodeMCU Wi-Fi Controller",
    desc: "Program wirelessly and control your projects from anywhere using the built-in Wi-Fi microcontroller.",
  },
  {
    icon: "🔬",
    title: "9 Smart Sensors",
    desc: "LDR, PIR, Ultrasonic, DHT11, Flame, Sound, Gas, Touch & Soil sensors included for limitless experiments.",
  },
  {
    icon: "⚙️",
    title: "Actuators & Motors",
    desc: "Servo motor, relay, buzzer, LEDs & DC motors to bring your robotics projects to life.",
  },
  {
    icon: "📱",
    title: "App-Based Learning",
    desc: "Use Blynk or Dabble apps for IoT & Bluetooth control — no laptop needed!",
  },
  {
    icon: "📚",
    title: "Bilingual Manual",
    desc: "Step-by-step illustrated guide in English + Hindi with QR-linked video tutorials.",
  },
  {
    icon: "🏆",
    title: "Certification Included",
    desc: "Complete the kit projects and earn an official InventoBox completion certificate.",
  },
];

const ProductShowcase = () => {
  return (
    <section className="showcase" id="showcase">
      <div className="showcase-header">
        <p className="section-tag">WHAT'S INSIDE</p>
        <h2 className="section-title">One Kit. <span className="text-accent">Infinite</span> Possibilities.</h2>
        <p className="section-subtitle">Everything you need for hands-on STEM learning — right out of the box.</p>
      </div>
      <div className="showcase-images">
        <img src={kitBox} alt="InventoBox Kit" className="showcase-img" />
        <img src={kitOpen} alt="Kit Contents" className="showcase-img" />
      </div>
      <div className="showcase-grid">
        {features.map((f, i) => (
          <div className="showcase-card" key={i}>
            <div className="card-icon">{f.icon}</div>
            <h3 className="card-title">{f.title}</h3>
            <p className="card-desc">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductShowcase;
