
import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const SupportContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2em;
  text-align: center;
  min-height: 80vh; /* Para centralizar verticalmente */
`;

const SupportCard = styled.div`
  background: white;
  padding: 2em;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  width: 90%;
  max-width: 500px;
`;

const ContactOption = styled.div`
  margin-bottom: 1.5em;

  h3 {
    color: #333;
    margin-bottom: 0.5em;
  }

  a {
    display: inline-block;
    background-color: #007bff;
    color: white;
    padding: 0.8em 1.5em;
    border-radius: 4px;
    text-decoration: none;
    font-size: 1em;

    &:hover {
      background-color: #0056b3;
    }
  }
`;

export const SupportPage = () => {
  return (
    <SupportContainer>
      <SupportCard>
        <h2>Entre em Contato com o Suporte</h2>
        <p>Se você esqueceu sua senha ou precisa de ajuda, entre em contato conosco:</p>

        <ContactOption>
          <h3>Via WhatsApp</h3>
          <a href="https://wa.me/5511987654321?text=Olá! Preciso de ajuda com minha senha." target="_blank" rel="noopener noreferrer">
            Enviar Mensagem no WhatsApp (11) 98765-4321
          </a>
        </ContactOption>

        <ContactOption>
          <h3>Via Telefone</h3>
          <a href="tel:+551130001234">
            Ligar para Atendimento (11) 3000-1234
          </a>
        </ContactOption>

        <p style={{ marginTop: '2em' }}>
          <Link to="/login">Voltar para o Login</Link>
        </p>
      </SupportCard>
    </SupportContainer>
  );
};
