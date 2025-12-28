import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Home from './pages/Home';
import Profile from './pages/Profile';

// Placeholders for now
import LostItems from './pages/LostItems';
import FoundItems from './pages/FoundItems';
import ReportLost from './pages/ReportLost';
import ReportFound from './pages/ReportFound';


function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="lost-items" element={<LostItems />} />
        <Route path="found-items" element={<FoundItems />} />
        <Route path="report-lost" element={<ProtectedRoute><ReportLost /></ProtectedRoute>} />
        <Route path="report-found" element={<ProtectedRoute><ReportFound /></ProtectedRoute>} />
        <Route path="profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      </Route>
    </Routes>
  );
}

export default App;
