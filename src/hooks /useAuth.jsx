import { useState } from "react";

/**
 * useAuth - Custom hook to handle user authentication state
 */
export const useAuth = () => {
  const [user, setUser] = useState(null);

  const login = (credentials) => {
    // Add login logic here (API call)
    // Example: setUser({id:1, name:"Moazzam"});
    console.log("Login credentials:", credentials);
  };

  const logout = () => {
    setUser(null);
  };

  return { user, login, logout };
};
