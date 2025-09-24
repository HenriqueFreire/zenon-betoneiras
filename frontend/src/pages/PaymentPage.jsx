import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

const PageContainer = styled.div`
  padding: 2em;
  text-align: center;
`;

const PaymentFormContainer = styled.div`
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

const Disclaimer = styled.p`
  color: #d9534f;
  font-weight: bold;
  margin-bottom: 1em;
`;

export const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { rentalData, mixerDetails } = location.state || {}; // Recebe os dados do aluguel e detalhes da betoneira via state

  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [paymentStatus, setPaymentStatus] = useState(null); // 'success', 'failure', null
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null); // Adiciona estado para erros

  useEffect(() => {
    if (!rentalData) {
      // Se não houver dados do aluguel, redireciona para a página inicial ou de erro
      navigate('/'); 
    }
  }, [rentalData, navigate]);

  const handlePayment = async () => {
    setLoading(true);
    setPaymentStatus(null);
    setError(null); // Limpa erros anteriores

    // Simulação de pagamento
    setTimeout(async () => {
      const isSuccess = Math.random() > 0.3; // 70% de chance de sucesso
      if (isSuccess) {
        try {
          // Cria o aluguel no backend APÓS o pagamento simulado ser bem-sucedido
          const token = localStorage.getItem('token');
          await axios.post(
            'http://localhost:3001/api/rentals',
            rentalData,
            {
              headers: { Authorization: `Bearer ${token}` },
            }
          );
          setPaymentStatus('success');
          alert('Pagamento Aprovado! Seu aluguel foi confirmado.');
          navigate('/history'); // Redireciona para o histórico após a criação do aluguel
        } catch (err) {
          setPaymentStatus('failure');
          setError('Erro ao criar locação após pagamento: ' + err.message);
          console.error(err);
        }
      } else {
        setPaymentStatus('failure');
        setError('Pagamento Recusado. Tente novamente.');
      }
      setLoading(false);
    }, 2000); // Simula um atraso de 2 segundos
  };

  if (!rentalData) {
    return <PageContainer>Redirecionando...</PageContainer>;
  }

  return (
    <PageContainer>
      <h1>Página de Pagamento</h1>
      <PaymentFormContainer>
        <h2>Resumo do Aluguel</h2>
        <p><strong>Betoneira:</strong> {mixerDetails?.model} ({mixerDetails?.serialCode})</p>
        <p><strong>Período:</strong> {new Date(rentalData.startDate).toLocaleDateString()} - {new Date(rentalData.endDate).toLocaleDateString()}</p>
        <p><strong>Preço Total:</strong> R$ {rentalData.totalPriceBrl?.toFixed(2)}</p>

        <h3>Detalhes do Pagamento (Simulado)</h3>
        <Disclaimer>ATENÇÃO: Esta é uma página de pagamento simulada. Não insira dados reais de cartão.</Disclaimer>
        
        <Input
          type="text"
          placeholder="Número do Cartão (simulado)"
          value={cardNumber}
          onChange={(e) => setCardNumber(e.target.value)}
          maxLength="16"
        />
        <Input
          type="text"
          placeholder="MM/AA (simulado)"
          value={expiryDate}
          onChange={(e) => setExpiryDate(e.target.value)}
          maxLength="5"
        />
        <Input
          type="text"
          placeholder="CVV (simulado)"
          value={cvv}
          onChange={(e) => setCvv(e.target.value)}
          maxLength="3"
        />

        <Button onClick={handlePayment} disabled={loading}>
          {loading ? 'Processando...' : 'Pagar Agora'}
        </Button>

        {paymentStatus === 'success' && (
          <p style={{ color: 'green', fontWeight: 'bold' }}>Pagamento Aprovado! Seu aluguel foi confirmado.</p>
        )}
        {paymentStatus === 'failure' && (
          <p style={{ color: 'red', fontWeight: 'bold' }}>{error || 'Pagamento Recusado. Tente novamente.'}</p>
        )}

        <Button onClick={() => navigate('/history')} secondary style={{ marginTop: '1em' }}>
          Voltar para Histórico
        </Button>
      </PaymentFormContainer>
    </PageContainer>
  );
};