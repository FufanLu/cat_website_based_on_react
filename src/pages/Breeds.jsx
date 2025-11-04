import { useState } from 'react';
import Card from '../components/Card';

function Breeds() {
    const allBreeds = [
        {
            title: 'Milo',
            image: '/images/maine-coon.png',
            description: 'A black cat wearing a pair of glasses looks very cool!!',
            alt: 'Milo, a black cat wearing glasses looking very cool',
            attributes: {
                Origin: 'United States',
                Size: 'Large',
                Coat: 'Long',
                Temperament: 'Gentle, Intelligent',
                Lifespan: '12-15 years'
            },
            category: 'long-hair'
        },
        {
            title: 'Luna',
            image: '/images/siamese.png',
            description: 'A orange long hair cat sits on the table and looks at the sky.',
            alt: 'Luna, an orange long-haired cat sitting on the table and looking at the sky',
            attributes: {
                Origin: 'Thailand',
                Size: 'Medium',
                Coat: 'Short',
                Temperament: 'Social, Vocal, Active',
                Lifespan: '15-20 years'
            },
            category: 'short-hair'
        },
        {
            title: 'Oreo',
            image: '/images/ragdoll.png',
            description: 'A white and blue eyes cat looks very melanchilic.',
            alt: 'Oreo, a white cat with blue eyes looking melancholic',
            attributes: {
                Origin: 'United States',
                Size: 'Large',
                Coat: 'Semi-long',
                Temperament: 'Calm, Affectionate',
                Lifespan: '12-17 years'
            },
            category: 'long-hair'
        },
        {
            title: 'Pumpkin',
            image: '/images/bengal.png',
            description: 'An orange cat is lifting its hand to reach something.',
            alt: 'Pumpkin, an orange cat lifting its paw to reach something',
            attributes: {
                Origin: 'United States',
                Size: 'Medium to Large',
                Coat: 'Short',
                Temperament: 'Energetic, Playful',
                Lifespan: '12-16 years'
            },
            category: 'short-hair'
        },
        {
            title: 'Whiskers',
            image: '/images/card2.png',
            description: 'An orange cat is sleeping on the floor.',
            alt: 'Whiskers, an orange cat sleeping on the floor',
            attributes: {
                Origin: 'Persia (Iran)',
                Size: 'Medium to Large',
                Coat: 'Long',
                Temperament: 'Gentle, Quiet',
                Lifespan: '10-15 years'
            },
            category: 'long-hair'
        },
        {
            title: 'Shadow',
            image: '/images/card3.png',
            description: 'A black and white baby cat looks so cute looking at the camera.',
            alt: 'Shadow, a cute black and white kitten looking at the camera',
            attributes: {
                Origin: 'United Kingdom',
                Size: 'Medium to Large',
                Coat: 'Short',
                Temperament: 'Easy-going, Calm',
                Lifespan: '12-20 years'
            },
            category: 'short-hair'
        },
        {
            title: 'Coco',
            image: '/images/card4.png',
            description: 'A baby cat hides on the sofa.',
            alt: 'Coco, a baby cat hiding on the sofa',
            attributes: {
                Origin: 'Scotland',
                Size: 'Medium',
                Coat: 'Short or Long',
                Temperament: 'Adaptable, Playful',
                Lifespan: '11-14 years'
            },
            category: 'special'
        },
        {
            title: 'Sphynx',
            image: '/images/card5.png',
            description: 'A white cat enjoys the smooth touch of its master.',
            alt: 'Sphynx, a white cat enjoying the touch of its owner',
            attributes: {
                Origin: 'Canada',
                Size: 'Medium',
                Coat: 'Hairless',
                Temperament: 'Affectionate, Energetic',
                Lifespan: '8-14 years'
            },
            category: 'special'
        }
        ];

    const [filterCategory, setFilterCategory] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredBreeds = allBreeds.filter(breed => {
        const matchesCategory = filterCategory === 'all' || breed.category === filterCategory;
        const matchesSearch = breed.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            breed.description.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="breeds-page container">
            <section className="section">
                <h1>Cat Breeds Guide</h1>
                <p className="section-description">
                    Explore our comprehensive guide to cat breeds. Learn about their characteristics,
                    temperaments, and care requirements to find the perfect feline companion for your home.
                </p>

                <div className="filter-controls filter-section-spacing">
                    <div className="search-container">
                        <input
                            type="text"
                            id="breed-search"
                            placeholder="Search breeds..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="search-input"
                        />
                    </div>

                    <div className="category-filters">
                        <span className="filter-label">Filter by:</span>
                        <div className="filter-buttons">
                            <button
                                className={`filter-option ${filterCategory === 'all' ? 'selected-filter' : ''}`}
                                onClick={() => setFilterCategory('all')}
                                aria-pressed={filterCategory === 'all'}
                            >
                                All
                            </button>
                            <button
                                className={`filter-option ${filterCategory === 'short-hair' ? 'selected-filter' : ''}`}
                                onClick={() => setFilterCategory('short-hair')}
                                aria-pressed={filterCategory === 'short-hair'}
                            >
                                Short Hair
                            </button>
                            <button
                                className={`filter-option ${filterCategory === 'long-hair' ? 'selected-filter' : ''}`}
                                onClick={() => setFilterCategory('long-hair')}
                                aria-pressed={filterCategory === 'long-hair'}
                            >
                                Long Hair
                            </button>
                            <button
                                className={`filter-option ${filterCategory === 'special' ? 'selected-filter' : ''}`}
                                onClick={() => setFilterCategory('special')}
                                aria-pressed={filterCategory === 'special'}
                            >
                                Special
                            </button>
                        </div>
                    </div>
                </div>

                {filteredBreeds.length > 0 ? (
                    <div className="card-container breeds-grid">
                        {filteredBreeds.map((breed, index) => (
                            <Card
                                key={index}
                                title={breed.title}
                                image={breed.image}
                                description={breed.description}
                                attributes={breed.attributes}
                            />
                        ))}
                    </div>
                ) : (
                    <p className="no-results">No breeds found matching your criteria. Try adjusting your filters.</p>
                )}
            </section>

            <section className="section breed-info">
                <h2>Understanding Cat Breeds</h2>
                <p>
                    When choosing a cat breed, it's important to consider factors beyond appearance.
                    Different breeds have different temperaments, energy levels, and care requirements.
                    Some breeds are more vocal, while others are quieter. Some need extensive grooming,
                    while others require minimal maintenance.
                </p>
                <p>
                    Consider your lifestyle, living situation, and the amount of time you can dedicate
                    to your cat before making a decision. Remember that each cat, regardless of breed,
                    has its own unique personality.
                </p>
                <p>
                    It's also worth noting that many cats available for adoption are mixed breeds or
                    domestic shorthairs/longhairs. These cats can make wonderful companions and often
                    have fewer genetic health issues than purebred cats.
                </p>
            </section>
        </div>
    );

};
export default Breeds;