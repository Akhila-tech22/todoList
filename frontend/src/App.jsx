import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Register from './pages/Register/Register'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Login from './pages/Login/Login';
import Todolist from './pages/Todolist/Todolist';
const App = () => {
  return (

    <>

     <ToastContainer theme="colored" />


        <Routes>
      <Route path='/register' element= {<Register />} />
      <Route path='/login' element={<Login />} />
      <Route path='/list' element={<Todolist />} />
    </Routes>

    </>
  
  )
}

export default App