import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = () => {
  const { isLoggedIn } = useAuth();

  // Se o usuário não estiver logado, redireciona para a página de login
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  // Se estiver logado, renderiza o conteúdo da rota filha (aninhada)
  return <Outlet />;
};

export default ProtectedRoute;
