// frontend/src/components/Navbar.jsx

import styled from 'styled-components';
import { Link } from 'react-router-dom';

const Nav = styled.nav`
  background-color: #333;
  padding: 1em;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: white;
`;

const NavLink = styled(Link)`
  color: white;
  text-decoration: none;
  margin: 0 1em;

  &:hover {
    text-decoration: underline;
  }
`;

const Brand = styled(Link)`
  color: white;
  text-decoration: none;
  font-size: 1.5em;
  font-weight: bold;
`;

const Navbar = () => {
  return (
    <Nav>
      <Brand to="/">Concrete Mixer Rental</Brand>
      <div>
        <NavLink to="/mixers">Betoneiras</NavLink>
        <NavLink to="/rentals">Aluguéis</NavLink>
        <NavLink to="/login">Login</NavLink>
        <NavLink to="/register">Registrar</NavLink>
      </div>
    </Nav>
  );
};

export default Navbar;