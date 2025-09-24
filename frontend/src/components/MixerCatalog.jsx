
import React, { useState, useEffect } from 'react';

import styled from 'styled-components';
import axios from 'axios';
import { Button } from './Button';
import { FaBucket, FaPlug } from 'react-icons/fa6';
import { PiEngineFill } from "react-icons/pi";
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext'; // Importar useSocket

const CatalogContainer = styled.div`
  padding: 2em;
  text-align: center;
`;

const FilterSortContainer = styled.div`
  margin-bottom: 1.5em;
  display: flex;
  justify-content: center;
  gap: 1em;
  flex-wrap: wrap;
`;

const Select = styled.select`
  padding: 0.5em;
  border: 1px solid #ddd;
  border-radius: 4px;
`;

const MixerGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2em;
  margin-top: 2em;
  justify-content: center;
`;

const MixerCard = styled.div`
  background: white;
  padding: 1.5em;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;

  img {
    max-width: 100%;
    height: 200px;
    object-fit: cover;
    border-radius: 4px;
    margin-bottom: 1em;
  }

  h3 {
    margin-top: 0;
    color: #333;
  }

  p {
    margin: 0.5em 0;
    color: #888;
  }

  span {
    font-weight: bold;
    color: #333;
  }
`;

const MixerAttributes = styled.div`
  margin-top: 1.5em;  
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 40px; 
`;

const DailyRateContainer = styled.div`
  margin-top: 1.5em;
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 40px; 
`;

// Componente para exibir o status com cores diferentes
const StatusBadge = styled.div`
  margin: 0.5em 0; /* Espaçamento vertical */
  padding: 0.4em 0.8em;
  border-radius: 12px;
  font-size: 0.9rem;
  font-weight: bold;
  color: #333;
  text-transform: capitalize;
  background-color: ${({ status }) => {
    switch (status) {
      case 'disponível':
        return '#78cc8c'; // Verde
      case 'alugada':
        return '#e6c76c'; // Amarelo
      case 'em manutenção':
        return '#db7a83'; // Vermelho
      default:
        return '#6c757d'; // Cinza
    }
  }};
`;

export const MixerCatalog = () => {
  const [mixers, setMixers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortOption, setSortOption] = useState('model');
  const [sortOrder, setSortOrder] = useState('asc');
  const [statusFilter, setStatusFilter] = useState('all'); // Estado para o filtro de status

  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const { lastUpdate } = useSocket(); // Usar o hook useSocket para obter o gatilho de atualização

  const fetchMixers = async () => {
    try {
      const response = await axios.get('http://localhost:3001/api/mixers');
      setMixers(response.data);
    } catch (err) {
      setError('Erro ao carregar o catálogo de betoneiras.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMixers();
  }, [lastUpdate]); // Adiciona lastUpdate como dependência para re-buscar os dados

  // Lógica de filtragem e ordenação
  const filteredAndSortedMixers = [...mixers]
    .filter(mixer => statusFilter === 'all' || mixer.status === statusFilter)
    .sort((a, b) => {
      // Prioridade de status: disponível > alugada > em manutenção
      const statusOrder = {
        'disponível': 1,
        'alugada': 2,
        'em manutenção': 3,
      };

      const statusA = statusOrder[a.status] || 99; // Default para outros status
      const statusB = statusOrder[b.status] || 99;

      if (statusA !== statusB) {
        return statusA - statusB;
      }

      // Se o status for o mesmo, aplica a ordenação secundária
      let valA = a[sortOption];
      let valB = b[sortOption];

      if (typeof valA === 'string') {
        valA = valA.toLowerCase();
        valB = valB.toLowerCase();
      }

      if (valA < valB) {
        return sortOrder === 'asc' ? -1 : 1;
      }
      if (valA > valB) {
        return sortOrder === 'asc' ? 1 : -1;
      }
      return 0;
    });

  if (loading) {
    return <CatalogContainer>Carregando catálogo...</CatalogContainer>;
  }

  if (error) {
    return <CatalogContainer style={{ color: 'red' }}>{error}</CatalogContainer>;
  }

  const handleReserveClick = (mixerSerialCode) => {
    if (isLoggedIn) {
      navigate(`/rentals/new?mixerId=${mixerSerialCode}`);
    } else {
      navigate('/login');
    }
  };

  return (
    <CatalogContainer>
      <h1>Catálogo de Betoneiras</h1>
      <FilterSortContainer>
        <label>
          Filtrar por Status:
          <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">Todos</option>
            <option value="disponível">Disponível</option>
            <option value="alugada">Alugada</option>
            <option value="em manutenção">Em Manutenção</option>
          </Select>
        </label>
        <label>
          Ordenar por:
          <Select value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
            <option value="model">Modelo</option>
            <option value="capacityLiters">Capacidade (L)</option>
            <option value="dailyRateBrl">Diária (R$)</option>
          </Select>
        </label>
        <label>
          Ordem:
          <Select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
            <option value="asc">Crescente</option>
            <option value="desc">Decrescente</option>
          </Select>
        </label>
      </FilterSortContainer>
      {filteredAndSortedMixers.length === 0 ? (
        <p>Nenhuma betoneira encontrada com os filtros selecionados.</p>
      ) : (
        <MixerGrid>
          {filteredAndSortedMixers.map((mixer) => (
            <MixerCard key={mixer.serialCode}>
              <h3>{mixer.model}</h3>
              <img src={mixer.imageUrl} alt={mixer.model} />
              <StatusBadge status={mixer.status}>
                {mixer.status}
              </StatusBadge>
              <MixerAttributes>
                <p><FaBucket /> {mixer.capacityLiters}L </p> 
                <p><PiEngineFill /> {mixer.power}CV </p>
                <p><FaPlug /> {mixer.voltage}</p>
              </MixerAttributes>
              <DailyRateContainer>
                <p><span>R${mixer.dailyRateBrl.toFixed(2)}</span>/dia</p>
                <Button 
                  disabled={mixer.status === 'em manutenção'}
                  onClick={() => handleReserveClick(mixer.serialCode)}
                >
                  Reserve Agora!  
                </Button>
              </DailyRateContainer>
            </MixerCard>
          ))}
        </MixerGrid>
      )}
    </CatalogContainer>
  );
};