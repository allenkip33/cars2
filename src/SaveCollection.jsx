import React from 'react';

function SavedCollection({ savedItems, onRemoveSaved }) {
  return (
    <aside className="saved-panel">
      <h3 className="form-title">⭐ Saved Cars ({savedItems.length})</h3>
      {savedItems.length === 0 ? (
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '10px' }}>
          No vehicles pinned to your dashboard.
        </p>
      ) : (
        <ul className="saved-list">
          {savedItems.map((car) => (
            <li key={car.id} className="saved-item">
              <span>{car.make} {car.model}</span>
              <button onClick={() => onRemoveSaved(car.id)} className="remove-link">
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}

export default SavedCollection;
