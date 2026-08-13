import React, { useState } from 'react';
import Header from './Header.jsx';
import Form from './Form.jsx';
import Display from './Display.jsx';
import SavedCollection from './SaveCollection.jsx';
import Toyota from './assets/Toyota.jpg';
import Ford from './assets/ford.jpg';
import Tesla from './assets/tesla.jpg';


function App() {
  const [cars, setCars] = useState([
    { id: 1, make: 'Toyota', model: 'Camry', year: 2024, type: 'Sedan', image: Toyota },
    { id: 2, make: 'Ford', model: 'Mustang', year: 2023, type: 'Coupe', image: Ford },
    { id: 3, make: 'Tesla', model: 'Model Y', year: 2025, type: 'SUV', image: Tesla }
  ]);

  const [savedCars, setSavedCars] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const handleAddCar = (newCar) => {
    setCars((prev) => [{ ...newCar, image: "" }, ...prev]);
  };

  const handleSaveCar = (carToSave) => {
    if (savedCars.some((item) => item.id === carToSave.id)) {
      alert('This specific vehicle is already saved.');
      return;
    }
    setSavedCars((prev) => [...prev, carToSave]);
  };

  const handleRemoveSaved = (id) => {
    setSavedCars((prev) => prev.filter((car) => car.id !== id));
  };

  const filteredCars = cars.filter((car) => {
    const query = searchQuery.toLowerCase();
    return (
      car.make.toLowerCase().includes(query) ||
      car.model.toLowerCase().includes(query) ||
      car.type.toLowerCase().includes(query)
    );
  });

  return (
    <div>
      <Header query={searchQuery} onQueryChange={setSearchQuery} />
      
      <div className="app-container">
        <div className="layout-grid">
          <Form onAddCar={handleAddCar} />
          <Display items={filteredCars} onSelectCar={handleSaveCar} />
          <SavedCollection savedItems={savedCars} onRemoveSaved={handleRemoveSaved} />
        </div>
      </div>
    </div>
  );
}

export default App;
