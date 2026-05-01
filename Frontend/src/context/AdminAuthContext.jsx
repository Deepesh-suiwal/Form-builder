import { createContext, useContext, useEffect, useState } from "react";
import instance from "../axiosConfig.js";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ check login (cookie se)
  const checkAuth = async () => {
    try {
      const res = await instance.get("/api/admin/auth/check-token", {
        withCredentials: true,
      });

      if (res.data.success) {
        setAuth(true);
        setUser(res.data.admin);
      } else {
        setAuth(false);
        setUser(null);
      }
    } catch (err) {
      setAuth(false);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  // first load pe check
  useEffect(() => {
    checkAuth();
  }, []);

  // ✅ logout
  const logout = async () => {
    try {
      await instance.post("/api/admin/auth/logout", {}, { withCredentials: true });
    } catch (err) {
      console.log("Logout error");
    }

    setAuth(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ auth, user, loading, checkAuth, logout,setAuth }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
