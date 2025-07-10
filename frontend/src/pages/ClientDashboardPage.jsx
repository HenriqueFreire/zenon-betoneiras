
import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const DashboardContainer = styled.div`
  padding: 2rem;
`;

const Header = styled.header`
  margin-bottom: 2rem;

  h1 {
    font-size: 2.5rem;
    color: var(--dark-gray);
  }

  p {
    font-size: 1.1rem;
    color: var(--primary-gray);
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
`;

const Card = styled.div`
  background: var(--white);
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  h2 {
    font-size: 1.5rem;
    margin-bottom: 1rem;
  }

  p {
    color: var(--primary-gray);
    margin-bottom: 1.5rem;
  }
`;

const CTAButton = styled(Link)`
  background-color: var(--primary-blue);
  color: var(--white);
  padding: 0.8rem 1.5rem;
  border-radius: 8px;
  text-align: center;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s ease-in-out;

  &:hover {
    background-color: #0056b3;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
    text-decoration: none;
  }
`;

export const ClientDashboardPage = () => {
  const { user } = useAuth();

  return (
    <DashboardContainer>
      <Header>
        <h1>Olá, {user?.name || 'Cliente'}!</h1>
        <p>Bem-vindo ao seu painel. Aqui você pode gerenciar seus aluguéis.</p>
      </Header>
      <Grid>
        <Card>
          <div>
            <h2>Novo Aluguel</h2>
            <p>Precisa de uma betoneira? Veja nosso catálogo e alugue agora mesmo.</p>
          </div>
          <CTAButton to="/mixers">Ver Catálogo</CTAButton>
        </Card>
        <Card>
          <div>
            <h2>Meu Histórico</h2>
            <p>Consulte todos os seus aluguéis, desde os mais recentes até os mais antigos.</p>
          </div>
          <CTAButton to="/history">Ver Histórico</CTAButton>
        </Card>
        <Card>
          <div>
            <h2>Meus Dados</h2>
            <p>Mantenha suas informações de perfil e contato sempre atualizadas.</p>
          </div>
          <CTAButton to="/profile">Editar Perfil</CTAButton>
        </Card>
      </Grid>
    </DashboardContainer>
  );
};


