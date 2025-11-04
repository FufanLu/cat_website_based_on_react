import { useState } from 'react';

function HamburgerMenu({ currentPage, setCurrentPage }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };
  
  const toggleResources = (e) => {
    e.stopPropagation();
    setResourcesOpen(!resourcesOpen);
  };
  
  const handleNavigate = (page) => {
    setCurrentPage(page);
    setMenuOpen(false);
    setResourcesOpen(false);
  };

  return (
    <div className="hamburger-menu">
      <button 
        className={`hamburger-button ${menuOpen ? 'open' : ''}`}
        onClick={toggleMenu}
        aria-expanded={menuOpen}
        aria-label="Main Menu"
      >
        <span className="hamburger-line"></span>
        <span className="hamburger-line"></span>
        <span className="hamburger-line"></span>
      </button>
      
      {menuOpen && (
        <div className="mobile-menu">
          <nav aria-label="Mobile navigation">
            <ul className="mobile-nav-list">
              <li className={currentPage === 'home' ? 'active' : ''}>
                <button
                  className="mobile-nav-link"
                  onClick={() => handleNavigate('home')}
                  aria-current={currentPage === 'home' ? 'page' : undefined}
                >
                  Home
                </button>
              </li>
              
              <li className={currentPage === 'breeds' ? 'active' : ''}>
                <button
                  className="mobile-nav-link"
                  onClick={() => handleNavigate('breeds')}
                  aria-current={currentPage === 'breeds' ? 'page' : undefined}
                >
                  Cat Breeds
                </button>
              </li>
              
              <li className={currentPage === 'care' ? 'active' : ''}>
                <button
                  className="mobile-nav-link"
                  onClick={() => handleNavigate('care')}
                  aria-current={currentPage === 'care' ? 'page' : undefined}
                >
                  Care Tips
                </button>
              </li>
              
              <li className="mobile-dropdown">
                <button
                  className="mobile-nav-link mobile-dropdown-toggle"
                  onClick={toggleResources}
                  aria-expanded={resourcesOpen}
                >
                  Resources
                  <span className="mobile-dropdown-icon" aria-hidden="true">
                    {resourcesOpen ? '▲' : '▼'}
                  </span>
                </button>
                
                {resourcesOpen && (
                  <ul className="mobile-dropdown-menu">
                    <li>
                      <button
                        className="mobile-dropdown-item"
                        onClick={() => handleNavigate('care')}
                      >
                        Health Guides
                      </button>
                    </li>
                    <li>
                      <button
                        className="mobile-dropdown-item"
                        onClick={() => handleNavigate('contact')}
                      >
                        Adoption Tips
                      </button>
                    </li>
                  </ul>
                )}
              </li>
              
              <li className={currentPage === 'gallery' ? 'active' : ''}>
                <button
                  className="mobile-nav-link"
                  onClick={() => handleNavigate('gallery')}
                  aria-current={currentPage === 'gallery' ? 'page' : undefined}
                >
                  Gallery
                </button>
              </li>
              
              <li className={currentPage === 'contact' ? 'active' : ''}>
                <button
                  className="mobile-nav-link"
                  onClick={() => handleNavigate('contact')}
                  aria-current={currentPage === 'contact' ? 'page' : undefined}
                >
                  Contact/Adoption
                </button>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </div>
  );
}

export default HamburgerMenu;