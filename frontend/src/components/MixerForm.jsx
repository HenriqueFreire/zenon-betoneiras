import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Input } from './Input';
import { Button } from './Button';

const FormContainer = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1em;
  background-color: #fff;
  padding: 2em;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  width: 100%;
  max-width: 500px;
`;

const Title = styled.h2`
  margin: 0;
  text-align: center;
  margin-bottom: 1em;
`;

const Select = styled.select`
    width: 100%;
    padding: 0.75em;
    border: 1px solid #ccc;
    border-radius: 4px;
    font-size: 1em;
    box-sizing: border-box;
`;

const ButtonGroup = styled.div`
    display: flex;
    justify-content: flex-end;
    gap: 1em;
    margin-top: 1em;
`;

export const MixerForm = ({ mixer, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    serialCode: '',
    model: '',
    capacityLiters: '',
    dailyRateBrl: '',
    status: 'available',
    imageUrl: '',
    description: '',
    power: '',
    voltage: '',
    ...mixer,
  });

  const isEditing = !!mixer?.serialCode;

  useEffect(() => {
    if (isEditing) {
      setFormData(mixer);
    }
  }, [mixer, isEditing]);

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
    onSubmit(dataToSubmit);
  };

  return (
    <FormContainer onSubmit={handleSubmit}>
      <Title>{isEditing ? 'Editar Betoneira' : 'Adicionar Nova Betoneira'}</Title>
      <Input name="serialCode" placeholder="Nº de Série" value={formData.serialCode} onChange={handleChange} required disabled={isEditing} />
      <Input name="model" placeholder="Modelo" value={formData.model} onChange={handleChange} required />
      <Input name="capacityLiters" type="number" placeholder="Capacidade (Litros)" value={formData.capacityLiters} onChange={handleChange} required />
      <Input name="dailyRateBrl" type="number" step="0.01" placeholder="Diária (R$)" value={formData.dailyRateBrl} onChange={handleChange} required />
      <Select name="status" value={formData.status} onChange={handleChange}>
        <option value="available">Disponível</option>
        <option value="rented">Alugada</option>
        <option value="maintenance">Em Manutenção</option>
      </Select>
      <Input name="imageUrl" placeholder="URL da Imagem" value={formData.imageUrl} onChange={handleChange} />
      <Input name="description" placeholder="Descrição" value={formData.description} onChange={handleChange} />
      <Input name="power" type="number" step="0.1" placeholder="Potência (HP)" value={formData.power} onChange={handleChange} />
      <Input name="voltage" placeholder="Voltagem" value={formData.voltage} onChange={handleChange} />
      <ButtonGroup>
        <Button type="button" onClick={onCancel} secondary>Cancelar</Button>
        <Button type="submit">{isEditing ? 'Salvar Alterações' : 'Adicionar'}</Button>
      </ButtonGroup>
    </FormContainer>
  );
};


