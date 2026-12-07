import { Link, NavLink } from "react-router";

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="brand">
        ShopEasy
      </Link>

      <nav className="nav-links">
        {/* NavLink adds the class "active" to the link of the current page */}
        <NavLink to="/" end>
          Home
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
