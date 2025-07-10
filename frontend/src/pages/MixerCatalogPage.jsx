
import React from 'react';
import styled from 'styled-components';
import { MixerCatalog } from '../components/MixerCatalog';

const PageContainer = styled.div`
  padding: 2em;
  text-align: center;
`;

export const MixerCatalogPage = () => {
  return (
    <PageContainer>
      <h1>Nosso Catálogo de Betoneiras</h1>
      <MixerCatalog />
    </PageContainer>
  );
};
