import React from 'react';
import styled from 'styled-components';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Link } from 'react-router-dom';

const DashboardContainer = styled.div`
  text-align: center;
  padding: 2em;
`;

const CardContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2em;
  margin-top: 2em;
  justify-content: center;
`;

const DashboardCard = styled.div`
  background: white;
  padding: 1.5em;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;

  h2 {
    color: #333;
    margin-top: 0;
    margin-bottom: 1em;
  }

  .details-button {
    background-color: #007bff;
    color: white;
    padding: 0.8em 1.5em;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 1em;
    text-decoration: none;
    margin-top: 1em;

    &:hover {
      background-color: #0056b3;
    }
  }
`;

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const AdminDashboardPage = () => {
  // Dados mockados para demonstração
  const usersData = [
    { name: 'Clientes', value: 120 },
    { name: 'Administradores', value: 5 },
  ];

  const mixersData = [
    { name: 'Disponíveis', value: 30 },
    { name: 'Alugadas', value: 15 },
    { name: 'Manutenção', value: 3 },
  ];

  const rentalsData = [
    { name: 'Pendentes', value: 8 },
    { name: 'Ativos', value: 10 },
    { name: 'Concluídos', value: 102 },
  ];

  return (
    <DashboardContainer>
      <h1>Painel de Administração</h1>
      <CardContainer>
        <DashboardCard>
          <h2>Usuários</h2>
          <ResponsiveContainer width="100%" height={150}>
            <PieChart>
              <Pie
                data={usersData}
                cx="50%"
                cy="50%"
                outerRadius={60}
                fill="#8884d8"
                dataKey="value"
                label
              >
                {usersData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <Link to="/admin/users" className="details-button">Detalhar Usuários</Link>
        </DashboardCard>

        <DashboardCard>
          <h2>Betoneiras</h2>
          <ResponsiveContainer width="100%" height={150}>
            <PieChart>
              <Pie
                data={mixersData}
                cx="50%"
                cy="50%"
                outerRadius={60}
                fill="#8884d8"
                dataKey="value"
                label
              >
                {mixersData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <Link to="/admin/mixers" className="details-button">Detalhar Betoneiras</Link>
        </DashboardCard>

        <DashboardCard>
          <h2>Aluguéis</h2>
          <ResponsiveContainer width="100%" height={150}>
            <PieChart>
              <Pie
                data={rentalsData}
                cx="50%"
                cy="50%"
                outerRadius={60}
                fill="#8884d8"
                dataKey="value"
                label
              >
                {rentalsData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <Link to="/admin/rentals" className="details-button">Detalhar Aluguéis</Link>
        </DashboardCard>
      </CardContainer>
    </DashboardContainer>
  );
};

export default AdminDashboardPage;