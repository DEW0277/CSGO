import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import Footer from './components/Footer';
import SteamLogin from './components/SteamLogin';
import Marketplace from './components/Marketplace';

const HomePage = () => (
  <>
    <Header />
    <HeroSection />
    <Footer />
  </>
);

function App() {
  return (
    <Router>
      <div className="bg-gray-900 min-h-screen">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/steam-login" element={<SteamLogin />} />
          <Route path="/marketplace" element={<Marketplace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;