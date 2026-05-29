import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Login from './authentication/Login'
import Register from './authentication/Register'

import ProtectedRoutes from './protected/ProtectedRoutes'
import Content from './layout/Content'

import Dashboard from './component/Dashboard'
import Package from './component/Package'
import Car from './component/Car'
import ServicePackage from './component/ServicePackage'
import Payment from './component/Payment'
import Report from './component/Report'

import ForgotPassword from './password/ForgotPassword'
import ResetPassword from './password/ResetPassword'

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* PUBLIC ROUTES */}
        <Route path='/' element={<Login />} />
        <Route path='/register' element={<Register />} />

        {/* PASSWORD RECOVERY (IMPORTANT - OUTSIDE PROTECTED) */}
        <Route path='/forgot-password' element={<ForgotPassword />} />
        <Route path='/reset-password' element={<ResetPassword />} />

        {/* PROTECTED ROUTES */}
        <Route element={<ProtectedRoutes />}>

          <Route element={<Content />}>

            <Route path='/dashboard' element={<Dashboard />} />
            <Route path='/package' element={<Package />} />
            <Route path='/car' element={<Car />} />
            <Route path='/servicePackage' element={<ServicePackage />} />
            <Route path='/payment' element={<Payment />} />
            <Route path='/report' element={<Report />} />

          </Route>

        </Route>

      </Routes>

    </BrowserRouter>
  )
}

export default App