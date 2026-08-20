import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import wilsonsLogo from "../../assets/branding/wilsons-logo.png";

function Navbar() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedTheme =
      localStorage.getItem("wilsons-theme");

    const systemPrefersDark =
      window.matchMedia &&
      window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;

    const initialTheme =
      savedTheme ||
      (systemPrefersDark
        ? "dark"
        : "light");

    setTheme(initialTheme);

    document.documentElement.setAttribute(
      "data-theme",
      initialTheme
    );
  }, []);

  const toggleTheme = () => {
    const nextTheme =
      theme === "light"
        ? "dark"
        : "light";

    setTheme(nextTheme);

    document.documentElement.setAttribute(
      "data-theme",
      nextTheme
    );

    localStorage.setItem(
      "wilsons-theme",
      nextTheme
    );
  };

  return (
    <header className="navbar">
      <Link
        to="/"
        className="navbar__brand"
      >
        <img
          src={wilsonsLogo}
          alt="Wilson's Juice Company"
          className="navbar__logo"
        />
      </Link>

      <nav className="navbar__links">
        <Link to="/story">
          Our Story
        </Link>

        <Link to="/flavors">
          Flavors
        </Link>

        <Link to="/shop">
          Shop
        </Link>

        <Link to="/contact">
          Find Us
        </Link>
      </nav>

      <div className="navbar__actions">
        <button
          type="button"
          className="navbar__theme-toggle"
          onClick={toggleTheme}
          aria-label={
            theme === "light"
              ? "Switch to dark mode"
              : "Switch to light mode"
          }
          title={
            theme === "light"
              ? "Dark mode"
              : "Light mode"
          }
        >
          <span className="navbar__theme-icon">
            {theme === "light"
              ? "☾"
              : "☀"}
          </span>
        </button>

        <button
          type="button"
          className="navbar__text-button"
        >
          Menu
        </button>

        <Link
          to="/shop"
          className="navbar__cart"
        >
          Cart
          <span>0</span>
        </Link>
      </div>
    </header>
  );
}

export default Navbar;