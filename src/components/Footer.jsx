import '../css/footer.css';

function Footer({ setCurrentPage, setShowModal }) {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Feline Friends</h3>
            <p>Dedicated to sharing knowledge and love for our feline companions.</p>
          </div>
          
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li>
                <button 
                  className="footer-link" 
                  onClick={() => setCurrentPage('home')}
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  className="footer-link" 
                  onClick={() => setCurrentPage('breeds')}
                >
                  Cat Breeds
                </button>
              </li>
              <li>
                <button 
                  className="footer-link" 
                  onClick={() => setCurrentPage('care')}
                >
                  Care Tips
                </button>
              </li>
              <li>
                <button 
                  className="footer-link" 
                  onClick={() => setCurrentPage('gallery')}
                >
                  Gallery
                </button>
              </li>
              <li>
                <button 
                  className="footer-link" 
                  onClick={() => setCurrentPage('contact')}
                >
                  Contact/Adoption
                </button>
              </li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Connect With Us</h3>
            <div className="social-links">
              <a href="https://facebook.com" aria-label="Visit our Facebook page">
                <span className="social-icon" aria-hidden="true">📘</span>
              </a>
              <a href="https://twitter.com" aria-label="Visit our Twitter page">
                <span className="social-icon" aria-hidden="true">🐦</span>
              </a>
              <a href="https://instagram.com" aria-label="Visit our Instagram page">
                <span className="social-icon" aria-hidden="true">📷</span>
              </a>
            </div>
            <button 
              className="subscribe-footer" 
              onClick={() => setShowModal(true)}
            >
              Subscribe to Newsletter
            </button>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} Feline Friends. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;