import { useState } from "react";
import cities from "./cities.json";
import "./index.css";

function getDistance(a, b) {
  a = a.toLowerCase();
  b = b.toLowerCase();

  let distance = 0;

  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) {
      distance++;
    }
  }

  return distance + Math.abs(a.length - b.length);
}

function App() {
  const [text, setText] = useState("");
  let suggestions = [];

if (text !== "") {
  suggestions = cities
    .map((city) => {
      const startsWith = city.startsWith(text);
      return {
        name: city,
        distance: getDistance(text, city),
        startsWith: startsWith,
      };
    })
    .filter((city) => {
      return city.startsWith || city.distance <= 2;
    })
    .sort((a, b) => {
      if (a.startsWith && !b.startsWith) {
        return -1;
      }
      if (!a.startsWith && b.startsWith) {
        return 1;
      }
      return a.distance - b.distance;
    })
    .slice(0, 5);
}
  const bestCity = suggestions[0]?.name || "";
  function handleChange(event) {
    setText(event.target.value);
  }
  function selectCity(city) {
    setText(city);
  }
  return (
    <div className="app">
      <h2 className="title">Find a City</h2>
      <div className="inputBox">
        {bestCity.startsWith(text) && (
          <div className="hint">
            <span>{text}</span>
            <span className="gray">
              {bestCity.substring(text.length)}
            </span>
          </div>
        )}

        <input
          value={text}
          onChange={handleChange}
          placeholder="Type a city..."
        />
      </div>
      {suggestions.length > 0 && (
        <div className="list">
          {suggestions.map((city) => (
            <div
              className="city"
              key={city.name}
              onClick={() => selectCity(city.name)}
            >
              {city.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;