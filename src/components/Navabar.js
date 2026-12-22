
import React from "react";

function Navbar({ go }) {
  const menuItems = ["Home", "Explore", "Community", "Map", "About"];

  return (
    <header className="navbar">
      <div
        className="logo"
        onClick={() => go("Home")}
        style={{ cursor: "pointer" }}
      >
        HiddenHorizon
      </div>

      <nav>
        {menuItems.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => go(item)}
          >
            {item}
          </button>
        ))}
      </nav>

      <div className="nav-actions">
        <button
          className="signin"
          type="button"
          onClick={() => go("Login")}
        >
          Sign in
        </button>

        <button
          className="profile"
          type="button"
          onClick={() => go("Login")}
          aria-label="Profile"
        >
          👤
        </button>
      </div>
    </header>
  );
}

export default Navbar;
