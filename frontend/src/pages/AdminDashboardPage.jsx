
import React, { useState, useEffect } from 'react';
import axios from 'axios';

import styled from 'styled-components';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button'; // Importando o componente Button
import { useSocket } from '../context/SocketContext'; // Importar useSocket

const DashboardContainer = styled.div`
  padding: 2rem;
`;

const Header = styled.header`
  margin-bottom: 2rem;

  h1 {
    font-size: 2.5rem;
    color: var(--dark-gray);
  }
`;

const CardContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
`;

const DashboardCard = styled.div`
  background: var(--white);
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  align-items: center;

  h2 {
    color: var(--dark-gray);
    margin-top: 0;
    margin-bottom: 1.5rem;
    font-size: 1.5rem;
  }
`;

const DetailsButton = styled(Button)`
  margin-top: 1.5rem;
`;

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

export const AdminDashboardPage = () => {
  const [usersData, setUsersData] = useState([]);
  const [mixersData, setMixersData] = useState([]);
  const [rentalsData, setRentalsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { socket } = useSocket(); // Usar o hook useSocket

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token');
      const [usersResponse, mixersResponse, rentalsResponse] = await Promise.all([
        axios.get('http://localhost:3001/api/users', { headers: { Authorization: `Bearer ${token}` } }),
        axios.get('http://localhost:3001/api/mixers', { headers: { Authorization: `Bearer ${token}` } }),
        axios.get('http://localhost:3001/api/rentals', { headers: { Authorization: `Bearer ${token}` } }),
      ]);

      setUsersData([
        { name: 'Clientes', value: usersResponse.data.filter(u => u.role.toLowerCase() === 'client').length },
        { name: 'Admins', value: usersResponse.data.filter(u => u.role.toLowerCase() === 'admin').length },
      ]);

      setMixersData([
        { name: 'Disponíveis', value: mixersResponse.data.filter(m => m.status === 'disponível').length },
        { name: 'Alugadas', value: mixersResponse.data.filter(m => m.status === 'alugada').length },
        { name: 'Manutenção', value: mixersResponse.data.filter(m => m.status === 'em manutenção').length },
      ]);

      setRentalsData([
        { name: 'Pendentes', value: rentalsResponse.data.filter(r => r.status === 'pendente').length },
        { name: 'Ativos', value: rentalsResponse.data.filter(r => r.status === 'ativo').length },
        { name: 'Concluídos', value: rentalsResponse.data.filter(r => r.status === 'concluído').length },
      ]);

    } catch (err) {
      setError('Erro ao carregar dados: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();

    if (socket) {
      socket.on('RENTAL_CREATED', (rental) => {
        alert(`Novo aluguel criado! ID: ${rental.id.slice(-8)}`);
        fetchData(); // Atualiza os dados do dashboard
      });

      socket.on('RENTAL_UPDATED', (rental) => {
        alert(`Aluguel ${rental.id.slice(-8)} atualizado! Status: ${rental.status}`);
        fetchData(); // Atualiza os dados do dashboard
      });
    }

    return () => {
      if (socket) {
        socket.off('RENTAL_CREATED');
        socket.off('RENTAL_UPDATED');
      }
    };
  }, [socket]); // Adicionar socket como dependência

  if (loading) {
    return <DashboardContainer><h1>Carregando...</h1></DashboardContainer>;
  }

  if (error) {
    return <DashboardContainer><h1 style={{ color: 'red' }}>{error}</h1></DashboardContainer>;
  }

  return (
    <DashboardContainer>
      <Header>
        <h1>Painel de Administração</h1>
      </Header>
      <CardContainer>
        <DashboardCard>
          <h2>Betoneiras</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={mixersData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} fill="#8884d8" label>
                {mixersData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
          <DetailsButton as={Link} to="/admin/mixers" primary>Gerenciar Betoneiras</DetailsButton>
        </DashboardCard>

        <DashboardCard>
          <h2>Aluguéis</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={rentalsData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} fill="#8884d8" label>
                {rentalsData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
          <DetailsButton as={Link} to="/admin/rentals" primary>Gerenciar Aluguéis</DetailsButton>
        </DashboardCard>

        <DashboardCard>
          <h2>Usuários</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={usersData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} fill="#8884d8" label>
                {usersData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
          <DetailsButton as={Link} to="/admin/users" primary>Gerenciar Usuários</DetailsButton>
        </DashboardCard>
      </CardContainer>
    </DashboardContainer>
  );
};

