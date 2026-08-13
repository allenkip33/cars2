import React, { useState } from 'react';

function Form({ onAddCar }) {
  const [carData, setCarData] = useState({ make: '', model: '', year: '', type: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!carData.make.trim() || !carData.model.trim() || !carData.type.trim()) {
      alert('All specification fields must be complete.');
      return;
    }

    onAddCar({ ...carData, id: Date.now() });
    setCarData({ make: '', model: '', year: '', type: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="car-form">
      <h3 className="form-title"> Add New Car</h3>
      
      <div className="form-group">
        <label className="form-label">Make</label>
        <input 
          type="text" 
          value={carData.make} 
          onChange={(e) => setCarData({...carData, make: e.target.value})} 
          className="form-input" 
          placeholder="e.g., Toyota"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Model</label>
        <input 
          type="text" 
          value={carData.model} 
          onChange={(e) => setCarData({...carData, model: e.target.value})} 
          className="form-input" 
          placeholder="e.g., Camry"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Year</label>
        <input 
          type="number" 
          value={carData.year} 
          onChange={(e) => setCarData({...carData, year: e.target.value})} 
          className="form-input" 
          placeholder="e.g., 2025"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Type</label>
        <input 
          type="text" 
          value={carData.type} 
          onChange={(e) => setCarData({...carData, type: e.target.value})} 
          className="form-input" 
          placeholder="e.g., Sedan"
        />
      </div>

      <button type="submit" className="submit-button">Add to Fleet</button>
    </form>
  );
}

export default Form;
