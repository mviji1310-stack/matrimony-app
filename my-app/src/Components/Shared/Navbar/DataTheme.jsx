import React, { useState, useEffect } from "react";
import "./DataTheme.css";

const DataTheme = () => {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const handleToggle = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div className="theme-switch-container">
      <span className="theme-label">{theme === "dark" ? "Dark" : "Light"}</span>
      <label className="switch">
        <input type="checkbox" checked={theme === "dark"} onChange={handleToggle} />
        <span className="slider round"></span>
      </label>
    </div>
  );
};

export default DataTheme;
