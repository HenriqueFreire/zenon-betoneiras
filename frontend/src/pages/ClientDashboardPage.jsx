import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const DashboardContainer = styled.div`
  text-align: center;
  padding: 2em;
`;

const ClientDashboardPage = () => {
  return (
    <div>
      <h1>Dashboard do Cliente</h1>
      <p>Esta é a página principal do cliente.</p>
    </div>
  );
};

export default ClientDashboardPage;
