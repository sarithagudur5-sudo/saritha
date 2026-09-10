import React from 'react'
import Home from './pages/Home'
import Kids from './pages/Kids'
import Login from './pages/Login'
import Mens from './pages/Mens'
import Register from './pages/Register'
import Womens from './pages/Womens'

import { Route, Routes } from 'react-router-dom'
import "../styles/Nav.css"
const Allroutes = () => {
  return (
    <div>
      

      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/Cart' element={<Cart/>}/>
        <Route path='/Kids' element={<Kids/>}/>
        <Route path='/Login' element={<Login/>}/>
        <Route path='/Mens' element={<Mens/>}/>
        <Route path='/Register' element={<Register/>}/>
        <Route path='/Womens' element={<Womens/>}/>
        <Route path='/MensProduct' element={<MensProduct/>}/>
      </Routes>
      

    </div>
  )
}

export default Allroutes
