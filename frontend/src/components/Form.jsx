
import React from 'react';
import styled from 'styled-components';

const FormContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 80vh;
  padding: 2rem;
`;

const StyledForm = styled.form`
  background: var(--white);
  padding: 2.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 100%;
  max-width: 400px;
`;

export const Form = ({ children, onSubmit }) => {
  return (
    <FormContainer>
      <StyledForm onSubmit={onSubmit}>
        {children}
      </StyledForm>
    </FormContainer>
  );
};

