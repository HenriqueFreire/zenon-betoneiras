
import React, { useState, useEffect } from 'react';

import styled from 'styled-components';
import axios from 'axios';
import { FaEdit } from 'react-icons/fa';
import { Input } from '../components/Input'; // Importa o componente Input
import { Button } from '../components/Button'; // Importa o componente Button

const ProfileContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2em;
`;

const ProfileCard = styled.div`
  background: white;
  padding: 2em;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  width: 90%;
  max-width: 500px;
  position: relative;
`;

const EditIcon = styled.div`
  position: absolute;
  top: 1em;
  right: 1em;
  cursor: pointer;
  font-size: 1.5em;
  color: #007bff;

  &:hover {
    color: #0056b3;
  }
`;

const ProfileInfo = styled.div`
  margin-top: 1em;
  p {
    margin-bottom: 0.5em;
    font-size: 1.1em;
  }
  span {
    font-weight: bold;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1em;
  margin-top: 1.5em;
`;

export const ProfilePage = () => {
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      const storedUserData = localStorage.getItem('userData');
      let userId = null;
      if (storedUserData) {
        userId = JSON.parse(storedUserData).id;
      }
      const token = localStorage.getItem('token');

      if (!userId || !token) {
        setError('Usuário não autenticado.');
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get(`http://localhost:3001/api/users/${userId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setUserProfile(response.data);
        setName(response.data.name);
        setEmail(response.data.email);
      } catch (err) {
        setError('Erro ao carregar perfil.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleUpdateProfile = async () => {
    const userId = localStorage.getItem('userId');
    const token = localStorage.getItem('token');

    if (!userId || !token) {
      alert('Usuário não autenticado.');
      return;
    }

    const updateData = { name, email };
    let passwordUpdate = false;

    if (newPassword || currentPassword || confirmNewPassword) {
      passwordUpdate = true;
      if (!currentPassword || !newPassword || !confirmNewPassword) {
        alert('Por favor, preencha todos os campos de senha para atualizar.');
        return;
      }
      if (newPassword !== confirmNewPassword) {
        alert('A nova senha e a confirmação da nova senha não coincidem.');
        return;
      }
      updateData.currentPassword = currentPassword;
      updateData.newPassword = newPassword;
    }

    try {
      const response = await axios.put(`http://localhost:3001/api/users/${userId}`,
        updateData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setUserProfile(response.data);
      setIsEditing(false);
      alert('Perfil atualizado com sucesso!');

      // Clear password fields after successful update
      if (passwordUpdate) {
        setCurrentPassword('');
        setNewPassword('');
        setConfirmNewPassword('');
      }

    } catch (err) {
      console.error('Erro ao atualizar perfil:', err);
      alert(err.response?.data?.message || 'Erro ao atualizar perfil.');
    }
  };

  if (loading) return <p>Carregando perfil...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <ProfileContainer>
      <h1>Meu Perfil</h1>
      <ProfileCard>
        <EditIcon onClick={() => setIsEditing(!isEditing)}>
          <FaEdit />
        </EditIcon>
        {isEditing ? (
          <>
            <Input
              type="text"
              placeholder="Nome"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              type="password"
              placeholder="Senha Atual"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
            />
            <Input
              type="password"
              placeholder="Nova Senha"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <Input
              type="password"
              placeholder="Repetir Nova Senha"
              value={confirmNewPassword}
              onChange={(e) => setConfirmNewPassword(e.target.value)}
            />
            <ButtonGroup>
              <Button onClick={handleUpdateProfile}>Salvar</Button>
              <Button onClick={() => setIsEditing(false)} secondary>Cancelar</Button>
            </ButtonGroup>
          </>
        ) : (
          <ProfileInfo>
            <p><span>Nome:</span> {userProfile?.name}</p>
            <p><span>Email:</span> {userProfile?.email}</p>
          </ProfileInfo>
        )}
      </ProfileCard>
    </ProfileContainer>
  );
};

