import { useState } from 'react'
import { BrowserRouter, Routes , Route } from 'react-router-dom'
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

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <Header />
      <Routes>
         <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
         <Route path='/services' element={<Services />} />
          <Route path='/login' element={<Login />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/register' element={<Register />} />
        <Route path='/userdashboard' element={<UserDashboard />} />
        <Route path='/products' element={<Products />} />
        <Route path='/admindashboard' element={<AdminDashboard/>} />
        <Route path='/wishlist' element={<Wishlist/>} />
      </Routes>
      <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
