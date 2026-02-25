import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer className="footer" id="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-icon">⚡</span>
              <span>InventoBox</span>
            </div>
            <p className="footer-tagline">
              "The Smart Way to Learn Electronics!"
            </p>
            <p className="footer-desc">
              India's first bilingual DIY STEM kit for students aged 12–18. 
              Turning curiosity into innovation — one project at a time.
            </p>
            <div className="footer-socials">
              <a href="#" className="social-link">Instagram</a>
              <a href="#" className="social-link">YouTube</a>
              <a href="#" className="social-link">Facebook</a>
            </div>
          </div>
          <div className="footer-links-group">
            <h4>Product</h4>
            <a href="#showcase">Kit Features</a>
            <a href="#details">Specifications</a>
            <a href="#projects">Projects</a>
            <a href="#video">Demo Video</a>
          </div>
          <div className="footer-links-group">
            <h4>Support</h4>
            <a href="#">Getting Started</a>
            <a href="#">Video Tutorials</a>
            <a href="#">App Download</a>
            <a href="#">FAQs</a>
          </div>
          <div className="footer-links-group">
            <h4>Contact</h4>
           <a href="https://dreamsguider.com/" target="_blank" rel="noopener noreferrer">dreamsguider.com</a>
            <a href="#">@dreamsguider.com</a>
            <a href="#">contect@dreamsguider.com</a>
            <a href="#">Order Now</a>
          </div>
        </div>
        <div className="footer-bottom">
         <p>© 2026 DreamsGuider. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
