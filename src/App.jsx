import { useState } from 'react'

import './App.css'
import Header from './components/Header'
import Footer from "./components/Footer"
import { Route,Routes } from 'react-router-dom'
import Home from './pages/Home'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import View from './pages/View'
import Pnff from './pages/Pnff'

function App() {

  return (
    <>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/cart' element={<Cart/>}/>
      <Route path='/:id/view' element={<View/>}/>
      <Route path='/wishlist' element={<Wishlist/>}/>
      <Route path='/pnf' element={<Pnff/>}/>
     </Routes>
     <Footer/>
    </>
  )
}

export default App
