import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from './LoadingSpinner';

export function ProtectedRoute({ children }) {
  const { user, loading, isAccountExpired } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  // Vérifier si l'utilisateur est connecté
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Vérifier si le compte est expiré
  if (isAccountExpired) {
    return <Navigate to="/login" state={{ expired: true }} replace />;
  }

  // L'utilisateur est connecté et le compte est valide, afficher le contenu
  return children;
}
