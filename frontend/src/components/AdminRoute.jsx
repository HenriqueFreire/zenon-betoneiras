import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminRoute = () => {
  const { isLoggedIn, user, loading } = useAuth();
  console.log('AdminRoute: loading=', loading, 'isLoggedIn=', isLoggedIn, 'user=', user);

  // Se ainda estiver carregando o estado de autenticação, não renderiza nada
  if (loading) {
    return null; // Ou um spinner de carregamento, se preferir
  }

  console.log('AdminRoute: Checking access - isLoggedIn:', isLoggedIn, 'user.role:', user?.role);
  // Se não estiver logado ou se a função não for 'admin', redireciona para a home
  if (!isLoggedIn || user?.role !== 'admin') {
    console.log('AdminRoute: Redirecting to / (not logged in or not admin)');
    return <Navigate to="/" replace />;
  }

  // Se for um admin logado, renderiza o conteúdo da rota filha
  console.log('AdminRoute: User is logged in and is admin. Rendering Outlet.');
  return <Outlet />;
};

export default AdminRoute;
