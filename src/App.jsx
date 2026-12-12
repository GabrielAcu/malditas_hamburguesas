import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import OrderTrackingPage from './pages/OrderTrackingPage';
import Login from './pages/Login';
import AppLayout from './layouts/AppLayout';
import Cart from './components/Cart';

function App() {
  return (
    <>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/category/:id" element={<CategoryPage />} />
          <Route path="/pedido/:id" element={<OrderTrackingPage />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Cart />
    </>
  );
}

export default App;
