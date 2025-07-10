import React from 'react';
import styled from 'styled-components';

export const Button = styled.button.withConfig({
  shouldForwardProp: (prop) => !['primary', 'secondary', 'danger'].includes(prop),
})`
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  color: var(--white);
  transition: all 0.2s ease-in-out;

  background-color: ${
    props => 
      props.primary ? 'var(--primary-blue)' : 
      props.secondary ? 'var(--primary-gray)' : 
      props.danger ? 'var(--danger-color, #dc3545)' : /* Adicionando fallback */
      'var(--primary-blue)'
  };

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
  }

  &:disabled {
    background-color: #ccc;
    color: #666;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;
