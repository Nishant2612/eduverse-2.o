import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { DataContext, DataProvider } from './context/DataContext';

// Components
import HomePage from './components/HomePage';
import BatchDashboard from './components/BatchDashboard';
import SubjectDashboard from './components/SubjectDashboard';
import AdminLogin from './components/AdminLogin';
import AdminPanel from './components/AdminPanel';
import VideoPlayer from './components/VideoPlayer';
import MaintenanceMode from './components/MaintenanceMode';



// AppRoutes component to handle routes with maintenance check
const AppRoutes = () => {
  const { maintenanceMode, maintenanceMessage } = useContext(DataContext);
  const location = useLocation();
  
  // Allow access to admin routes even in maintenance mode
  const isAdminRoute = location.pathname === '/admin' || location.pathname === '/admin-login';
  
  if (maintenanceMode && !isAdminRoute) {
    return <MaintenanceMode message={maintenanceMessage} />;
  }
  
  // Regular routing
  if (location.pathname === '/admin-login') return <AdminLogin />;
  if (location.pathname === '/admin') return <AdminPanel />;
  if (location.pathname === '/') return <HomePage />;
  if (location.pathname.startsWith('/batch/') && location.pathname.includes('/subject/')) {
    return <SubjectDashboard />;
  }
  if (location.pathname.startsWith('/batch/')) return <BatchDashboard />;
  if (location.pathname.startsWith('/lecture/')) return <VideoPlayer />;
  
  // Default fallback
  return <Navigate to="/" />;
};

function App() {
  return (
    <DataProvider>
      <Router>
        <Routes>
          <Route path="*" element={<AppRoutes />} />
        </Routes>
      </Router>
    </DataProvider>
  );
}

export default App;
