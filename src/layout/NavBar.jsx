import { NavLink } from "react-router";

export default function NavBar() {
  return (
    <header>
      <nav className="nav-bar">
        <NavLink to="/" className="grease-index-logo">
          The Grease Index
        </NavLink>
        <div className="nav-links">
          <NavLink to="/about">About</NavLink>
          <NavLink to="/login">Login</NavLink>
          <NavLink to="/account">My Account</NavLink>
        </div>
      </nav>
    </header>
  );
}
