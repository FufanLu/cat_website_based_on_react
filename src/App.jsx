import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Breeds from './pages/Breeds';
import Care from './pages/Care';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import SkipLink from './components/SkipLink';
import Modal from './components/Modal';
import './css/theme.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  
  const [darkTheme, setDarkTheme] = useState(false);
  
  const [showModal, setShowModal] = useState(false);
  
  const [userDetails, setUserDetails] = useState({
    name: '',
    email: ''
  });

  useEffect(() => {
    if (darkTheme) {
      document.body.classList.add('dark-theme');
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
      document.body.classList.remove('dark-theme');
    }
  }, [darkTheme]);

  const handleSubscribe = (newDetails) => {
    setUserDetails(newDetails);
    setShowModal(false);
  };

  return (
    <div className="app">
      <SkipLink />
      
      <Header 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        darkTheme={darkTheme} 
        setDarkTheme={setDarkTheme}
        setShowModal={setShowModal}
      />
      
      <main id="main-content">
        {currentPage === 'home' && <Home setCurrentPage={setCurrentPage} />}
        {currentPage === 'breeds' && <Breeds />}
        {currentPage === 'care' && <Care />}
        {currentPage === 'gallery' && <Gallery />}
        {currentPage === 'contact' && <Contact />}
      </main>
      
      <Footer 
        setCurrentPage={setCurrentPage} 
        setShowModal={setShowModal}
      />
      
      {showModal && (
        <Modal 
          onClose={() => setShowModal(false)} 
          onSubmit={handleSubscribe}
          userDetails={userDetails}
        />
      )}
    </div>
  );
}

export default App;