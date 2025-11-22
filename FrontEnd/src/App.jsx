import React from 'react'
import { Route, Routes } from 'react-router-dom';
import Login from './Pages/Login';
import VerifyOtp from './Pages/VerifyOtp';
import ResetPassword from './Pages/ResetPassword';
import Home from './Pages/Home';
import RegisterPage from './Pages/RegisterPage';

const App = () => {
  return (
    <div>
    <Routes>
       <Route path = "/"element={<RegisterPage/>}/>
       <Route path = "/Login" element = {<Login />} />
       <Route path = "/VerifyOtp" element={<VerifyOtp/>}/>
       <Route path = "/reset-password" element = {<ResetPassword/>}/>
       <Route path = "/home" element = {<Home/>}/>
    </Routes>
    </div>
  )
}

export default App
