import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Countries from './pages/Countries';
import CountryProfile from './pages/CountryProfile';
import Info from './pages/Info';
import Food from './pages/Food';
import NotFound from './pages/NotFound';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <nav style={{ padding: '1rem', borderBottom: '1px solid #ccc' }}>
          <Link to="/" style={{ marginRight: 12 }}>
            Головна
          </Link>
          <Link to="/countries">Країни</Link>
        </nav>

        <main style={{ padding: '1rem' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/countries" element={<Countries />} />

            <Route path="/countries/:id/*" element={<CountryProfile />}>
              <Route path="info" element={<Info />} />
              <Route path="food" element={<Food />} />
            </Route>

            <Route path="/all-countries" element={<Navigate to="/countries" replace />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
