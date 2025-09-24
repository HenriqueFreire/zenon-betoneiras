import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

import styled from 'styled-components';
import axios from 'axios';
import { Form } from '../components/Form';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

const Title = styled.h2`
  text-align: center;
  color: var(--dark-gray);
  margin-bottom: 1rem;
`;

const LinkContainer = styled.div`
  text-align: center;
  margin-top: 1rem;
`;

const StyledLink = styled(Link)`
  color: var(--primary-gray);
  text-decoration: none;
  font-size: 0.9rem;

  &:hover {
    color: var(--primary-blue);
    text-decoration: underline;
  }
`;

const ErrorMessage = styled.p`
  text-align: center;
  color: var(--danger-color, #dc3545);
  font-weight: 500;
  margin-top: 1rem;
`;

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      const response = await axios.post('http://localhost:3001/api/users/login', {
        email,
        password,
      });

      const { token, userId, role } = response.data;
      login(token, { id: userId, role });

    } catch (error) {
      console.error('Login error:', error.response?.data || error.message);
      setMessage(error.response?.data?.error || 'Erro ao fazer login.');
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Title>Login</Title>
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
      <Button type="submit" primary>Entrar</Button>
      <LinkContainer>
        <StyledLink to="/register">Não tem uma conta? Registre-se</StyledLink>
      </LinkContainer>
      <LinkContainer>
        <StyledLink to="/support">Esqueci minha senha</StyledLink>
      </LinkContainer>
      {message && <ErrorMessage>{message}</ErrorMessage>}
    </Form>
  );
};

