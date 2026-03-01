import React from 'react'
import { useAuth } from '../context/authContext' 
import AdminSidebar from '../components/dashboard/AdminSidebar'
import Navbar from '../components/dashboard/Navbar'
import AdminPage from '../components/dashboard/AdminPage'
import { Outlet } from 'react-router-dom'

const AdminDashboard = () => {
  const {user} = useAuth() 
  return (
    <div className='flex'>
      <AdminSidebar />
      <div className='flex-1 ml-60 bg-blue-200 h-screen'>
        <Navbar />
        <Outlet />
      </div>
    </div>
  )
}

export default AdminDashboard