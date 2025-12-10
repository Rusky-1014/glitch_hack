import React from 'react'
import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import OnboardingFlow from './pages/OnboardingFlow'
import MainLayout from './layouts/MainLayout'
import Dashboard from './pages/Dashboard'
import MapIntelligence from './pages/MapIntelligenceNew'
import FamilySafety from './pages/FamilySafety'
import AlertsCenter from './pages/AlertsCenter'
import Settings from './pages/Settings'
import LMST from './pages/LMST'

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/onboarding" element={<OnboardingFlow />} />

      {/* Protected Routes - Main App */}
      <Route path="/app" element={<MainLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="map" element={<MapIntelligence />} />
        <Route path="family" element={<FamilySafety />} />
        <Route path="alerts" element={<AlertsCenter />} />
        <Route path="lmst" element={<LMST />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  )
}

export default App
