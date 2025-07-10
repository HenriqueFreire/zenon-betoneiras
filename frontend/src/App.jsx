
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { GlobalStyle } from './GlobalStyle';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { SupportPage } from './pages/SupportPage';
import { ClientDashboardPage } from './pages/ClientDashboardPage';
import { ProfilePage } from './pages/ProfilePage';
import { HistoryPage } from './pages/HistoryPage';
import { NewRentalPage } from './pages/NewRentalPage';
import { PaymentPage } from './pages/PaymentPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AdminMixerManagementPage } from './pages/AdminMixerManagementPage';
import { AdminRentalManagementPage } from './pages/AdminRentalManagementPage';
import { AdminUserManagementPage } from './pages/AdminUserManagementPage';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AdminRoute } from './components/AdminRoute';
import { MixerCatalogPage } from './pages/MixerCatalogPage';

import { SocketProvider } from './context/SocketContext'; // Importar SocketProvider

export function App() {
  return (
    <SocketProvider> {/* Envolver a aplicação com SocketProvider */}
      <GlobalStyle />
      <Navbar />
      <Routes>
        {/* Rotas Públicas */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/mixers" element={<MixerCatalogPage />} />

        {/* Rotas Protegidas para Clientes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<ClientDashboardPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/rentals/new" element={<NewRentalPage />} />
          <Route path="/payment" element={<PaymentPage />} />
        </Route>

        {/* Rotas Protegidas para Administradores */}
        <Route element={<AdminRoute />}>
          <Route path="/admin-dashboard" element={<AdminDashboardPage />} />
          <Route path="/admin/mixers" element={<AdminMixerManagementPage />} />
          <Route path="/admin/rentals" element={<AdminRentalManagementPage />} />
          <Route path="/admin/users" element={<AdminUserManagementPage />} />
          
        </Route>
      </Routes>
    </SocketProvider>
  );
}


