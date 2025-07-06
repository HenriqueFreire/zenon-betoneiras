import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import { Input } from './Input';
import { Button } from './Button';

const FormContainer = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1em;
  padding: 1em;
  background-color: #f9f9f9;
  border-radius: 8px;
`;

const Select = styled.select`
  padding: 0.8em;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1em;
`;

const ButtonContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 1em;
  margin-top: 1em;
`;

export const RentalForm = ({ rental, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    endDate: '',
    concreteMixerId: '',
    status: '',
  });
  const [availableMixers, setAvailableMixers] = useState([]);
  const [loadingMixers, setLoadingMixers] = useState(true);
  const [errorMixers, setErrorMixers] = useState(null);

  useEffect(() => {
    if (rental) {
      setFormData({
        endDate: rental.endDate ? new Date(rental.endDate).toISOString().split('T')[0] : '',
        concreteMixerId: rental.concreteMixerId || '',
        status: rental.status || '',
      });
    }
  }, [rental]);

  useEffect(() => {
    const fetchAvailableMixers = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:3001/mixers', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setAvailableMixers(response.data.filter(mixer => mixer.status === 'disponível' || mixer.serialCode === formData.concreteMixerId));
      } catch (err) {
        setErrorMixers('Erro ao carregar betoneiras disponíveis.');
      } finally {
        setLoadingMixers(false);
      }
    };
    fetchAvailableMixers();
  }, [formData.concreteMixerId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  if (loadingMixers) {
    return <FormContainer>Carregando betoneiras...</FormContainer>;
  }

  if (errorMixers) {
    return <FormContainer style={{ color: 'red' }}>{errorMixers}</FormContainer>;
  }

  return (
    <FormContainer onSubmit={handleSubmit}>
      <h2>{rental ? 'Editar Aluguel' : 'Adicionar Aluguel'}</h2>
      <label>
        Data Final:
        <Input
          type="date"
          name="endDate"
          value={formData.endDate}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Betoneira:
        <Select
          name="concreteMixerId"
          value={formData.concreteMixerId}
          onChange={handleChange}
          required
        >
          <option value="">Selecione uma betoneira</option>
          {availableMixers.map((mixer) => (
            <option key={mixer.serialCode} value={mixer.serialCode}>
              {mixer.model} ({mixer.serialCode}) - {mixer.status}
            </option>
          ))}
        </Select>
      </label>
      <label>
        Status:
        <Select
          name="status"
          value={formData.status}
          onChange={handleChange}
          required
        >
          <option value="">Selecione um status</option>
          <option value="pendente">Pendente</option>
          <option value="ativo">Ativo</option>
          <option value="concluído">Concluído</option>
          <option value="cancelado">Cancelado</option>
        </Select>
      </label>
      <ButtonContainer>
        <Button type="submit">Salvar</Button>
        <Button type="button" onClick={onCancel}>Cancelar</Button>
      </ButtonContainer>
    </FormContainer>
  );
};
