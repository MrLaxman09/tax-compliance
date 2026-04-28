import { useEffect, useState } from "react";
import AuthContext from "./auth-context";

const getStoredAuth = () => {
  const token = localStorage.getItem("token");
  const rawUser = localStorage.getItem("user");
  let user = null;

  if (rawUser) {
    try {
      user = JSON.parse(rawUser);
    } catch {
      localStorage.removeItem("user");
    }
  }

  return {
    token: token || "",
    user,
  };
};

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(getStoredAuth);

  useEffect(() => {
    const syncAuth = () => {
      setAuth(getStoredAuth());
    };

    window.addEventListener("storage", syncAuth);
    window.addEventListener("auth:changed", syncAuth);

    return () => {
      window.removeEventListener("storage", syncAuth);
      window.removeEventListener("auth:changed", syncAuth);
    };
  }, []);

  const updateSession = (token, user) => {
    if (token && user) {
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }

    window.dispatchEvent(new Event("auth:changed"));
    setAuth({ token: token || "", user: user || null });
  };

  const login = ({ token, user }) => {
    updateSession(token, user);
  };

  const logout = () => {
    updateSession("", null);
  };

  return (
    <AuthContext.Provider
      value={{
        token: auth.token,
        user: auth.user,
        isAuthenticated: Boolean(auth.token),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
