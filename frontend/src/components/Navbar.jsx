
import React from 'react';
import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NavContainer = styled.header`
  background-color: var(--white);
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  width: 100%;
  box-sizing: border-box;
  position: sticky;
  top: 0;
  z-index: 1000;
`;

const ProjectTitle = styled(Link)`
  color: var(--dark-gray);
  text-decoration: none;
  font-size: 1.5rem;
  font-weight: 700;
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
`;

const NavLink = styled(Link)`
  color: var(--primary-gray);
  text-decoration: none;
  margin: 0 1rem;
  font-weight: 500;
  transition: color 0.2s ease-in-out;

  &:hover {
    color: var(--primary-blue);
    text-decoration: none;
  }
`;

const UserActions = styled.div`
  display: flex;
  align-items: center;
`;

const LogoutButton = styled.button`
  background: none;
  border: none;
  color: var(--primary-gray);
  cursor: pointer;
  font-size: 1rem;
  font-weight: 500;
  margin-left: 1rem;

  &:hover {
    color: var(--primary-blue);
    text-decoration: none;
    transform: none; /* Override global button hover */
    box-shadow: none; /* Override global button hover */
  }
`;

export const Navbar = () => {
  const { isLoggedIn, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const renderNavLinks = () => {
    if (!isLoggedIn) return null;

    if (user?.role === 'admin') {
      return (
        <>
          <NavLink to="/admin-dashboard">Dashboard</NavLink>
          <NavLink to="/admin/mixers">Betoneiras</NavLink>
          <NavLink to="/admin/rentals">Aluguéis</NavLink>
          <NavLink to="/admin/users">Usuários</NavLink>
          
        </>
      );
    }

    return (
      <>
        <NavLink to="/dashboard">Home</NavLink>
        <NavLink to="/mixers">Alugar</NavLink>
        <NavLink to="/history">Meu Histórico</NavLink>
        <NavLink to="/support">Ajuda</NavLink>
      </>
    );
  };

  return (
    <NavContainer>
      <ProjectTitle to="/">Zenon</ProjectTitle>
      <NavLinks>{renderNavLinks()}</NavLinks>
      <UserActions>
        {isLoggedIn ? (
          <>
            <NavLink to="/profile">Perfil</NavLink>
            <LogoutButton onClick={handleLogout}>Sair</LogoutButton>
          </>
        ) : (
          <NavLink to="/login">Login</NavLink>
        )}
      </UserActions>
    </NavContainer>
  );
};

