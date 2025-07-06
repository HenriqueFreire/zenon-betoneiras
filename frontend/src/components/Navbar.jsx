import React from 'react';
import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NavContainer = styled.nav`
  background-color: #333;
  padding: 1em 2em;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: white;
  width: 100%;
  box-sizing: border-box;
`;

const ProjectTitle = styled(Link)`
  color: white;
  text-decoration: none;
  font-size: 1.5em;
  font-weight: bold;

  &:hover {
    text-decoration: underline;
  }
`;

const NavLink = styled(Link)`
  color: white;
  text-decoration: none;
  margin-left: 1em;

  &:hover {
    text-decoration: underline;
  }
`;

const LogoutButton = styled.button`
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  font-size: 1em;
  margin-left: 1em;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

const Navbar = () => {
  const { isLoggedIn, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <NavContainer>
      <ProjectTitle to="/">Concrete Mixer Rental</ProjectTitle>
      <div>
        {isLoggedIn ? (
          <>
            {user?.role === 'admin' ? (
              <>
                <NavLink to="/admin-dashboard">Home</NavLink>
                <NavLink to="/profile">Perfil</NavLink>
              </>
            ) : (
              <>
                <NavLink to="/dashboard">Home</NavLink>
                <NavLink to="/profile">Perfil</NavLink>
                <NavLink to="/history">Histórico</NavLink>
              </>
            )}
            <LogoutButton onClick={handleLogout}>Sair</LogoutButton>
          </>
        ) : (
          <NavLink to="/login">Login</NavLink>
        )}
      </div>
    </NavContainer>
  );
};

export default Navbar;