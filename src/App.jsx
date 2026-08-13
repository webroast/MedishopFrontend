import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom'
import Header from './Components/Header'
import Footer from './Components/Footer'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import './App.css'
import Services from './Pages/Services'
import Home from './Pages/Home'
import About from './Pages/About'
import Login from './Pages/Login'
import Cart from './Pages/Cart'
import Register from './Pages/Register'
import UserDashboard from './Pages/UserDashboard'
import AdminDashboard from './Pages/AdminDashboard'
import Products from './Pages/Products'
import Wishlist from './Pages/Wishlist'

// Helper Component for Role Protection
const ProtectedAdminRoute = ({ children }) => {
  const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
  const role = String(storedUser?.role || storedUser?.user?.role || "").toUpperCase();

  if (role === "ROLE_ADMIN" || role === "ADMIN") {
    return children;
  }
  return <Navigate to="/userdashboard" replace />;
};

// Layout Wrapper for Customer/User pages that require Header & Footer
const MainLayout = () => {
  return (
    <>
      <Header />
      <Outlet /> {/* Renders whichever child route is currently active */}
      <Footer />
    </>
  );
};

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>
        {/* All routes inside this Layout will render with Header and Footer */}
        <Route element={<MainLayout />}>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/services' element={<Services />} />
          <Route path='/login' element={<Login />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/register' element={<Register />} />
          <Route path='/userdashboard' element={<UserDashboard />} />
          <Route path='/products' element={<Products />} />
          <Route path='/wishlist' element={<Wishlist />} />
        </Route>

        {/* Admin Route outside MainLayout: NO Header or Footer will render here */}
        <Route 
          path='/admindashboard' 
          element={
            <ProtectedAdminRoute>
              <AdminDashboard />
            </ProtectedAdminRoute>
          } 
        />
        
        {/* Catch-all fallback */}
        <Route path='*' element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App