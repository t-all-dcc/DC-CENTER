import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock } from 'lucide-react';
import { COLORS } from '../constants/theme';

interface ProtectedRouteProps {
  children: React.ReactNode;
  isConfidential?: boolean;
}

export default function ProtectedRoute({ children, isConfidential = false }: ProtectedRouteProps) {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // Redirect to login but save the attempted url
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If it's a confidential route, check if user has access
  // For demo purposes, we assume 'Admin' role has access to everything,
  // and 'Viewer' (demo) does not have access to confidential routes.
  if (isConfidential && user?.role !== 'Admin') {
    return (
      <div className="flex h-full flex-col items-center justify-center" style={{ color: COLORS.steel }}>
        <Lock className="mb-4 h-16 w-16" style={{ color: COLORS.primaryRed }} />
        <h1 className="text-2xl font-bold" style={{ color: COLORS.textDark }}>Access Denied</h1>
        <p className="mt-2 text-sm max-w-md text-center">
          This is a confidential module. You do not have permission to view this content. 
          Please contact your Administrator to request access.
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
