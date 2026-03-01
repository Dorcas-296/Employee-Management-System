import React from 'react'
import PageCard from './PageCard'
import { FaUsers, FaTasks, FaMoneyBill } from 'react-icons/fa'

const AdminPage = () => {
  return (
    <div className='min-h-screen p-6 bg-blue-100'>
      <div className='flex items-center justify-between mb-6'>
        <h3 className='text-2xl font-bold'>Admin Dashboard</h3>
        <button className='bg-purple-700 hover:bg-purple-800 transition-colors text-white font-semibold px-5 py-2 rounded-lg shadow'>+ Add Employee</button>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 items-stretch'>
        <PageCard text="Total Employees" number={30} icon={<FaUsers />} color="bg-purple-500" />
        <PageCard text="Total Activities" number={10} icon={<FaTasks />} color="bg-yellow-500" />
        <PageCard text="Total Loans" number="#10,000" icon={<FaMoneyBill />} color="bg-green-500" />
      </div>

    </div>
    
  )
}

export default AdminPage