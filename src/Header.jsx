import React from 'react';

function Header({ query, onQueryChange }) {
  return (
    <header className="header-banner">
      <div className="header-content">
        <div className="header-title">
          <h1>Al-Husnain Motors LTD</h1>
        </div>
        <input 
          type="text" 
          placeholder=" Search inventory by make, model, or type..." 
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          className="search-input"
        />
      </div>
    </header>
  );
}

export default Header;
