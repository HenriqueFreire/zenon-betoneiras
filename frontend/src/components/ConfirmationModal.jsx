import React from 'react';
import styled from 'styled-components';
import Modal from './Modal';
import Button from './Button';

const ConfirmationContainer = styled.div`
  padding: 1em;
  text-align: center;
`;

const Message = styled.p`
  font-size: 1.1em;
  margin-bottom: 1.5em;
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: center;
  gap: 1em;
`;

const ConfirmationModal = ({ isOpen, onClose, onConfirm, message }) => {
  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ConfirmationContainer>
        <Message>{message}</Message>
        <ButtonGroup>
          <Button onClick={onClose} secondary>Cancelar</Button>
          <Button onClick={onConfirm} danger>Confirmar</Button>
        </ButtonGroup>
      </ConfirmationContainer>
    </Modal>
  );
};

export default ConfirmationModal;
