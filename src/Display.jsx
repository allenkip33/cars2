import React from 'react';

function Display({ items, onSelectCar }) {
  return (
    <main className="car-grid">
      {items.length === 0 ? (
        <p className="empty-message">No fleet items match your search filters.</p>
      ) : (
        items.map((car) => (
          <article key={car.id} className="car-card">
            
            {}
            <div className="card-image-slot">
              {car.image ? (
                <img src={car.image} alt={`${car.year} ${car.make} ${car.model}`} />
              ) : (
                <span style={{ color: 'var(--text-muted)' }}>[ No Image Provided ]</span>
              )}
            </div>

            <div className="card-badge">{car.type}</div>
            <h3 className="card-title">{car.year} {car.make} {car.model}</h3>
            <button onClick={() => onSelectCar(car)} className="action-button">
              Save Vehicle
            </button>
          </article>
        ))
      )}
    </main>
  );
}

export default Display;
