import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import "../App.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const LogoutUser = () => {
    if (window.confirm("You wanna logout?")) {
      localStorage.clear();
      window.location.href = "/login";
    } else {
      window.location.href = "/recipes";
    }
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const auth = localStorage.getItem("token");

  const handleToggleMenu = () => {
    setIsOpen(false);
  };

  return (
    <div>
      <nav>
        <div className="nav-left">
          <FontAwesomeIcon
            icon={faBars}
            className="hamburger-icon"
            onClick={toggleMenu}
            style={isOpen ? { transform: "rotate(90deg)" } : {}}
          />

          <Link to="/" className="brand-logo" style={{ textDecoration: "none" }} onClick={handleToggleMenu}>
            🧑‍🍳 Cookee
          </Link>
        </div>
        <div className={`nav-right ${isOpen ? "open" : ""}`}>
          <ul>
            {auth ? (
              <>
                <li>
                  <NavLink to="/home" onClick={handleToggleMenu}>
                    🏠 Home
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/recipes" onClick={handleToggleMenu}>
                    📖 Recipes
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/addRecipe" onClick={handleToggleMenu}>
                    ✨ Create
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/kits" onClick={handleToggleMenu}>
                    🧰 Kits
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/locations" onClick={handleToggleMenu}>
                    🌍 Locations
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/chat" onClick={handleToggleMenu}>
                    💬 Chat
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/favouriteRecipes" onClick={handleToggleMenu}>
                    ❤️ Favourites
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/profile" onClick={handleToggleMenu}>
                    👤 Profile
                  </NavLink>
                </li>
                <li>
                  <button className="nav-logout-btn" onClick={LogoutUser}>
                    🚪 Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <NavLink to="/login" className="auth-btn">
                    🔑 Login
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/signup" className="auth-btn highlight">
                    🚀 SignUp
                  </NavLink>
                </li>
              </>
            )}
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
