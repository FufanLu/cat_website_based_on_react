import { useState } from 'react';
import Dropdown from './Dropdown';
import '../css/navigation.css';

function Navigation({ currentPage, setCurrentPage }) {
  const [showResourcesDropdown, setShowResourcesDropdown] = useState(false);
  
  const handleNavigate = (page) => {
    setCurrentPage(page);
    setShowResourcesDropdown(false);
  };
  
  const toggleResourcesDropdown = () => {
    setShowResourcesDropdown(!showResourcesDropdown);
  };

  return (
    <nav className="main-nav" aria-label="Main navigation">
      <ul className="nav-list">
        <li className={`nav-item ${currentPage === 'home' ? 'active' : ''}`}>
          <button
            className="nav-link"
            onClick={() => handleNavigate('home')}
            aria-current={currentPage === 'home' ? 'page' : undefined}
          >
            Home
          </button>
        </li>
        
        <li className={`nav-item ${currentPage === 'breeds' ? 'active' : ''}`}>
          <button
            className="nav-link"
            onClick={() => handleNavigate('breeds')}
            aria-current={currentPage === 'breeds' ? 'page' : undefined}
          >
            Cat Breeds
          </button>
        </li>
        
        <li className={`nav-item ${currentPage === 'care' ? 'active' : ''}`}>
          <button
            className="nav-link"
            onClick={() => handleNavigate('care')}
            aria-current={currentPage === 'care' ? 'page' : undefined}
          >
            Care Tips
          </button>
        </li>
        
        <li className="nav-item dropdown-container">
          <button
            className={`nav-link dropdown-toggle ${showResourcesDropdown ? 'active' : ''}`}
            onClick={toggleResourcesDropdown}
            aria-haspopup="true"
            aria-expanded={showResourcesDropdown}
          >
            Resources
            <span className="dropdown-icon" aria-hidden="true">▼</span>
          </button>
          
          {showResourcesDropdown && (
            <Dropdown
              items={[
                { label: 'Health Guides', action: () => handleNavigate('care') },
                { label: 'Adoption Tips', action: () => handleNavigate('contact') },
              ]}
            />
          )}
        </li>
        
        <li className={`nav-item ${currentPage === 'gallery' ? 'active' : ''}`}>
          <button
            className="nav-link"
            onClick={() => handleNavigate('gallery')}
            aria-current={currentPage === 'gallery' ? 'page' : undefined}
          >
            Gallery
          </button>
        </li>
        
        <li className={`nav-item ${currentPage === 'contact' ? 'active' : ''}`}>
          <button
            className="nav-link"
            onClick={() => handleNavigate('contact')}
            aria-current={currentPage === 'contact' ? 'page' : undefined}
          >
            Contact/Adoption
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;