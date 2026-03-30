/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Login from './pages/Login';
import Home from './pages/Home';
import PlaceholderPage from './pages/PlaceholderPage';
import UserPermissions from './pages/UserPermissions';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          {/* Protected Routes */}
          <Route element={<Layout />}>
            <Route path="/" element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            } />
            
            {/* General Modules (Read-only by default) */}
            <Route path="/policy" element={
              <ProtectedRoute>
                <PlaceholderPage title="VISION, MISSION, POLICY" />
              </ProtectedRoute>
            } />
            <Route path="/org-context" element={
              <ProtectedRoute>
                <PlaceholderPage title="CONTEXT OF ORGANIZATION" />
              </ProtectedRoute>
            } />
            <Route path="/stakeholders" element={
              <ProtectedRoute>
                <PlaceholderPage title="INTERESTED PARTIES" />
              </ProtectedRoute>
            } />
            <Route path="/kpi-okr" element={
              <ProtectedRoute>
                <PlaceholderPage title="KPI / OKR TRACKING" />
              </ProtectedRoute>
            } />
            <Route path="/mgmt-review" element={
              <ProtectedRoute>
                <PlaceholderPage title="MANAGEMENT REVIEW" />
              </ProtectedRoute>
            } />
            <Route path="/dar-process" element={
              <ProtectedRoute>
                <PlaceholderPage title="PENDING APPROVALS" />
              </ProtectedRoute>
            } />
            <Route path="/master-list" element={
              <ProtectedRoute>
                <PlaceholderPage title="MASTER LIST" />
              </ProtectedRoute>
            } />
            <Route path="/master-record" element={
              <ProtectedRoute>
                <PlaceholderPage title="MASTER RECORD" />
              </ProtectedRoute>
            } />
            <Route path="/external-doc" element={
              <ProtectedRoute>
                <PlaceholderPage title="EXTERNAL DOCUMENTS" />
              </ProtectedRoute>
            } />
            <Route path="/audit-plan" element={
              <ProtectedRoute>
                <PlaceholderPage title="AUDIT PLAN (YEARLY)" />
              </ProtectedRoute>
            } />
            <Route path="/internal-audit" element={
              <ProtectedRoute>
                <PlaceholderPage title="INTERNAL AUDIT REPORT" />
              </ProtectedRoute>
            } />
            <Route path="/cb-audit" element={
              <ProtectedRoute>
                <PlaceholderPage title="CB / AUTHORITY AUDIT" />
              </ProtectedRoute>
            } />
            <Route path="/auditor-list" element={
              <ProtectedRoute>
                <PlaceholderPage title="QUALIFIED AUDITORS" />
              </ProtectedRoute>
            } />

            {/* Confidential Modules */}
            <Route path="/permissions" element={
              <ProtectedRoute isConfidential>
                <UserPermissions />
              </ProtectedRoute>
            } />
            
            {/* Catch all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
