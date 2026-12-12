import React, { createContext, useContext, useState } from 'react';

// Stub liviano de autenticación para el primer boceto.
// En la fase Neon se conectará directamente a /api/auth igual que en Lo de Clau.

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const signIn = async () => ({
    data: null,
    error: {
      message:
        'Modo boceto activo: el acceso al Panel Admin y POS se habilita al conectar la base de datos Neon.',
    },
  });

  const signOut = async () => {
    setUser(null);
    return { error: null };
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile: user,
        isAdmin: user?.rol === 'admin',
        loading: false,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
