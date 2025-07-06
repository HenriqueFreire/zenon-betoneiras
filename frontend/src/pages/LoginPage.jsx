import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Importa useNavigate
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
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const response = await axios.post('http://localhost:3001/users/login', {
        email,
        password,
      });

      const { token, userId, role } = response.data;

      localStorage.setItem('token', token);
      localStorage.setItem('userId', userId);
      localStorage.setItem('userRole', role);

      setMessage('Login bem-sucedido!');

      if (role === 'client') {
        navigate('/dashboard');
      } else if (role === 'admin') {
        navigate('/admin-dashboard');
      } else {
        navigate('/'); // Redireciona para a home por enquanto
      }

    } catch (error) {
      setMessage(error.response?.data?.error || 'Erro ao fazer login.');
      console.error(error);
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