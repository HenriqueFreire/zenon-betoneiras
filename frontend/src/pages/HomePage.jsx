import React from 'react';
import styled from 'styled-components';

const HomeContainer = styled.div`
  text-align: center;
  padding: 2em;
`;

const HomePage = () => {
  return (
    <div>
      <h1>Bem-vindo à Concrete Mixer Rental!</h1>
      <p>Sua solução para aluguel de betoneiras.</p>
    </div>
  );
};

export default HomePage;
