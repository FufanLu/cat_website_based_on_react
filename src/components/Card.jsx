import '../css/cards.css';

function Card({ title, image, description, attributes }) {
  return (
    <div className="card">
      <div className="card-image-container">
        <img 
          src={image} 
          alt={`${title} cat`} 
          className="card-image" 
        />
      </div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
        
        {attributes && (
          <div className="card-attributes">
            {Object.entries(attributes).map(([key, value]) => (
              <div key={key} className="attribute">
                <span className="attribute-label">{key}:</span>
                <span className="attribute-value">{value}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Card;