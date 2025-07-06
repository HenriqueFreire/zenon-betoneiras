import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Modal } from '../components/Modal';
import { ConfirmationModal } from '../components/ConfirmationModal';
import { FaEdit } from 'react-icons/fa';
import { RentalForm } from '../components/RentalForm';

const PageContainer = styled.div`
  padding: 2em;
  text-align: center;
`;

const TableContainer = styled.div`
  margin-top: 2em;
  overflow-x: auto;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin: 0 auto;
  max-width: 1200px;

  th, td {
    border: 1px solid #ddd;
    padding: 8px;
    text-align: left;
  }

  th {
    background-color: #f2f2f2;
  }
`;

const ActionButton = styled(Button)`
  margin: 0 5px;
  padding: 5px 10px;
  font-size: 0.8em;
`;

export const AdminRentalManagementPage = () => {
  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentRental, setCurrentRental] = useState(null);
  const [isConfirmationModalOpen, setIsConfirmationModalOpen] = useState(false);
  const [rentalToDeleteId, setRentalToDeleteId] = useState(null);

  const fetchRentals = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:3001/rentals', {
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
  }, []);

  const handleEditRental = (rental) => {
    setCurrentRental(rental);
    setIsModalOpen(true);
  };

  const handleDeleteRental = (rentalId) => {
    setRentalToDeleteId(rentalId);
    setIsConfirmationModalOpen(true);
  };

  const confirmDeleteRental = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:3001/rentals/${rentalToDeleteId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchRentals();
      setIsConfirmationModalOpen(false);
      setRentalToDeleteId(null);
    } catch (err) {
      setError('Erro ao deletar aluguel: ' + err.message);
    }
  };

  const handleSaveRental = async (rentalData) => {
    try {
      const token = localStorage.getItem('token');
      if (currentRental) {
        // Edição
        await axios.put(`http://localhost:3001/rentals/${currentRental.id}`, rentalData, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else {
        // Adição (se houver um formulário para adicionar aluguéis)
        // await axios.post('http://localhost:3001/rentals', rentalData, {
        //   headers: { Authorization: `Bearer ${token}` }
        // });
      }
      setIsModalOpen(false);
      fetchRentals();
    } catch (err) {
      setError('Erro ao salvar aluguel: ' + err.message);
    }
  };

  if (loading) {
    return <PageContainer>Carregando aluguéis...</PageContainer>;
  }

  if (error) {
    return <PageContainer style={{ color: 'red' }}>{error}</PageContainer>;
  }

  return (
    <PageContainer>
      <h1>Gerenciamento de Aluguéis</h1>
      <Input
        type="text"
        placeholder="Pesquisar por ID do Aluguel, Usuário ou Betoneira"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ marginBottom: '1em', width: '300px' }}
      />

      <TableContainer>
        <StyledTable>
          <thead>
            <tr>
              <th>ID do Aluguel</th>
              <th>Usuário</th>
              <th>Betoneira (Serial)</th>
              <th>Endereço de Entrega</th>
              <th>Data Início</th>
              <th>Data Fim</th>
              <th>Preço Total (R$)</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {rentals.filter(rental =>
              rental.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
              rental.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
              rental.concreteMixer.serialCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
              rental.status.toLowerCase().includes(searchTerm.toLowerCase())
            ).map((rental) => (
              <tr key={rental.id}>
                <td>{'...' + rental.id.slice(-8)}</td>
                <td>{rental.user.name}</td>
                <td>{rental.concreteMixer.serialCode}</td>
                <td>{rental.deliveryAddress}</td>
                <td>{new Date(rental.startDate).toLocaleDateString()}</td>
                <td>{new Date(rental.endDate).toLocaleDateString()}</td>
                <td>{rental.totalPriceBrl.toFixed(2)}</td>
                <td>{rental.status}</td>
                <td>
                  <ActionButton onClick={() => handleEditRental(rental)}><FaEdit /> Editar</ActionButton>
                </td>
              </tr>
            ))}
          </tbody>
        </StyledTable>
      </TableContainer>

      {/* Modal para edição de aluguel (ainda não implementado o formulário) */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <RentalForm rental={currentRental} onSave={handleSaveRental} onCancel={() => setIsModalOpen(false)} />
      </Modal>

      <ConfirmationModal
        isOpen={isConfirmationModalOpen}
        onClose={() => setIsConfirmationModalOpen(false)}
        onConfirm={confirmDeleteRental}
        message="Tem certeza que deseja deletar este aluguel? Esta ação não pode ser desfeita."
      />
    </PageContainer>
  );
};