// frontend/src/App.jsx

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import styled from 'styled-components';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import MixersPage from './pages/MixersPage';
import RentalsPage from './pages/RentalsPage';

const HomePage = () => <Container><h1>Bem-vindo ao Concrete Mixer Rental!</h1></Container>;

const Container = styled.div`
  padding: 2em;
  text-align: center;
`;

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/mixers" element={<MixersPage />} />
        <Route path="/rentals" element={<RentalsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>
    </Router>
  );
}

export default App;