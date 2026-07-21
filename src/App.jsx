import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext'; // ✅ መጀመሪያ ይሄን አስገባ
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import KYCVerification from './pages/KYCVerification';
import PaymentRequests from './pages/PaymentRequests';
import GroupsAndDraws from './pages/GroupsAndDraws';
import UserManagement from './pages/UserManagement';
import Messages from './pages/Messages';
import Settings from './pages/Settings';
function App() {
  return (
    // ✅ 1. ThemeProvider መላውን App መሸፈን አለበት
    <ThemeProvider> 
      <Router>
        {/* ✅ 2. Layout አሁን በ ThemeProvider ውስጥ ስለሆነ useTheme ይሰራል */}
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/kyc" element={<KYCVerification />} />
            <Route path="/payments" element={<PaymentRequests />} />
            <Route path="/groups" element={<GroupsAndDraws />} />
            <Route path="/users" element={<UserManagement />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </Router>
    </ThemeProvider>
  );
}

export default App;