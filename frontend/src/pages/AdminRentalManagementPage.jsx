
import React, { useState, useEffect } from 'react';

import styled from 'styled-components';
import axios from 'axios';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Modal } from '../components/Modal';

import { FaEdit } from 'react-icons/fa';
import { RentalForm } from '../components/RentalForm';
import { useSocket } from '../context/SocketContext'; // Importar useSocket

const PageContainer = styled.div`
  padding: 2rem;
`;

const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;

  h1 {
    font-size: 2.5rem;
    color: var(--dark-gray);
  }
`;

const TableContainer = styled.div`
  background: var(--white);
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  overflow-x: auto;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  text-align: left;

  th, td {
    padding: 1rem;
    border-bottom: 1px solid #e9ecef;
    vertical-align: middle;
  }

  th {
    background-color: var(--light-gray);
    color: var(--primary-gray);
    font-weight: 600;
    text-transform: uppercase;
    font-size: 0.85rem;
  }

  tbody tr {
    transition: background-color 0.2s ease-in-out;
    &:hover {
      background-color: #f8f9fa;
    }
  }
`;

const ActionButton = styled(Button)`
  margin: 0 4px;
  padding: 8px 12px;
`;

export const AdminRentalManagementPage = () => {
  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentRental, setCurrentRental] = useState(null);

  const { socket } = useSocket(); // Usar o hook useSocket

  const fetchRentals = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:3001/api/rentals', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRentals(response.data);
    } catch (err) {
      setError('Erro ao carregar aluguéis: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRentals();

    if (socket) {
      socket.on('RENTAL_CREATED', (rental) => {
        alert(`Novo aluguel criado! ID: ${rental.id.slice(-8)}`);
        fetchRentals(); // Atualiza a lista de aluguéis
      });

      socket.on('RENTAL_UPDATED', (rental) => {
        alert(`Aluguel ${rental.id.slice(-8)} atualizado! Status: ${rental.status}`);
        fetchRentals(); // Atualiza a lista de aluguéis
      });
    }

    return () => {
      if (socket) {
        socket.off('RENTAL_CREATED');
        socket.off('RENTAL_UPDATED');
      }
    };
  }, [socket]); // Adicionar socket como dependência

  const handleEditRental = (rental) => {
    setCurrentRental(rental);
    setIsModalOpen(true);
  };

  const handleSaveRental = async (rentalData) => {
    try {
      const token = localStorage.getItem('token');
      if (currentRental) {
        await axios.put(`http://localhost:3001/api/rentals/${currentRental.id}`, rentalData, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }
      setIsModalOpen(false);
      // fetchRentals(); // Removido, pois o socket.on já fará isso
    } catch (err) {
      setError('Erro ao salvar aluguel: ' + err.message);
    }
  };

  if (loading) {
    return <PageContainer><h1>Carregando...</h1></PageContainer>;
  }

  if (error) {
    return <PageContainer><h1 style={{ color: 'red' }}>{error}</h1></PageContainer>;
  }

  const filteredRentals = rentals.filter(rental =>
    rental.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    rental.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    rental.concreteMixer.serialCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
    rental.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <PageContainer>
      <Header>
        <h1>Gerenciamento de Aluguéis</h1>
      </Header>
      <Input
        type="text"
        placeholder="Pesquisar por ID, Usuário, Betoneira ou Status"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ marginBottom: '2rem', maxWidth: '400px' }}
      />
      <TableContainer>
        <StyledTable>
          <thead>
            <tr>
              <th>ID</th>
              <th>Usuário</th>
              <th>Betoneira</th>
              <th>Período</th>
              <th>Preço Total</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {filteredRentals.map((rental) => (
              <tr key={rental.id}>
                <td>{rental.id.slice(-8)}</td>
                <td>{rental.user.name}</td>
                <td>{rental.concreteMixer.serialCode}</td>
                <td>{`${new Date(rental.startDate).toLocaleDateString()} - ${new Date(rental.endDate).toLocaleDateString()}`}</td>
                <td>R$ {rental.totalPriceBrl.toFixed(2)}</td>
                <td>{rental.status}</td>
                <td>
                  <ActionButton onClick={() => handleEditRental(rental)} secondary><FaEdit /></ActionButton>
                </td>
              </tr>
            ))}
          </tbody>
        </StyledTable>
      </TableContainer>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <RentalForm rental={currentRental} onSave={handleSaveRental} onCancel={() => setIsModalOpen(false)} />
      </Modal>
    </PageContainer>
  );
};
