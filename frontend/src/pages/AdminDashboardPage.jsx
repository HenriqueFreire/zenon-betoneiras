import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styled from 'styled-components';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';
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
  const [usersData, setUsersData] = useState([]);
  const [mixersData, setMixersData] = useState([]);
  const [rentalsData, setRentalsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersResponse, mixersResponse, rentalsResponse] = await Promise.all([
          axios.get('http://localhost:3001/users'),
          axios.get('http://localhost:3001/mixers'),
          axios.get('http://localhost:3001/rentals'),
        ]);

        // Processar dados de usuários
        const totalUsers = usersResponse.data.length;
        const adminUsers = usersResponse.data.filter(user => user.role === 'admin').length;
        const clientUsers = totalUsers - adminUsers;
        setUsersData([
          { name: 'Clientes', value: clientUsers },
          { name: 'Administradores', value: adminUsers },
        ]);

        // Processar dados de betoneiras
        const availableMixers = mixersResponse.data.filter(mixer => mixer.status === 'available').length;
        const rentedMixers = mixersResponse.data.filter(mixer => mixer.status === 'rented').length;
        const maintenanceMixers = mixersResponse.data.filter(mixer => mixer.status === 'maintenance').length;
        setMixersData([
          { name: 'Disponíveis', value: availableMixers },
          { name: 'Alugadas', value: rentedMixers },
          { name: 'Manutenção', value: maintenanceMixers },
        ]);

        // Processar dados de aluguéis
        const pendingRentals = rentalsResponse.data.filter(rental => rental.status === 'pending').length;
        const activeRentals = rentalsResponse.data.filter(rental => rental.status === 'active').length;
        const completedRentals = rentalsResponse.data.filter(rental => rental.status === 'completed').length;
        setRentalsData([
          { name: 'Pendentes', value: pendingRentals },
          { name: 'Ativos', value: activeRentals },
          { name: 'Concluídos', value: completedRentals },
        ]);

      } catch (err) {
        setError('Erro ao carregar dados: ' + err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <DashboardContainer>Carregando dados...</DashboardContainer>;
  }

  if (error) {
    return <DashboardContainer style={{ color: 'red' }}>{error}</DashboardContainer>;
  }

  return (
    <DashboardContainer>
      <h1>Painel de Administração</h1>
      <CardContainer>
        <DashboardCard>
          <h2>Usuários</h2>
          <ResponsiveContainer width="100%" height={250}>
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
              <Legend layout="vertical" />
            </PieChart>
          </ResponsiveContainer>
          <Link to="/admin/users" className="details-button">Detalhar Usuários</Link>
        </DashboardCard>

        <DashboardCard>
          <h2>Betoneiras</h2>
          <ResponsiveContainer width="100%" height={250}>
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
              <Legend layout="vertical" />
            </PieChart>
          </ResponsiveContainer>
          <Link to="/admin/mixers" className="details-button">Detalhar Betoneiras</Link>
        </DashboardCard>

        <DashboardCard>
          <h2>Aluguéis</h2>
          <ResponsiveContainer width="100%" height={250}>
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
              <Legend layout="vertical" />
            </PieChart>
          </ResponsiveContainer>
          <Link to="/admin/rentals" className="details-button">Detalhar Aluguéis</Link>
        </DashboardCard>
      </CardContainer>
    </DashboardContainer>
  );
};

export default AdminDashboardPage;