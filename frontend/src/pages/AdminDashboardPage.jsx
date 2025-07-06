import React from 'react';
import styled from 'styled-components';

const DashboardContainer = styled.div`
  text-align: center;
  padding: 2em;
`;

const AdminDashboardPage = () => {
  return (
    <DashboardContainer>
      <h1>Bem-vindo ao Painel de Administração!</h1>
      <p>Aqui você poderá gerenciar usuários, betoneiras e aluguéis.</p>
    </DashboardContainer>
  );
};

export default AdminDashboardPage;