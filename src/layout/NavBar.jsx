import { NavLink, Link } from "react-router";

export default function NavBar() {
  return (
    <header>
      <h1>
        <Link to="/">The Grease Index</Link>
      </h1>
      <nav>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/login">Login</NavLink>
        <NavLink to="/account">My Account</NavLink>
      </nav>
    </header>
  );
}
