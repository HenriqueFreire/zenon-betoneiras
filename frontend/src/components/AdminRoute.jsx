import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminRoute = () => {
  const { isLoggedIn, user } = useAuth();

  // Se não estiver logado ou se a função não for 'admin', redireciona para a home
  if (!isLoggedIn || user?.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  // Se for um admin logado, renderiza o conteúdo da rota filha
  return <Outlet />;
};

export default AdminRoute;
