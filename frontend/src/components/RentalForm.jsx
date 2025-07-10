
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

export const RentalForm = ({ rental, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    endDate: '',
    status: '',
  });

  useEffect(() => {
    if (rental) {
      setFormData({
        endDate: rental.endDate ? new Date(rental.endDate).toISOString().split('T')[0] : '',
        status: rental.status || '',
      });
    }
  }, [rental]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <FormContainer onSubmit={handleSubmit}>
      <Title>Editar Aluguel</Title>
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
        Status:
        <StyledSelect
          name="status"
          value={formData.status}
          onChange={handleChange}
          required
        >
          <option value="pendente">Pendente</option>
          <option value="ativo">Ativo</option>
          <option value="concluído">Concluído</option>
          <option value="cancelado">Cancelado</option>
        </StyledSelect>
      </label>
      <ButtonGroup>
        <Button type="button" onClick={onCancel} secondary>Cancelar</Button>
        <Button type="submit" primary>Salvar Alterações</Button>
      </ButtonGroup>
    </FormContainer>
  );
};

