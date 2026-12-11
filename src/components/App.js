
import React, { useState } from "react";
import "./../styles/App.css";

// Keep your existing states array above this component.

function App() {
  const [selectedState, setSelectedState] = useState(0);
  const [selectedCity, setSelectedCity] = useState(0);
  const [selectedLandmark, setSelectedLandmark] = useState(0);

  const currentState = states[selectedState];
  const currentCity = currentState.city[selectedCity];
  const currentLandmark = currentCity.landmarks[selectedLandmark];

  const handleStateChange = (e) => {
    setSelectedState(Number(e.target.value));
    setSelectedCity(0);
    setSelectedLandmark(0);
  };

  const handleCityChange = (e) => {
    setSelectedCity(Number(e.target.value));
    setSelectedLandmark(0);
  };

  const handleLandmarkChange = (e) => {
    setSelectedLandmark(Number(e.target.value));
  };

  return (
    <div id="main">

      {/* State Dropdown */}
      <select
        id="state"
        value={selectedState}
        onChange={handleStateChange}
      >
        {states.map((state, index) => (
          <option key={index} value={index}>
            {state.name}
          </option>
        ))}
      </select>

      <div id="state-name">{currentState.name}</div>
      <div id="state-description">{currentState.description}</div>

      {/* City Dropdown */}
      <select
        id="city"
        value={selectedCity}
        onChange={handleCityChange}
      >
        {currentState.city.map((city, index) => (
          <option key={index} value={index}>
            {city.name}
          </option>
        ))}
      </select>

      <div id="city-name">{currentCity.name}</div>
      <div id="city-description">{currentCity.description}</div>

      {/* Landmark Dropdown */}
      <select
        id="landmark"
        value={selectedLandmark}
        onChange={handleLandmarkChange}
      >
        {currentCity.landmarks.map((landmark, index) => (
          <option key={index} value={index}>
            {landmark.name}
          </option>
        ))}
      </select>

      <div id="landmark-name">{currentLandmark.name}</div>
      <div id="landmark-description">
        {currentLandmark.description}
      </div>

    </div>
  );
}

export default App;
