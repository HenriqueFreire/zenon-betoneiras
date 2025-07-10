
import React, { useState, useEffect } from 'react';

import styled from 'styled-components';
import { Input } from './Input';
import { Button } from './Button';

const FormContainer = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background-color: var(--white);
  padding: 2rem;
  border-radius: 12px;
  width: 100%;
  max-width: 500px;
`;

const Title = styled.h2`
  margin: 0;
  text-align: center;
  margin-bottom: 1.5rem;
  color: var(--dark-gray);
`;

const StyledSelect = styled.select`
  padding: 12px;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 1rem;
  width: 100%;
  box-sizing: border-box;
  background-color: var(--white);
  color: var(--text-color);
  transition: border-color 0.2s ease-in-out, box-shadow 0.2s ease-in-out;

  &:focus {
    border-color: var(--primary-blue);
    outline: none;
    box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.25);
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 1.5rem;
`;

export const MixerForm = ({ mixer, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    serialCode: '',
    model: '',
    capacityLiters: '',
    dailyRateBrl: '',
    status: 'disponível', // Corrigido para o valor em português
    imageUrl: '',
    description: '',
    power: '',
    voltage: '',
  });

  const isEditing = !!mixer?.serialCode;

  useEffect(() => {
    if (mixer) {
      setFormData(mixer);
    }
  }, [mixer]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const dataToSubmit = {
      ...formData,
      capacityLiters: parseInt(formData.capacityLiters, 10),
      dailyRateBrl: parseFloat(formData.dailyRateBrl),
      power: formData.power ? parseFloat(formData.power) : null,
    };
    onSave(dataToSubmit);
  };

  return (
    <FormContainer onSubmit={handleSubmit}>
      <Title>{isEditing ? 'Editar Betoneira' : 'Adicionar Nova Betoneira'}</Title>
      <Input name="serialCode" placeholder="Nº de Série" value={formData.serialCode} onChange={handleChange} required disabled={isEditing} />
      <Input name="model" placeholder="Modelo" value={formData.model} onChange={handleChange} required />
      <Input name="capacityLiters" type="number" placeholder="Capacidade (Litros)" value={formData.capacityLiters} onChange={handleChange} required />
      <Input name="dailyRateBrl" type="number" step="0.01" placeholder="Diária (R$)" value={formData.dailyRateBrl} onChange={handleChange} required />
      <StyledSelect name="status" value={formData.status} onChange={handleChange}>
        <option value="disponível">Disponível</option>
        <option value="alugada">Alugada</option>
        <option value="em manutenção">Em Manutenção</option>
      </StyledSelect>
      <Input name="imageUrl" placeholder="URL da Imagem" value={formData.imageUrl} onChange={handleChange} />
      <Input name="description" placeholder="Descrição" value={formData.description} onChange={handleChange} />
      <Input name="power" type="number" step="0.1" placeholder="Potência (HP)" value={formData.power} onChange={handleChange} />
      <Input name="voltage" placeholder="Voltagem" value={formData.voltage} onChange={handleChange} />
      <ButtonGroup>
        <Button type="button" onClick={onCancel} secondary>Cancelar</Button>
        <Button type="submit" primary>{isEditing ? 'Salvar Alterações' : 'Adicionar'}</Button>
      </ButtonGroup>
    </FormContainer>
  );
};


