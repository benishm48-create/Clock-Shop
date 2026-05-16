
import React from 'react'
import { Routes, Route } from 'react-router-dom'

import Home from './Pages/Home/Home'
import About from './Pages/About/About'
import Shop from './Pages/Shop/Shop'
import Login from './Pages/Login/Login'
import Cart from './Pages/Cart/Cart'

import Navbar from './Sections/Navsection/Navbar'
import Footer from './Sections/Footersection/Footer'

import Productsecond from './Sections/Productsection/Productsecond/Productsecond'

const Routing = () => {
  return (
    <div>

      <Navbar />

      <Routes>

        <Route path='/' element={<Home />} />

        <Route path='/about' element={<About />} />

        <Route path='/shop' element={<Shop />} />

        <Route path='/login' element={<Login />} />

        <Route path='/cart' element={<Cart />} />

        <Route path='/Products/:id' element={<Productsecond />} />

      </Routes>

      <Footer />

    </div>
  )
}

export default Routing