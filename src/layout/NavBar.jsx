import { NavLink } from "react-router";
import { useAuth } from "../auth/AuthContext";

export default function NavBar() {
  const { user, logout } = useAuth();

  return (
    <header>
      <nav>
        <NavLink to="/" className="grease-index-logo">
          The Grease Index
        </NavLink>
        <div className="nav-links">
          <NavLink to="/about">About</NavLink>
          {user ? (
            <>
              <NavLink to="/account">My Account</NavLink>
              <NavLink to="/login" onClick={() => logout()}>
                Logout
              </NavLink>
            </>
          ) : (
            <>
              <NavLink to="/login" className="nav-button">
                Login or Register
              </NavLink>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
