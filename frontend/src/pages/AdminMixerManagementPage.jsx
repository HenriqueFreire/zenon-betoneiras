import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import Modal from '../components/Modal';
import MixerForm from '../components/MixerForm';
import Button from '../components/Button';
import Input from '../components/Input';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';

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

const AdminMixerManagementPage = () => {
  const [mixers, setMixers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentMixer, setCurrentMixer] = useState(null); // Para edição
  const [searchTerm, setSearchTerm] = useState(''); // Para pesquisa

  const fetchMixers = async () => {
    try {
      const response = await axios.get('http://localhost:3001/mixers');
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
    setCurrentMixer(null); // Limpa para adicionar novo
    setIsModalOpen(true);
  };

  const handleEditMixer = (mixer) => {
    setCurrentMixer(mixer);
    setIsModalOpen(true);
  };

  const handleDeleteMixer = async (serialCode) => {
    if (window.confirm('Tem certeza que deseja deletar esta betoneira?')) {
      try {
        await axios.delete(`http://localhost:3001/mixers/${serialCode}`);
        fetchMixers(); // Recarrega a lista
      } catch (err) {
        setError('Erro ao deletar betoneira: ' + err.message);
      }
    }
  };

  const handleSaveMixer = async (mixerData) => {
    try {
      if (currentMixer) {
        // Edição
        await axios.put(`http://localhost:3001/mixers/${currentMixer.serialCode}`, mixerData);
      } else {
        // Adição
        await axios.post('http://localhost:3001/mixers', mixerData);
      }
      setIsModalOpen(false);
      fetchMixers(); // Recarrega a lista
    } catch (err) {
      setError('Erro ao salvar betoneira: ' + err.message);
    }
  };

  if (loading) {
    return <PageContainer>Carregando betoneiras...</PageContainer>;
  }

  if (error) {
    return <PageContainer style={{ color: 'red' }}>{error}</PageContainer>;
  }

  return (
    <PageContainer>
      <h1>Gerenciamento de Betoneiras</h1>
      <Button onClick={handleAddMixer}><FaPlus /> Adicionar Nova Betoneira</Button>
      <Input
        type="text"
        placeholder="Pesquisar por Serial Code ou Status"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ marginBottom: '1em', width: '300px' }}
      />

      <TableContainer>
        <StyledTable>
          <thead>
            <tr>
              <th>Serial Code</th>
              <th>Capacidade (L)</th>
              <th>Diária (R$)</th>
              <th>Status</th>
              <th>Data de Criação</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {mixers.filter(mixer =>
              mixer.serialCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
              mixer.status.toLowerCase().includes(searchTerm.toLowerCase())
            ).map((mixer) => (
              <tr key={mixer.serialCode}>
                <td>{mixer.serialCode}</td>
                <td>{mixer.capacityLiters}</td>
                <td>{mixer.dailyRateBrl}</td>
                <td>{mixer.status}</td>
                <td>{new Date(mixer.createdAt).toLocaleDateString()}</td>
                <td>
                  <ActionButton onClick={() => handleEditMixer(mixer)}><FaEdit /> Editar</ActionButton>
                  <ActionButton onClick={() => handleDeleteMixer(mixer.serialCode)}><FaTrash /> Deletar</ActionButton>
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

export default AdminMixerManagementPage;
