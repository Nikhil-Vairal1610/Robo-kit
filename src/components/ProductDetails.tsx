import "../styles/ProductDetails.css";
import kitWhite from "../assets/kit-white.png";

const specs = [
  { label: "Microcontroller", value: "NodeMCU (ESP8266) — Wi-Fi enabled" },
  { label: "Sensors Included", value: "LDR, PIR, Ultrasonic, DHT11, Flame, Sound, Gas, Touch, Soil (9 total)" },
  { label: "Actuators", value: "Servo Motor, Relay, Buzzer, LEDs (Red, Green, Blue), DC Motor" },
  { label: "Connectivity", value: "Wi-Fi (IoT), Bluetooth (Dabble App)" },
  { label: "Programming", value: "Arduino IDE / ArduinoDroid (Android App)" },
  { label: "IoT Control", value: "Blynk App — control projects from anywhere" },
  { label: "Manual Language", value: "Bilingual — English + Hindi" },
  { label: "Projects Count", value: "10+ guided projects with step-by-step instructions" },
  { label: "Age Group", value: "12–18 years (Class 7–12)" },
  { label: "Kit Versions", value: "Starter (₹999) | Advanced (₹1799) | Pro IoT (₹2499)" },
  { label: "Certification", value: "Official InventoBox Completion Certificate" },
  { label: "Made in India", value: "✅ Tested, Safe & Reusable Components" },
];

const bundles = [
  { name: "Starter", price: "₹999", age: "Age 12–14", contents: "5 Sensors + Manual + App Access", color: "#1a7fd4" },
  { name: "Advanced", price: "₹1799", age: "Age 14–18", contents: "10 Sensors + Full Manual + Video Guide", color: "#0057a8", popular: true },
  { name: "Pro IoT", price: "₹2499", age: "STEM Labs", contents: "All Components + Blynk Projects + Certification", color: "#003d7a" },
];

const ProductDetails = () => {
  return (
    <section className="product-details" id="details">
      <div className="details-inner">
        <div className="details-header">
          <p className="section-tag">SPECIFICATIONS</p>
          <h2 className="section-title">Product <span className="text-accent">Details</span></h2>
          <p className="section-subtitle">Everything you need to know about the InventoBox Smart Kit.</p>
        </div>
        <div className="details-layout">
          <div className="details-specs">
            <h3 className="specs-title">Technical Specifications</h3>
            <div className="specs-list">
              {specs.map((s, i) => (
                <div className="spec-row" key={i}>
                  <span className="spec-label">{s.label}</span>
                  <span className="spec-value">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="details-image-side">
            <img src={kitWhite} alt="InventoBox Kit Components" className="details-img" />
          </div>
        </div>
        <div className="bundles-section">
          <h3 className="bundles-title">Choose Your Kit</h3>
          <div className="bundles-grid">
            {bundles.map((b, i) => (
              <div className={`bundle-card ${b.popular ? "bundle-popular" : ""}`} key={i} style={{ "--bundle-color": b.color } as React.CSSProperties}>
                {b.popular && <div className="popular-badge">Most Popular</div>}
                <div className="bundle-name">{b.name}</div>
                <div className="bundle-price">{b.price}</div>
                <div className="bundle-age">{b.age}</div>
                <div className="bundle-contents">{b.contents}</div>
                <button className="bundle-btn">Get {b.name} Kit</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
