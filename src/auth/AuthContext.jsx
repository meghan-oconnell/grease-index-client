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
  const [user, setUser] = useState();

  const login = async (credentials) => {
    const { data } = await API.post("/users/login", credentials);
    console.log("login:", data);
    window.localStorage.setItem("token", data.token);
    const me = await authorizeMe();
    console.log("me:", me);
    setUser(me);
    console.log("user:", user);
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
    let active = true;

    async function loadUser() {
      try {
        const currentUser = await authorizeMe();
        if (active) setUser(currentUser);
      } catch (error) {
        if (!active) return;

        if (error.response?.status === 401) {
          window.localStorage.removeItem("token");
          setUser(null);
        } else {
          console.log("Could not load user: ", error);
        }
      }
    }

    loadUser();

    return () => {
      active = false;
    };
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
