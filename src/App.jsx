import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import CreateWizard from './pages/CreateWizard';
import Pricing from './pages/Pricing';
import { supabase } from './lib/supabase';

function App() {
  useEffect(() => {
    console.log('Supabase Client Initialized:', supabase);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-neutral-50 selection:bg-white/20">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create" element={<CreateWizard />} />
        <Route path="/pricing" element={<Pricing />} />
      </Routes>
    </div>
  );
}

export default App;
