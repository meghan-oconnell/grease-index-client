import { createContext, useContext, useState, useEffect } from "react";
import { API } from "../api/client.js";

const AuthContext = createContext();

async function authorizeMe() {
  const token = window.localStorage.getItem("token");
  if (!token) {
    return null;
  }
  const { data } = await API.get("/users/me", {
    headers: { Authorization: `Bearer ${token}` },
  });

  return data;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = async (credentials) => {
    const { data } = await API.post("/users/login", credentials);
    console.log("login:", data);
    window.localStorage.setItem("token", data.token);
    const me = await authorizeMe();
    console.log("me:", me);
    setUser(me);
  };

  const register = async (newUser) => {
    const { data } = await API.post("/users/register", newUser);
    window.localStorage.setItem("token", data.token);
    const me = await authorizeMe();
    setUser(me);
  };

  const logout = () => {
    window.localStorage.removeItem("token");
    setUser(null);
  };

  useEffect(() => {
    const checkToken = () => {
      if (window.localStorage.getItem("token")) {
        authorizeMe();
      }
    };
    checkToken();
  }, []);

  const value = { user, login, register, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
