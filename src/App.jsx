import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { SidebarProvider } from './context/SidebarContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import ErrorBoundary from './components/ErrorBoundary';
import LoadingSpinner from './components/LoadingSpinner';
import Toast from './components/Toast';
import './styles/device-responsive.css';
const Landing = lazy(() => import('./pages/Landing'));
const RequestAccess = lazy(() => import('./pages/RequestAccess'));
const Login = lazy(() => import('./pages/Login'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Stock = lazy(() => import('./pages/Stock'));
const Sales = lazy(() => import('./pages/Sales'));
const Finances = lazy(() => import('./pages/Finances'));
const Orders = lazy(() => import('./pages/Orders'));
const Clients = lazy(() => import('./pages/Clients'));

function AppContent() {
  const { pathname } = useLocation();

  useEffect(() => {
    const isPublicPage = pathname === '/' || pathname === '/demande-acces' || pathname === '/login';
    const root = document.documentElement;

    root.classList.toggle('public-page-scroll', isPublicPage);
    document.body.classList.toggle('public-page-scroll', isPublicPage);

    return () => {
      root.classList.remove('public-page-scroll');
      document.body.classList.remove('public-page-scroll');
    };
  }, [pathname]);

  return (
    <SidebarProvider>
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/demande-acces" element={<RequestAccess />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/stock"
            element={
              <ProtectedRoute>
                <Stock />
              </ProtectedRoute>
            }
          />
          <Route
            path="/sales"
            element={
              <ProtectedRoute>
                <Sales />
              </ProtectedRoute>
            }
          />
          <Route
            path="/finances"
            element={
              <ProtectedRoute>
                <Finances />
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <Orders />
              </ProtectedRoute>
            }
          />
          <Route
            path="/clients"
            element={
              <ProtectedRoute>
                <Clients />
              </ProtectedRoute>
            }
          />
          <Route path="/register" element={<Navigate to="/demande-acces" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Suspense>
    </SidebarProvider>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <Router>
          <AppContent />
        </Router>
        <Toast />
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;