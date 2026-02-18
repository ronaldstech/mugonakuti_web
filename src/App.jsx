import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';

// Placeholder imports - will be created
import HouseSharingList from './pages/HouseSharing/HouseSharingList';
import HostelSearch from './pages/StudentHostels/HostelSearch';
import DistrictSearch from './pages/HotelsLodges/DistrictSearch';
import RentalList from './pages/HouseRentals/RentalList';
import SalesList from './pages/HouseSales/SalesList';
import BnbList from './pages/BnB/BnbList';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import CompleteProfile from './pages/Auth/CompleteProfile';
import Profile from './pages/Auth/Profile';
import Dashboard from './pages/Dashboard/Dashboard';

import { AuthProvider } from './context/AuthContext';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            {/* Home */}
            <Route path="/" element={<Home />} />

            {/* House Sharing Module */}
            <Route path="/house-sharing" element={<HouseSharingList />} />

            {/* Student Hostels Module */}
            <Route path="/student-hostels" element={<HostelSearch />} />

            {/* Hotels & Lodges Module */}
            <Route path="/hotels-lodges" element={<DistrictSearch />} />

            {/* House Rentals Module */}
            <Route path="/house-rentals" element={<RentalList />} />

            {/* House Sales Module */}
            <Route path="/house-sales" element={<SalesList />} />

            {/* BnB Module */}
            <Route path="/bnb" element={<BnbList />} />

            {/* Auth */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/complete-profile" element={<CompleteProfile />} />
            <Route path="/profile" element={<Profile />} />

            {/* Dashboard */}
            <Route path="/dashboard/*" element={<Dashboard />} />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  );
}

// Simple 404 component
const NotFound = () => (
  <div className="container" style={{ textAlign: 'center', padding: '4rem 0' }}>
    <h1>404 - Page Not Found</h1>
    <p>The page you're looking for doesn't exist.</p>
  </div>
);

export default App;
