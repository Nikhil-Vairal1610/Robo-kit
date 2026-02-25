import "../styles/Projects.css";

const projects = [
  { icon: "💡", title: "Smart Street Light", desc: "Auto-detects darkness using LDR sensor and turns street lights on/off automatically.", difficulty: "Beginner" },
  { icon: "👏", title: "Clap Switch", desc: "Clap once to turn on a light — a fun introduction to sound sensors and relays.", difficulty: "Beginner" },
  { icon: "🔥", title: "Fire Alarm", desc: "Flame sensor detects fire and triggers a buzzer alarm — a real safety application.", difficulty: "Beginner" },
  { icon: "🗑️", title: "Smart Dustbin", desc: "Ultrasonic sensor detects when you approach and automatically opens the dustbin lid.", difficulty: "Intermediate" },
  { icon: "🌱", title: "Plant Watering System", desc: "Soil moisture sensor monitors plants and activates a water pump when soil is dry.", difficulty: "Intermediate" },
  { icon: "👤", title: "Motion Detector", desc: "PIR sensor detects movement and triggers alerts or lights — great for home security.", difficulty: "Beginner" },
  { icon: "💨", title: "Gas Leak Alarm", desc: "Gas sensor monitors air quality and raises an alarm if dangerous gas levels are detected.", difficulty: "Intermediate" },
  { icon: "🔒", title: "Smart Door Lock", desc: "Control a servo motor door lock from your phone using the Blynk IoT app.", difficulty: "Advanced" },
  { icon: "🌤️", title: "Weather Station", desc: "DHT11 sensor measures temperature & humidity, displayed live on a mobile IoT dashboard.", difficulty: "Advanced" },
  { icon: "🚗", title: "Obstacle Avoider Car", desc: "Ultrasonic-guided robot car that automatically detects and avoids obstacles in its path.", difficulty: "Advanced" },
];

const difficultyColor: Record<string, string> = {
  Beginner: "#22c55e",
  Intermediate: "#f59e0b",
  Advanced: "#ef4444",
};

const Projects = () => {
  return (
    <section className="projects" id="projects">
      <div className="projects-inner">
        <div className="projects-header">
          <p className="section-tag">WHAT YOU'LL BUILD</p>
          <h2 className="section-title">10+ Real-Life <span className="text-accent">Projects</span></h2>
          <p className="section-subtitle">From simple circuits to IoT-connected smart systems — build it all.</p>
        </div>
        <div className="projects-grid">
          {projects.map((p, i) => (
            <div className="project-card" key={i}>
              <div className="project-icon">{p.icon}</div>
              <div className="project-content">
                <div className="project-header-row">
                  <h3 className="project-title">{p.title}</h3>
                  <span className="project-badge" style={{ color: difficultyColor[p.difficulty], borderColor: difficultyColor[p.difficulty] }}>
                    {p.difficulty}
                  </span>
                </div>
                <p className="project-desc">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
