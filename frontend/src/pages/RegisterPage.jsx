
import React, { useState } from 'react';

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

const Message = styled.p`
  text-align: center;
  font-weight: 500;
  margin-top: 1rem;
  color: ${
    props => props.success ? 'var(--success-color, #28a745)' : 'var(--danger-color, #dc3545)'
  };
`;

export const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [repeatPassword, setRepeatPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setIsSuccess(false);

    if (password !== repeatPassword) {
      setMessage('As senhas não coincidem.');
      return;
    }

    try {
      await axios.post('http://localhost:3001/api/users/register', {
        name,
        email,
        password,
      });
      setMessage('Usuário registrado com sucesso! Você já pode fazer o login.');
      setIsSuccess(true);
      
    } catch (error) {
      setMessage(error.response?.data?.error || 'Erro ao registrar usuário.');
      console.error(error);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Title>Criar Conta</Title>
      <Input
        type="text"
        placeholder="Nome Completo"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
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
      <Input
        type="password"
        placeholder="Repita a Senha"
        value={repeatPassword}
        onChange={(e) => setRepeatPassword(e.target.value)}
        required
      />
      <Button type="submit" primary>Registrar</Button>
      {message && <Message success={isSuccess}>{message}</Message>}
    </Form>
  );
};


