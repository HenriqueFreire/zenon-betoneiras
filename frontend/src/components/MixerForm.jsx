import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import Input from './Input';
import Button from './Button';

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

const MixerForm = ({ onSubmit, onCancel, initialData = {} }) => {
  const [mixer, setMixer] = useState({
    serialCode: '',
    model: '',
    capacityLiters: '',
    dailyRateBrl: '',
    status: 'available',
    imageUrl: '',
    description: '',
    power: '',
    voltage: '',
    ...initialData,
  });

  const isEditing = !!initialData.serialCode;

  useEffect(() => {
    if (isEditing) {
      setMixer(initialData);
    }
  }, [initialData, isEditing]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMixer(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const dataToSubmit = {
        ...mixer,
        capacityLiters: parseInt(mixer.capacityLiters, 10),
        dailyRateBrl: parseFloat(mixer.dailyRateBrl),
        power: mixer.power ? parseFloat(mixer.power) : null,
    };
    onSubmit(dataToSubmit);
  };

  return (
    <FormContainer onSubmit={handleSubmit}>
      <Title>{isEditing ? 'Editar Betoneira' : 'Adicionar Nova Betoneira'}</Title>
      <Input name="serialCode" placeholder="Nº de Série" value={mixer.serialCode} onChange={handleChange} required disabled={isEditing} />
      <Input name="model" placeholder="Modelo" value={mixer.model} onChange={handleChange} required />
      <Input name="capacityLiters" type="number" placeholder="Capacidade (Litros)" value={mixer.capacityLiters} onChange={handleChange} required />
      <Input name="dailyRateBrl" type="number" step="0.01" placeholder="Diária (R$)" value={mixer.dailyRateBrl} onChange={handleChange} required />
      <Select name="status" value={mixer.status} onChange={handleChange}>
        <option value="available">Disponível</option>
        <option value="rented">Alugada</option>
        <option value="maintenance">Em Manutenção</option>
      </Select>
      <Input name="imageUrl" placeholder="URL da Imagem" value={mixer.imageUrl} onChange={handleChange} />
      <Input name="description" placeholder="Descrição" value={mixer.description} onChange={handleChange} />
      <Input name="power" type="number" step="0.1" placeholder="Potência (HP)" value={mixer.power} onChange={handleChange} />
      <Input name="voltage" placeholder="Voltagem" value={mixer.voltage} onChange={handleChange} />
      <ButtonGroup>
        <Button type="button" onClick={onCancel} secondary>Cancelar</Button>
        <Button type="submit">{isEditing ? 'Salvar Alterações' : 'Adicionar'}</Button>
      </ButtonGroup>
    </FormContainer>
  );
};

export default MixerForm;
