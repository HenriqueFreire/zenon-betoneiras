

import React, { useState, useEffect } from 'react';

import styled from 'styled-components';
import axios from 'axios';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { FaTrash, FaKey } from 'react-icons/fa';

const PageContainer = styled.div`
  padding: 2rem;
`;

const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;

  h1 {
    font-size: 2.5rem;
    color: var(--dark-gray);
  }
`;

const TableContainer = styled.div`
  background: var(--white);
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  overflow-x: auto;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  text-align: left;

  th, td {
    padding: 1rem;
    border-bottom: 1px solid #e9ecef;
    vertical-align: middle;
  }

  th {
    background-color: var(--light-gray);
    color: var(--primary-gray);
    font-weight: 600;
    text-transform: uppercase;
    font-size: 0.85rem;
  }

  tbody tr {
    transition: background-color 0.2s ease-in-out;
    &:hover {
      background-color: #f8f9fa;
    }
  }
`;

const ActionButton = styled(Button)`
  margin: 0 4px;
  padding: 8px 12px;
`;

export const AdminUserManagementPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:3001/api/users', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(response.data);
    } catch (err) {
      setError('Erro ao carregar usuários: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleResetPassword = async (userId) => {
    const newPassword = prompt("Digite a nova senha para o usuário:");
    if (newPassword) {
      try {
        const token = localStorage.getItem('token');
        await axios.put(`http://localhost:3001/api/users/${userId}/password`, 
          { password: newPassword },
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );
        alert('Senha resetada com sucesso!');
      } catch (err) {
        alert('Erro ao resetar a senha.');
      }
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Tem certeza que deseja deletar este usuário? Esta ação não pode ser desfeita.')) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`http://localhost:3001/api/users/${userId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchUsers();
      } catch (err) {
        setError('Erro ao deletar usuário: ' + err.message);
      }
    }
  };

  if (loading) return <PageContainer><h1>Carregando...</h1></PageContainer>;
  if (error) return <PageContainer><h1 style={{ color: 'red' }}>{error}</h1></PageContainer>;

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <PageContainer>
      <Header>
        <h1>Gerenciamento de Usuários</h1>
      </Header>
      <Input
        type="text"
        placeholder="Pesquisar por Nome ou Email"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ marginBottom: '2rem', maxWidth: '400px' }}
      />
      <TableContainer>
        <StyledTable>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nome</th>
              <th>Email</th>
              <th>Role</th>
              <th>Criação</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>{user.id.slice(-8)}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                <td>
                  <ActionButton onClick={() => handleResetPassword(user.id)} secondary><FaKey /> Resetar Senha</ActionButton>
                  <ActionButton onClick={() => handleDeleteUser(user.id)} danger><FaTrash /> Deletar</ActionButton>
                </td>
              </tr>
            ))}
          </tbody>
        </StyledTable>
      </TableContainer>
    </PageContainer>
  );
};


