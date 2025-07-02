// frontend/src/pages/RentalsPage.jsx

import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import rentalService from '../services/rentalService';
import userService from '../services/userService';
import mixerService from '../services/mixerService';
import Button from '../components/Button';
import Input from '../components/Input';

const PageContainer = styled.div`
  padding: 2em;
  text-align: center;
`;

const Title = styled.h1`
  color: #333;
`;

const RentalList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5em;
  margin-top: 2em;
`;

const RentalCard = styled.div`
  background-color: #f9f9f9;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 1.5em;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  text-align: left;

  h3 {
    color: #333;
    margin-top: 0;
  }

  p {
    color: #666;
    font-size: 0.9em;
  }

  .detail {
    font-weight: bold;
  }
`;

const FormContainer = styled.form`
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

const RentalsPage = () => {
  const [rentals, setRentals] = useState([]);
  const [users, setUsers] = useState([]);
  const [mixers, setMixers] = useState([]);
  const [newRental, setNewRental] = useState({ userId: '', mixerId: '', startDate: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchRentals();
    fetchUsersAndMixers();
  }, []);

  const fetchRentals = async () => {
    try {
      const data = await rentalService.getAllRentals();
      setRentals(data);
    } catch (error) {
      setMessage('Erro ao carregar aluguéis.');
      console.error('Erro ao carregar aluguéis:', error);
    }
  };

  const fetchUsersAndMixers = async () => {
    try {
      // Para simplificar, vamos buscar todos os usuários e betoneiras disponíveis
      // Em uma aplicação real, você teria endpoints de busca mais específicos
      const fetchedUsers = await userService.getAllUsers(); // Supondo que exista um getAllUsers
      const fetchedMixers = await mixerService.getAllMixers();
      setUsers(fetchedUsers);
      setMixers(fetchedMixers.filter(mixer => mixer.isAvailable)); // Apenas betoneiras disponíveis
    } catch (error) {
      console.error('Erro ao carregar usuários ou betoneiras:', error);
    }
  };

  const handleCreateRental = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await rentalService.createRental(newRental);
      setMessage('Aluguel criado com sucesso!');
      setNewRental({ userId: '', mixerId: '', startDate: '' });
      fetchRentals(); // Recarrega a lista de aluguéis
      fetchUsersAndMixers(); // Recarrega betoneiras para atualizar disponibilidade
    } catch (error) {
      setMessage(`Erro ao criar aluguel: ${error.response?.data?.error || error.message}`);
      console.error('Erro ao criar aluguel:', error);
    }
  };

  return (
    <PageContainer>
      <Title>Gerenciamento de Aluguéis</Title>

      <FormContainer onSubmit={handleCreateRental}>
        <h2>Registrar Novo Aluguel</h2>
        <select
          value={newRental.userId}
          onChange={(e) => setNewRental({ ...newRental, userId: e.target.value })}
          required
        >
          <option value="">Selecione um Usuário</option>
          {users.map(user => (
            <option key={user.id} value={user.id}>{user.name} ({user.email})</option>
          ))}
        </select>
        <select
          value={newRental.mixerId}
          onChange={(e) => setNewRental({ ...newRental, mixerId: e.target.value })}
          required
        >
          <option value="">Selecione uma Betoneira</option>
          {mixers.map(mixer => (
            <option key={mixer.id} value={mixer.id}>{mixer.model} ({mixer.serialNumber})</option>
          ))}
        </select>
        <Input
          type="date"
          value={newRental.startDate}
          onChange={(e) => setNewRental({ ...newRental, startDate: e.target.value })}
          required
        />
        <Button type="submit">Registrar Aluguel</Button>
      </FormContainer>

      {message && <p>{message}</p>}

      <RentalList>
        {rentals.map((rental) => (
          <RentalCard key={rental.id}>
            <h3>Aluguel ID: {rental.id.substring(0, 8)}...</h3>
            <p>Usuário: <span className="detail">{rental.user?.name || 'N/A'}</span></p>
            <p>Betoneira: <span className="detail">{rental.mixer?.model || 'N/A'} ({rental.mixer?.serialNumber || 'N/A'})</span></p>
            <p>Início: <span className="detail">{new Date(rental.startDate).toLocaleDateString()}</span></p>
            {rental.endDate && <p>Fim: <span className="detail">{new Date(rental.endDate).toLocaleDateString()}</span></p>}
            {rental.totalCost && <p>Custo Total: <span className="detail">R$ {rental.totalCost.toFixed(2)}</span></p>}
          </RentalCard>
        ))}
      </RentalList>
    </PageContainer>
  );
};

export default RentalsPage;