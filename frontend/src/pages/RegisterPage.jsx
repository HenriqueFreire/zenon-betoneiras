import React, { useState } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import Form from '../components/Form'; // Importa o componente Form
import Input from '../components/Input';
import Button from '../components/Button';

const StyledMessage = styled.p`
  text-align: center;
  color: red;
  font-weight: bold;
`;

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [repeatPassword, setRepeatPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    if (password !== repeatPassword) {
      setMessage('As senhas não coincidem.');
      return;
    }

    try {
      const response = await axios.post('http://localhost:3001/users/register', {
        name,
        email,
        password,
      });
      setMessage('Usuário registrado com sucesso!');
      console.log(response.data);
    } catch (error) {
      setMessage(error.response?.data?.error || 'Erro ao registrar usuário.');
      console.error(error);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <h2 style={{ textAlign: 'center' }}>Registrar</h2>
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
      <Input
        type="password"
        placeholder="Repita a Senha"
        value={repeatPassword}
        onChange={(e) => setRepeatPassword(e.target.value)}
        required
      />
      <Button type="submit">Registrar</Button>
      {message && <StyledMessage>{message}</StyledMessage>}
    </Form>
  );
};

export default RegisterPage;
