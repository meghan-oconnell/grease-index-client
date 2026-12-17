import { Link } from "react-router";
import { useAuth } from "../auth/AuthContext.jsx";

export default function RegisterLoginNudge() {
  const { user } = useAuth();

  return (
    <section className="nudge">
      <div>
        <p className="charged-question">How much were you charged?</p>

        {user ? (
          <></>
        ) : (
          <p className="login-prompt">
            Login or register to share your price and help the next driver.
          </p>
        )}
      </div>

      <Link to="/login">
        <button>Share what you paid</button>
      </Link>
    </section>
  );
}
