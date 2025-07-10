
import React, { useState, useEffect } from 'react';

import styled from 'styled-components';
import axios from 'axios';

const HistoryContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2em;
`;

const RentalCard = styled.div`
  background: white;
  padding: 1.5em;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  margin-bottom: 1em;
  width: 90%;
  max-width: 600px;

  h3 {
    margin-top: 0;
    color: #333;
  }

  p {
    margin: 0.5em 0;
    color: #555;
  }

  span {
    font-weight: bold;
  }
`;

export const HistoryPage = () => {
  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRentals = async () => {
      const storedUserData = localStorage.getItem('userData');
      let userId = null;
      if (storedUserData) {
        userId = JSON.parse(storedUserData).id;
      }
      const token = localStorage.getItem('token');

      if (!userId || !token) {
        setError('Usuário não autenticado.');
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get(`http://localhost:3001/rentals/user/${userId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        // Ordena os aluguéis do mais recente para o mais antigo
        const sortedRentals = response.data.sort((a, b) => new Date(b.startDate) - new Date(a.startDate));
        setRentals(sortedRentals);
      } catch (err) {
        setError('Erro ao carregar histórico de aluguéis.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchRentals();
  }, []);

  if (loading) return <p>Carregando histórico...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <HistoryContainer>
      <h1>Meu Histórico de Aluguéis</h1>
      {rentals.length === 0 ? (
        <p>Você não possui aluguéis registrados.</p>
      ) : (
        rentals.map((rental) => (
          <RentalCard key={rental.id}>
            <h3>Aluguel ID: {rental.id}</h3>
            <p><span>Betoneira:</span> {rental.concreteMixer?.model}</p>
            <p><span>Endereço de Entrega:</span> {rental.deliveryAddress.street}, {rental.deliveryAddress.number} {rental.deliveryAddress.complement && `(${rental.deliveryAddress.complement})`} - {rental.deliveryAddress.neighborhood}, {rental.deliveryAddress.city} - {rental.deliveryAddress.state}, {rental.deliveryAddress.zipCode}</p>
            <p><span>Período:</span> {new Date(rental.startDate).toLocaleDateString()} - {new Date(rental.endDate).toLocaleDateString()}</p>
            <p><span>Preço Total:</span> R$ {rental.totalPriceBrl.toFixed(2)}</p>
            <p><span>Status:</span> {rental.status}</p>
          </RentalCard>
        ))
      )}
    </HistoryContainer>
  );
};