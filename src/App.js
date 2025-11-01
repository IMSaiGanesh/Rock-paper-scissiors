import React, { useState, useEffect, useMemo } from 'react';
import Game from './components/Game';
import './App.css';

function App() {
  const [theme, setTheme] = useState('default');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // ✅ Memoize the themes object so it doesn't change every render
  const themes = useMemo(
    () => ({
      default: ['#667eea', '#764ba2'],
      nature: ['#1e3c72', '#2a5298'],
      sunset: ['#ff6b6b', '#ffa726'],
      forest: ['#2e7d32', '#4caf50'],
      cyber: ['#0f0c29', '#302b63'],
      candy: ['#ff9a9e', '#fecfef'],
    }),
    []
  );

  useEffect(() => {
    const [primary, secondary] = themes[theme];
    const root = document.documentElement;
    root.style.setProperty('--primary-color', primary);
    root.style.setProperty('--secondary-color', secondary);
  }, [theme, themes]); // ✅ fixed dependency array

  return (
    <div className={`App theme-${theme}`}>
      <div className="particle"></div>
      <div className="particle"></div>
      <div className="particle"></div>
      <div className="particle"></div>

      <div className="theme-selector">
        <button
          className="theme-button"
          onClick={() => setDropdownOpen(!dropdownOpen)}
        >
          🎨 Choose Theme
        </button>

        <div className={`theme-dropdown ${dropdownOpen ? 'show' : ''}`}>
          {Object.keys(themes).map((key) => (
            <div
              key={key}
              className="theme-option"
              onClick={() => {
                setTheme(key);
                setDropdownOpen(false);
              }}
            >
              <div className={`theme-color ${key}`}></div>
              <span style={{ textTransform: 'capitalize' }}>{key}</span>
            </div>
          ))}
        </div>
      </div>

      <Game theme={theme} />
    </div>
  );
}

export default App;
