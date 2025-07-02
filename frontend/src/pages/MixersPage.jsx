// frontend/src/pages/MixersPage.jsx

import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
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

const MixerList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5em;
  margin-top: 2em;
`;

const MixerCard = styled.div`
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

  .status {
    font-weight: bold;
    color: ${props => (props.isAvailable ? 'green' : 'red')};
  }

  button {
    margin-top: 1em;
    width: 100%;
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

const MixersPage = () => {
  const [mixers, setMixers] = useState([]);
  const [newMixer, setNewMixer] = useState({ model: '', serialNumber: '', capacity: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchMixers();
  }, []);

  const fetchMixers = async () => {
    try {
      const data = await mixerService.getAllMixers();
      setMixers(data);
    } catch (error) {
      setMessage('Erro ao carregar betoneiras.');
      console.error('Erro ao carregar betoneiras:', error);
    }
  };

  const handleCreateMixer = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await mixerService.createMixer({ ...newMixer, capacity: parseFloat(newMixer.capacity) });
      setMessage('Betoneira criada com sucesso!');
      setNewMixer({ model: '', serialNumber: '', capacity: '' });
      fetchMixers(); // Recarrega a lista
    } catch (error) {
      setMessage(`Erro ao criar betoneira: ${error.response?.data?.error || error.message}`);
      console.error('Erro ao criar betoneira:', error);
    }
  };

  const handleDeleteMixer = async (id) => {
    setMessage('');
    try {
      await mixerService.deleteMixer(id);
      setMessage('Betoneira deletada com sucesso!');
      fetchMixers(); // Recarrega a lista
    } catch (error) {
      setMessage(`Erro ao deletar betoneira: ${error.response?.data?.error || error.message}`);
      console.error('Erro ao deletar betoneira:', error);
    }
  };

  return (
    <PageContainer>
      <Title>Gerenciamento de Betoneiras</Title>

      <FormContainer onSubmit={handleCreateMixer}>
        <h2>Adicionar Nova Betoneira</h2>
        <Input
          type="text"
          placeholder="Modelo"
          value={newMixer.model}
          onChange={(e) => setNewMixer({ ...newMixer, model: e.target.value })}
          required
        />
        <Input
          type="text"
          placeholder="Número de Série"
          value={newMixer.serialNumber}
          onChange={(e) => setNewMixer({ ...newMixer, serialNumber: e.target.value })}
          required
        />
        <Input
          type="number"
          placeholder="Capacidade (litros)"
          value={newMixer.capacity}
          onChange={(e) => setNewMixer({ ...newMixer, capacity: e.target.value })}
          step="0.01"
          required
        />
        <Button type="submit">Adicionar Betoneira</Button>
      </FormContainer>

      {message && <p>{message}</p>}

      <MixerList>
        {mixers.map((mixer) => (
          <MixerCard key={mixer.id} isAvailable={mixer.isAvailable}>
            <h3>{mixer.model}</h3>
            <p>Número de Série: {mixer.serialNumber}</p>
            <p>Capacidade: {mixer.capacity} L</p>
            <p className="status">Status: {mixer.isAvailable ? 'Disponível' : 'Alugada'}</p>
            <Button onClick={() => handleDeleteMixer(mixer.id)}>Deletar</Button>
          </MixerCard>
        ))}
      </MixerList>
    </PageContainer>
  );
};

export default MixersPage;