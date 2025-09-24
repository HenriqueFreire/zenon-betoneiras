
import React, { useState, useEffect, useCallback } from 'react';

import styled from 'styled-components';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { RentalDatePicker } from '../components/RentalDatePicker';

const PageContainer = styled.div`
  padding: 2em;
  text-align: center;
`;

const FormContainer = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1em;
  max-width: 500px;
  margin: 2em auto;
  padding: 2em;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  background-color: white;
`;

export const NewRentalPage = () => {
  const [mixer, setMixer] = useState(null);
  const [deliveryAddress, setDeliveryAddress] = useState({
    street: '',
    number: '',
    complement: '',
    neighborhood: '',
    city: '',
    state: '',
    zipCode: '',
  });
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [totalPrice, setTotalPrice] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { user, token } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Obter serialCode da URL
  const queryParams = new URLSearchParams(location.search);
  const concreteMixerSerialCode = queryParams.get('mixerId');

  useEffect(() => {
    if (!concreteMixerSerialCode) {
      setError('Nenhuma betoneira selecionada para locação.');
      setLoading(false);
      return;
    }

    const fetchMixerDetails = async () => {
      try {
        const response = await axios.get(`http://localhost:3001/api/mixers/${concreteMixerSerialCode}`);
        setMixer(response.data);
      } catch (err) {
        setError('Erro ao carregar detalhes da betoneira.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchMixerDetails();
  }, [concreteMixerSerialCode]);

  useEffect(() => {
    if (mixer && startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      if (start < end) {
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        setTotalPrice(diffDays * mixer.dailyRateBrl);
      } else {
        setTotalPrice(0);
      }
    }
  }, [startDate, endDate, mixer]);

  const handleDatesChange = useCallback((start, end) => {
    setStartDate(start);
    setEndDate(end);
  }, []);

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setDeliveryAddress(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user || !token) {
      setError('Você precisa estar logado para fazer uma locação.');
      return;
    }

    if (!mixer) {
      setError('Nenhuma betoneira selecionada.');
      return;
    }

    if (!startDate || !endDate) {
      setError('Por favor, selecione as datas de início e término.');
      return;
    }

    // Validação básica do endereço
    const requiredAddressFields = ['street', 'number', 'neighborhood', 'city', 'state', 'zipCode'];
    const missingFields = requiredAddressFields.filter(field => !deliveryAddress[field]);
    if (missingFields.length > 0) {
      setError(`Por favor, preencha todos os campos obrigatórios do endereço: ${missingFields.join(', ')}.`);
      return;
    }

    try {
      // Em vez de criar o aluguel aqui, redireciona para a página de pagamento
      // passando todos os dados necessários para a criação do aluguel.
      navigate('/payment', {
        state: {
          rentalData: {
            userId: user.id,
            concreteMixerSerialCode: mixer.serialCode,
            deliveryAddress,
            startDate: startDate.toISOString(),
            endDate: endDate.toISOString(),
            totalPriceBrl: totalPrice,
          },
          mixerDetails: mixer, // Passa os detalhes da betoneira para exibição na PaymentPage
        },
      });
    } catch (err) {
      setError('Erro ao preparar locação.');
      console.error(err);
    }
  };

  if (loading) {
    return <PageContainer>Carregando formulário de locação...</PageContainer>;
  }

  if (error) {
    return <PageContainer style={{ color: 'red' }}>{error}</PageContainer>;
  }

  if (!mixer) {
    return <PageContainer style={{ color: 'red' }}>Betoneira não encontrada ou inválida.</PageContainer>;
  }

  return (
    <PageContainer>
      <h1>Nova Locação</h1>
      <h2>Betoneira: {mixer.model} ({mixer.capacityLiters}L)</h2>
      <p>Diária: R${mixer.dailyRateBrl.toFixed(2)}</p>
      <FormContainer onSubmit={handleSubmit}>
        <h3>Endereço de Entrega</h3>
        <Input
          type="text"
          name="street"
          placeholder="Rua"
          value={deliveryAddress.street}
          onChange={handleAddressChange}
          required
        />
        <Input
          type="text"
          name="number"
          placeholder="Número"
          value={deliveryAddress.number}
          onChange={handleAddressChange}
          required
        />
        <Input
          type="text"
          name="complement"
          placeholder="Complemento (opcional)"
          value={deliveryAddress.complement}
          onChange={handleAddressChange}
        />
        <Input
          type="text"
          name="neighborhood"
          placeholder="Bairro"
          value={deliveryAddress.neighborhood}
          onChange={handleAddressChange}
          required
        />
        <Input
          type="text"
          name="city"
          placeholder="Cidade"
          value={deliveryAddress.city}
          onChange={handleAddressChange}
          required
        />
        <Input
          type="text"
          name="state"
          placeholder="Estado (UF)"
          value={deliveryAddress.state}
          onChange={handleAddressChange}
          required
        />
        <Input
          type="text"
          name="zipCode"
          placeholder="CEP"
          value={deliveryAddress.zipCode}
          onChange={handleAddressChange}
          required
        />
        <RentalDatePicker 
          mixerSerialCode={concreteMixerSerialCode}
          onDatesChange={handleDatesChange}
        />
        <p>Preço Total Estimado: R${totalPrice.toFixed(2)}</p>
        <Button type="submit">Confirmar Locação</Button>
      </FormContainer>
    </PageContainer>
  );
};