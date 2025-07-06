import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Importa useNavigate
import { useAuth } from '../context/AuthContext';
import styled from 'styled-components';
import axios from 'axios'; // Importa axios
import Form from '../components/Form';
import Input from '../components/Input';
import Button from '../components/Button';

const StyledLink = styled(Link)`
  text-align: center;
  color: #007bff;
  text-decoration: none;
  margin-top: 1em;

  &:hover {
    text-decoration: underline;
  }
`;

const StyledMessage = styled.p`
  text-align: center;
  color: red;
  font-weight: bold;
`;

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const { login } = useAuth(); // Use the login function from AuthContext

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    console.log('Attempting login with:', { email, password });
    try {
      const response = await axios.post('http://localhost:3001/users/login', {
        email,
        password,
      });

      const { token, userId, role } = response.data;
      console.log('Login successful. Received data:', { token, userId, role });

      login(token, { id: userId, role }); // Use the login function from AuthContext

    } catch (error) {
      console.error('Login error caught in frontend:', error.response?.data || error.message);
      setMessage(error.response?.data?.error || 'Erro ao fazer login.');
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <h2 style={{ textAlign: 'center' }}>Login</h2>
      <Input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <Input
        type="password"
        placeholder="Senha"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <Button type="submit">Entrar</Button>
      <StyledLink to="/register">Não tem uma conta? Registre-se</StyledLink>
      {message && <StyledMessage>{message}</StyledMessage>}
    </Form>
  );
};

export default LoginPage;