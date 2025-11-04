import FilterableGallery from '../components/FilterableGallery';

function Gallery() {
  const galleryItems = [
    {
      image: '/images/cat1.png',
      alt: 'a white and black cat is looking at the camera on the table',
      title: 'Sunbathing Tabby',
      category: 'tabby',
      date: '2023-06-15'
    },
    {
      image: '/images/cat2.png',
      alt: 'An orange cat is sleeping on the floor',
      title: 'Midnight Mystery',
      category: 'Orange',
      date: '2023-07-22'
    },
    {
      image: '/images/cat3.png',
      alt: 'A black and white baby cat looks so cute looking at the camera',
      title: 'Playful Siamese',
      category: 'siamese',
      date: '2023-08-04'
    },
    {
      image: '/images/card4.png',
      alt: 'A baby cat hides on the sofa',
      title: 'Winter Wonderland',
      category: 'maine coon',
      date: '2023-01-12'
    },
    {
      image: '/images/card5.png',
      alt: 'A white cat enjoys the smooth touch of its master',
      title: 'Dreaming Calico',
      category: 'calico',
      date: '2023-03-18'
    },
    {
      image: '/images/card6.png',
      alt: 'A long hair cat sits on the chair is looking at the camera',
      title: 'Floppy Ragdoll',
      category: 'ragdoll',
      date: '2023-04-08'
    },
    {
      image: '/images/ragdoll.png',
      alt: 'A white and blue eyes cat looks very melanchilic',
      title: 'Formal Affair',
      category: 'tuxedo',
      date: '2023-02-14'
    },
    {
      image: '/images/siamese.png',
      alt: 'A orange long hair cat sits on the table and looks at the sky',
      title: 'Tangled Up',
      category: 'tabby',
      date: '2023-09-02'
    }
  ];

  return (
    <div className="gallery-page container">
      <section className="section">
        <h1>Cat Gallery</h1>
        <p className="section-description">
          Explore our collection of beautiful cat photos. Use the filters to sort by category or date.
        </p>
        
        <FilterableGallery items={galleryItems} />
      </section>
      
      <section className="section gallery-info">
        <h2>About Our Gallery</h2>
        <p>
          Our gallery features cats of various breeds and personalities. All photos are
          contributed by cat owners from our community.
        </p>
        <p>
          Have a great photo of your cat that you'd like to share? Contact us to learn
          how to submit your photos for consideration in our gallery.
        </p>
      </section>
    </div>
  );
}

export default Gallery;