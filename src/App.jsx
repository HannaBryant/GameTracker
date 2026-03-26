import { useState } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { AddGamePage } from './pages/AddGamePage';
import { Navbar } from './components/Navbar';
import './App.css'

function App() {
  
  return (
    <>
    <HashRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/add' element={<AddGamePage />} />
      </Routes>
    </HashRouter>
      
    </>
  );
}

export default App
