// eslint-disable-next-line no-unused-vars
import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { MixerCatalog } from '../components/MixerCatalog';
import banner from '../images/banner.png'; // Importando a imagem

const HeroSection = styled.section`
  background-image: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${banner});
  background-size: cover;
  background-position: center;
  color: var(--white);
  padding: 6rem 2rem;
  text-align: center;
`;

const HeroTitle = styled.h1`
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
`;

const HeroSubtitle = styled.p`
  font-size: 1.25rem;
  margin-bottom: 2rem;
`;

const CTAButton = styled(Link)`
  background-color: var(--primary-blue);
  color: var(--white);
  padding: 1rem 2rem;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;

  &:hover {
    background-color: #0056b3; /* Um azul um pouco mais escuro */
    transform: translateY(-3px);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
    text-decoration: none;
  }
`;

const Section = styled.section`
  padding: 4rem 2rem;
  text-align: center;

  &:nth-child(odd) {
    background-color: var(--white);
  }
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 600;
  margin-bottom: 2rem;
  color: var(--dark-gray);
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const FeatureCard = styled.div`
  background: var(--white);
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);

  h3 {
    font-size: 1.5rem;
    margin-bottom: 1rem;
  }

  p {
    color: var(--primary-gray);
  }
`;

export const HomePage = () => {
  return (
    <>
      <HeroSection>
        <HeroTitle>Aluguel de Betoneiras, Simples e Rápido</HeroTitle>
        <HeroSubtitle>A solução ideal para sua obra, a um clique de distância.</HeroSubtitle>
        <CTAButton to="/rentals/new">Alugar Agora</CTAButton>
      </HeroSection>

      <Section>
        <SectionTitle>Nossas Betoneiras</SectionTitle>
        <MixerCatalog />
      </Section>

      <Section>
        <SectionTitle>Como Funciona</SectionTitle>
        <Grid>
          <FeatureCard>
            <h3>1. Escolha</h3>
            <p>Navegue pelo nosso catálogo e escolha a betoneira ideal para sua necessidade.</p>
          </FeatureCard>
          <FeatureCard>
            <h3>2. Agende</h3>
            <p>Selecione as datas de retirada e devolução de forma flexível e online.</p>
          </FeatureCard>
          <FeatureCard>
            <h3>3. Receba e Devolva</h3>
            <p>Receba o equipamento diretamente no local da sua obra e realize a devolução no mesmo ponto.</p>
          </FeatureCard>
        </Grid>
      </Section>
    </>
  );
};