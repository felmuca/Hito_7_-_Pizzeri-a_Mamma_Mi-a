import { createContext, useState } from 'react';

export const UserContext = createContext();

const UserProvider = ({ children }) => {
  const [token, setToken] = useState(true);
  const [userEmail, setUserEmail] = useState('usuario@pizzeriamammamia.cl');

  const login = (email) => {
    setToken(true);
    setUserEmail(email);
  };

  const logout = () => {
    setToken(false);
    setUserEmail('');
  };

  return (
    <UserContext.Provider
      value={{
        token,
        userEmail,
        login,
        logout,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;