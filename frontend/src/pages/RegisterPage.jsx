// frontend/src/pages/RegisterPage.jsx

import React, { useState } from 'react';
import styled from 'styled-components';
import Input from '../components/Input';
import Button from '../components/Button';
import userService from '../services/userService';

const FormContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1em;
  max-width: 400px;
  margin: 2em auto;
  padding: 2em;
  border: 1px solid #ccc;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

const Title = styled.h2`
  text-align: center;
  color: #333;
`;

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const newUser = await userService.createUser({ name, email, password });
      setMessage(`Usuário ${newUser.name} registrado com sucesso!`);
      setName('');
      setEmail('');
      setPassword('');
    } catch (error) {
      setMessage(`Erro ao registrar: ${error.response?.data?.error || error.message}`);
    }
  };

  return (
    <FormContainer>
      <Title>Registrar</Title>
      <form onSubmit={handleSubmit}>
        <Input
          type="text"
          placeholder="Nome"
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
        <Button type="submit">Registrar</Button>
      </form>
      {message && <p>{message}</p>}
    </FormContainer>
  );
};

export default RegisterPage;