import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '@pages/Home';
import Analyzer from '@pages/analyzer';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Routes>
        <Route path="/" element={<Analyzer />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </div>
  );
}