import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "./AuthContext.jsx";

export default function RegisterOrLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [error, setError] = useState(null);

  const tryLogin = async (formData) => {
    setError(null);

    const username = formData.get("username");
    const password = formData.get("password");

    try {
      await login({ username, password });
      navigate("/account");
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <>
      <h1>Login</h1>
      <form action={tryLogin}>
        <label>
          Username:
          <input name="username" />
        </label>
        <label>
          Password:
          <input name="password" />
        </label>
        <button>Get in</button>
        {error && <p role="alert">{error}</p>}
      </form>
    </>
  );
}
