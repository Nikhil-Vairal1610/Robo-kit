import "../styles/HelpStudent.css";
import studentImg from "../assets/student-using.png";

const benefits = [
  { icon: "🧠", title: "Builds Logic Skills", desc: "Hands-on circuit building develops analytical thinking and problem-solving abilities in students." },
  { icon: "💻", title: "Coding from Day 1", desc: "Learn Arduino & block-based coding using ArduinoDroid — no prior programming experience needed." },
  { icon: "🔬", title: "Real Science Projects", desc: "Build projects that qualify for school exhibitions and science fairs with real-world applications." },
  { icon: "🏆", title: "Earn Certification", desc: "Students receive an official certificate upon completion, boosting their academic profile." },
  { icon: "📱", title: "Phone-Based Control", desc: "Control IoT projects from a smartphone — making learning modern, exciting, and accessible." },
  { icon: "🌱", title: "STEM Foundation", desc: "Establishes a strong foundation in Science, Technology, Engineering, and Mathematics." },
  { icon: "🤝", title: "Collaborative Learning", desc: "Group-friendly projects encourage teamwork, communication, and shared creativity." },
  { icon: "🎯", title: "School Curriculum Aligned", desc: "Projects complement Class 8–12 physics and science syllabus for academic reinforcement." },
];

const HelpStudent = () => {
  return (
    <section className="help-student" id="help-student">
      <div className="help-student-inner">
        <div className="help-student-header">
          <p className="section-tag">STUDENT BENEFITS</p>
          <h2 className="section-title">How It <span className="text-accent">Helps</span> Students</h2>
          <p className="section-subtitle">Designed to spark curiosity, build skills, and unlock creativity in every student.</p>
        </div>
        <div className="help-layout">
          <div className="help-grid">
            {benefits.map((b, i) => (
              <div className="help-card" key={i}>
                <div className="help-icon">{b.icon}</div>
                <div className="help-text">
                  <h3>{b.title}</h3>
                  <p>{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="help-image-side">
            <img src={studentImg} alt="Student learning with InventoBox" className="help-img" />
            <div className="help-quote">
              <p>"Why just play with gadgets when you can build your own?"</p>
              <span>— InventoBox</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HelpStudent;
