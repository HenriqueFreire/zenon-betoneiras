
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const AdminRoute = () => {
  const { isLoggedIn, user, loading } = useAuth();
  

  // Se ainda estiver carregando o estado de autenticação, não renderiza nada
  if (loading) {
    return null; // Ou um spinner de carregamento, se preferir
  }

  
  // Se não estiver logado ou se a função não for 'admin', redireciona para a home
  if (!isLoggedIn || (user?.role || '').toLowerCase() !== 'admin') {
    
    return <Navigate to="/" replace />;
  }

  // Se for um admin logado, renderiza o conteúdo da rota filha
  
  return <Outlet />;
};


