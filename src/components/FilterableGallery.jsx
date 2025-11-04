import { useState, useEffect } from 'react';
import '../css/gallery.css';

function FilterableGallery({ items }) {
  const [filteredItems, setFilteredItems] = useState(items);
  const [activeFilter, setActiveFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  
  const categories = ['all', ...new Set(items.map(item => item.category))];
  
  useEffect(() => {
    let result = [...items];
    
    if (activeFilter !== 'all') {
      result = result.filter(item => item.category === activeFilter);
    }
    
    result.sort((a, b) => {
      if (sortBy === 'name') {
        return a.title.localeCompare(b.title);
      } else if (sortBy === 'newest') {
        return new Date(b.date) - new Date(a.date);
      }
      return 0;
    });
    
    setFilteredItems(result);
  }, [items, activeFilter, sortBy]);
  
  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
  };
  
  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };
  
  return (
    <div className="gallery-section">
      <div className="gallery-controls">
        <div className="filter-buttons">
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${activeFilter === category ? 'active' : ''}`}
              onClick={() => handleFilterChange(category)}
              aria-pressed={activeFilter === category}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
        
        <div className="sort-control">
          <label htmlFor="sort-select">Sort by:</label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={handleSortChange}
            className="sort-select"
          >
            <option value="name">Name</option>
            <option value="newest">Newest</option>
          </select>
        </div>
      </div>
      
      <div 
        className="gallery-container"
        aria-live="polite"
      >
        {filteredItems.length > 0 ? (
          filteredItems.map((item, index) => (
            <div key={index} className="gallery-item">
              <img
                src={item.image}
                alt={item.alt}
                className="gallery-image"
              />
              <div className="gallery-item-overlay">
                <h3 className="gallery-item-title">{item.title}</h3>
                <p className="gallery-item-category">{item.category}</p>
              </div>
            </div>
          ))
        ) : (
          <p className="no-results">No items found for this filter.</p>
        )}
      </div>
    </div>
  );
}

export default FilterableGallery;