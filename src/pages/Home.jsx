import Card from '../components/Card';

function Home({ setCurrentPage }) {
  const featuredBreeds = [
    {
      title: 'Milo',
      image: '/images/maine-coon.png',
      description: 'A black cat wearing a pair of glasses looks very cool!!',
      alt: 'Milo, a black cat wearing glasses looking very cool',
      attributes: {
        Size: 'Large',
        Temperament: 'Friendly',
        Activity: 'Moderate'
      }
    },
    {
      title: 'Luna',
      image: '/images/siamese.png',
      description: 'A orange long hair cat sits on the table and looks at the sky.',
      alt: 'Luna, an orange long-haired cat sitting on the table and looking at the sky',
      attributes: {
        Size: 'Medium',
        Temperament: 'Active',
        Activity: 'High'
      }
    },
    {
      title: 'Oreo',
      image: '/images/ragdoll.png',
      description: 'A white and blue eyes cat looks very melanchilic',
      alt: 'Oreo, a white cat with blue eyes looking melancholic',
      attributes: {
        Size: 'Large',
        Temperament: 'Gentle',
        Activity: 'Low'
      }
    }
  ];

  return (
    <div className="home-page">
      <section className="home-section container">
        <div className="featured-cat-banner">
          <img 
            src="/images/cat1.png" 
            alt="A colorful cat in a black background is looking at the camera" 
            className="featured-cat-image"
          />
          <div className="featured-content-overlay">
            <h1>Welcome to Feline Friends</h1>
            <p>Your complete guide to cats and their care</p>
          </div>
        </div>
      </section>
      
      <section className="intro-section section container">
        <div className="introduction-content">
          <div className="introduction-text">
            <h1>Welcome to Feline Friends</h1>
            <p>
              Discover everything you need to know about our beloved feline companions.
              From breed information to care tips, health advice to adoption guidance,
              we're here to help you and your cat live your best lives together.
            </p>
            <p>
              Cats have been our companions for thousands of years, bringing joy,
              comfort, and a touch of mystery to our homes. Whether you're a new
              cat parent or a seasoned feline enthusiast, we have resources to
              help you understand and care for these amazing animals.
            </p>
            <div className="action-button-group">
              <button 
                className="action-button"
                onClick={() => setCurrentPage('breeds')}
              >
                Explore Cat Breeds
              </button>
              <button 
                className="secondary-action-button"
                onClick={() => setCurrentPage('care')}
              >
                Care Guidelines
              </button>
            </div>
          </div>
        </div>
      </section>
      
      <section className="featured-section section container">
        <h2 className="section-title">Featured Cat Breeds</h2>
        <p className="section-description">
          Get to know some of our favorite cat breeds. Each has its own unique
          characteristics, temperament, and care requirements.
        </p>
        
        <div className="card-container">
          {featuredBreeds.map((breed, index) => (
            <Card
              key={index}
              title={breed.title}
              image={breed.image}
              description={breed.description}
              attributes={breed.attributes}
            />
          ))}
        </div>
        
        <div className="centered-content button-container">
          <button 
            className="action-button"
            onClick={() => setCurrentPage('breeds')}
          >
            View All Breeds
          </button>
        </div>
      </section>
      
      <section className="section container">
        <h2 className="section-title">Why Adopt a Cat?</h2>
        <div className="two-column">
          <div className="column">
            <p>
              Adopting a cat is a rewarding experience that brings joy, companionship,
              and warmth to your home. Cats are independent yet affectionate, making
              them perfect companions for various lifestyles.
            </p>
            <p>
              By adopting, you're giving a deserving cat a second chance at a loving
              home. Many shelters are overcrowded, and your decision to adopt saves
              a life and makes room for another cat in need.
            </p>
          </div>
          <div className="column">
            <p>
              Cats also provide numerous health benefits for their owners, including
              reduced stress, lower blood pressure, and improved mood. Their purring
              has even been shown to have therapeutic effects!
            </p>
            <p>
              Ready to find your perfect feline match? Visit our adoption page to
              learn about the process and see cats currently looking for homes.
            </p>
            <div className="adoption-button-container">
              <button 
                className="action-button"
                onClick={() => setCurrentPage('contact')}
              >
                Adoption Information
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;