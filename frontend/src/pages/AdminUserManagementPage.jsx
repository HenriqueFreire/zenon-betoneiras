
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import Button from '../components/Button';
import Input from '../components/Input';
import { FaTrash, FaKey } from 'react-icons/fa';

const PageContainer = styled.div`
  padding: 2em;
  text-align: center;
`;

const TableContainer = styled.div`
  margin-top: 2em;
  overflow-x: auto;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin: 0 auto;
  max-width: 1200px;

  th, td {
    border: 1px solid #ddd;
    padding: 8px;
    text-align: left;
  }

  th {
    background-color: #f2f2f2;
  }
`;

const ActionButton = styled(Button)`
  margin: 0 5px;
  padding: 5px 10px;
  font-size: 0.8em;
`;

const AdminUserManagementPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:3001/users', {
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
        await axios.put(`http://localhost:3001/users/${userId}`, 
          { password: newPassword },
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );
        alert('Senha resetada com sucesso!');
        fetchUsers(); // Opcional: recarregar para refletir alguma mudança de status
      } catch (err) {
        setError('Erro ao resetar a senha: ' + err.message);
        alert('Erro ao resetar a senha.');
      }
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Tem certeza que deseja deletar este usuário? Esta ação não pode ser desfeita.')) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`http://localhost:3001/users/${userId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchUsers(); // Recarrega a lista
      } catch (err) {
        setError('Erro ao deletar usuário: ' + err.message);
      }
    }
  };

  if (loading) return <PageContainer>Carregando usuários...</PageContainer>;
  if (error) return <PageContainer style={{ color: 'red' }}>{error}</PageContainer>;

  return (
    <PageContainer>
      <h1>Gerenciamento de Usuários</h1>
      <Input
        type="text"
        placeholder="Pesquisar por Nome ou Email"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ margin: '1em auto', width: '300px', display: 'block' }}
      />

      <TableContainer>
        <StyledTable>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nome</th>
              <th>Email</th>
              <th>Role</th>
              <th>Data de Criação</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {users.filter(user =>
              user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
              user.email.toLowerCase().includes(searchTerm.toLowerCase())
            ).map((user) => (
              <tr key={user.id}>
                <td>{'...' + user.id.slice(-8)}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                <td>
                  <ActionButton onClick={() => handleResetPassword(user.id)}><FaKey /> Resetar Senha</ActionButton>
                  <ActionButton onClick={() => handleDeleteUser(user.id)}><FaTrash /> Deletar</ActionButton>
                </td>
              </tr>
            ))}
          </tbody>
        </StyledTable>
      </TableContainer>
    </PageContainer>
  );
};

export default AdminUserManagementPage;
