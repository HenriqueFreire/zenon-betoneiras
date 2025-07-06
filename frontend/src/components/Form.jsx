import React from 'react';
import styled from 'styled-components';

const FormContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 80vh;
  `;
  
  const StyledForm = styled.form`
  background: white;
  padding: 2em;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  gap: 1em;
  width: 90%; /* Ocupa 90% da largura disponível */
  width: 364px; /* Limita a largura máxima */
`;

const Form = ({ children, onSubmit }) => {
  return (
    <FormContainer>
      <StyledForm onSubmit={onSubmit}>
        {children}
      </StyledForm>
    </FormContainer>
  );
};

export default Form;