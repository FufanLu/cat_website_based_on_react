import Navigation from './Navigation';
import HamburgerMenu from './HamburgerMenu';
import ThemeToggle from './ThemeToggle';
import '../css/header.css';

function Header({ currentPage, setCurrentPage, darkTheme, setDarkTheme, setShowModal }) {
  return (
    <header className="site-header">
      <div className="container header-container">
        <div className="logo-container">
          <button 
            className="logo-button" 
            onClick={() => setCurrentPage('home')}
            aria-label="Go to home page"
          >
            <img 
              src="/images/logo.png" 
              alt="a white and black cat is looking at the camera on the table" 
              className="logo" 
            />
            <span className="site-title">Feline Friends</span>
          </button>
        </div>
        
        <Navigation 
          currentPage={currentPage} 
          setCurrentPage={setCurrentPage} 
        />
        
        <HamburgerMenu 
          currentPage={currentPage} 
          setCurrentPage={setCurrentPage} 
        />
        
        <div className="header-actions">
          <button 
            className="subscribe-btn" 
            onClick={() => setShowModal(true)}
            aria-label="Subscribe to newsletter"
          >
            Subscribe
          </button>
          
          <ThemeToggle 
            darkTheme={darkTheme} 
            setDarkTheme={setDarkTheme} 
          />
        </div>
      </div>
    </header>
  );
}

export default Header;