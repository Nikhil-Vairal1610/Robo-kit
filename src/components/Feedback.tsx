import "../styles/Feedback.css";

const testimonials = [
  {
    name: "Arjun Sharma",
    age: "Age 15, Class 10",
    text: "I built a fire alarm and a plant watering system in just one weekend! The app-based coding made it so easy. This kit is amazing for school projects.",
    stars: 5,
    avatar: "A",
  },
  {
    name: "Priya Patel",
    age: "Age 14, Class 9",
    text: "My daughter was never interested in science until we got InventoBox. Now she's building IoT projects and teaching me! Best investment for STEM learning.",
    stars: 5,
    avatar: "P",
  },
  {
    name: "Rohit Verma",
    age: "Science Teacher, Delhi",
    text: "I recommended InventoBox to my entire class. The bilingual manual is excellent, and the step-by-step video guides are perfect for students who need extra help.",
    stars: 5,
    avatar: "R",
  },
  {
    name: "Sneha Gupta",
    age: "Age 16, Class 11",
    text: "Got the Pro IoT edition and it's incredible. Built a weather station that I showcased at the district science fair. Won first place! The certificate looks great too.",
    stars: 5,
    avatar: "S",
  },
  {
    name: "Vikram Singh",
    age: "Parent, Mumbai",
    text: "My son spends hours on this instead of video games now. Real, tangible learning. The obstacle avoider car is his favorite — he keeps showing it to relatives!",
    stars: 5,
    avatar: "V",
  },
  {
    name: "Anika Reddy",
    age: "Age 13, Class 8",
    text: "The clap switch was my first project and I did it in 30 minutes! Now I'm working on the smart dustbin. InventoBox makes electronics feel like a superpower.",
    stars: 5,
    avatar: "A",
  },
];

const Feedback = () => {
  return (
    <section className="feedback" id="feedback">
      <div className="feedback-inner">
        <div className="feedback-header">
          <p className="section-tag">TESTIMONIALS</p>
          <h2 className="section-title">What <span className="text-accent">Students</span> Say</h2>
          <p className="section-subtitle">Thousands of young inventors have already started their journey.</p>
        </div>
        <div className="feedback-grid">
          {testimonials.map((t, i) => (
            <div className="feedback-card" key={i}>
              <div className="stars">{"★".repeat(t.stars)}</div>
              <p className="feedback-text">"{t.text}"</p>
              <div className="feedback-author">
                <div className="author-avatar">{t.avatar}</div>
                <div>
                  <div className="author-name">{t.name}</div>
                  <div className="author-age">{t.age}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="feedback-cta">
          <h3>Ready to Start Your Invention Journey?</h3>
          <a href="#" className="btn-primary">Order Your Kit Today</a>
        </div>
      </div>
    </section>
  );
};

export default Feedback;
