import React from 'react';
import styled from 'styled-components';

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background-color: #fff;
  padding: 2em;
  border-radius: 8px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
`;

const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  // Impede que o clique dentro do conteúdo feche o modal
  const handleContentClick = (e) => e.stopPropagation();

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={handleContentClick}>
        {children}
      </ModalContent>
    </ModalOverlay>
  );
};

export default Modal;
