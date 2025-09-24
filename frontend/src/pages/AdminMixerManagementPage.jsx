
import React, { useState, useEffect } from 'react';

import styled from 'styled-components';
import axios from 'axios';
import { Modal } from '../components/Modal';
import { MixerForm } from '../components/MixerForm';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';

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

export const AdminMixerManagementPage = () => {
  const [mixers, setMixers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentMixer, setCurrentMixer] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchMixers = async () => {
    try {
      const response = await axios.get('http://localhost:3001/api/mixers');
      setMixers(response.data);
    } catch (err) {
      setError('Erro ao carregar betoneiras: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMixers();
  }, []);

  const handleAddMixer = () => {
    setCurrentMixer(null);
    setIsModalOpen(true);
  };

  const handleEditMixer = (mixer) => {
    setCurrentMixer(mixer);
    setIsModalOpen(true);
  };

  const handleDeleteMixer = async (serialCode) => {
    if (window.confirm('Tem certeza que deseja deletar esta betoneira?')) {
      try {
        await axios.delete(`http://localhost:3001/api/mixers/${serialCode}`);
        fetchMixers();
      } catch (err) {
        setError('Erro ao deletar betoneira: ' + err.message);
      }
    }
  };

  const handleSaveMixer = async (mixerData) => {
    try {
      if (currentMixer) {
        await axios.put(`http://localhost:3001/api/mixers/${currentMixer.serialCode}`, mixerData);
      } else {
        await axios.post('http://localhost:3001/api/mixers', mixerData);
      }
      setIsModalOpen(false);
      fetchMixers();
    } catch (err) {
      setError('Erro ao salvar betoneira: ' + err.message);
    }
  };

  if (loading) {
    return <PageContainer><h1>Carregando...</h1></PageContainer>;
  }

  if (error) {
    return <PageContainer><h1 style={{ color: 'red' }}>{error}</h1></PageContainer>;
  }

  const filteredMixers = mixers.filter(mixer =>
    mixer.serialCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mixer.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <PageContainer>
      <Header>
        <h1>Gerenciamento de Betoneiras</h1>
        <Button onClick={handleAddMixer} primary><FaPlus /> Adicionar</Button>
      </Header>
      <Input
        type="text"
        placeholder="Pesquisar por Serial Code ou Status"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ marginBottom: '2rem', maxWidth: '400px' }}
      />
      <TableContainer>
        <StyledTable>
          <thead>
            <tr>
              <th>Serial Code</th>
              <th>Capacidade</th>
              <th>Diária</th>
              <th>Status</th>
              <th>Criação</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {filteredMixers.map((mixer) => (
              <tr key={mixer.serialCode}>
                <td>{mixer.serialCode}</td>
                <td>{mixer.capacityLiters} L</td>
                <td>R$ {mixer.dailyRateBrl}</td>
                <td>{mixer.status}</td>
                <td>{new Date(mixer.createdAt).toLocaleDateString()}</td>
                <td>
                  <ActionButton onClick={() => handleEditMixer(mixer)} secondary><FaEdit /></ActionButton>
                  <ActionButton onClick={() => handleDeleteMixer(mixer.serialCode)} danger><FaTrash /></ActionButton>
                </td>
              </tr>
            ))}
          </tbody>
        </StyledTable>
      </TableContainer>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <MixerForm mixer={currentMixer} onSave={handleSaveMixer} onCancel={() => setIsModalOpen(false)} />
      </Modal>
    </PageContainer>
  );
};


