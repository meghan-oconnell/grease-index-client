import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "./AuthContext.jsx";

export default function LoginRegister() {
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const [loginError, setLoginError] = useState(null);
  const [registerError, setRegisterError] = useState(null);

  const tryLogin = async (formData) => {
    setLoginError(null);

    const username = formData.get("loginUsername");
    const password = formData.get("loginPassword");

    try {
      await login({ username, password });

      navigate("/account");
    } catch (error) {
      setLoginError(error.message);
    }
  };

  const tryRegister = async (formData) => {
    setRegisterError(null);

    const username = formData.get("registerUsername");
    const password = formData.get("registerPassword");

    try {
      await register({ username, password });
      navigate("/account");
    } catch (error) {
      setRegisterError(error.message);
    }
  };

  return (
    <>
      <h1>Login or sign up</h1>
      <section className="auth-container">
        <form action={tryLogin} className="auth-form login-form">
          <h3>Welcome back</h3>
          <label htmlFor="loginUsername">Username:</label>
          <input id="loginUsername" name="loginUsername" />
          <label htmlFor="loginPassword">Password:</label>
          <input id="loginPassword" name="loginPassword" type="password" />
          <button>Get in</button>
          {loginError && <p role="alert">{loginError}</p>}
        </form>

        <form action={tryRegister} className="auth-form register-form">
          <h3>Create an account</h3>
          <label htmlFor="registerUsername">Pick a username:</label>
          <input id="registerUsername" name="registerUsername" />
          <label htmlFor="registerPassword">Create a password:</label>
          <input
            id="registerPassword"
            name="registerPassword"
            type="password"
          />
          <button>Register</button>
          {registerError && <p role="alert">{registerError}</p>}
        </form>
      </section>
    </>
  );
}
