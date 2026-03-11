import React from 'react'
import {NavLink} from 'react-router-dom'
import { FaTachometerAlt, FaUsers, FaTasks, FaMoneyBill, FaSignOutAlt  } from 'react-icons/fa'


const AdminSidebar = () => {
  return (
    <div className='bg-purple-950 text-white h-screen fixed left-0 top-0 bottom-0  space-y w-60'>
      <div className='bg-purple-400 h-12 flex items-center justify-center'>
        <h3 className='text-1xl text-center font-roboto'>Employee Management System</h3>
      </div>
      <div className='px-6 py-4'>
        <NavLink to="/admin-dashboard" className={({isActive}) => `${isActive ? "bg-purple-400 " : " "} flex items-center space-x-4 block py-2.5 px-6 rounded`}
        end>
          <FaTachometerAlt />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/admin-dashboard/employees"
        className={({isActive}) => `${isActive ? "bg-purple-400 " : " "}flex items-center space-x-4 block py-2.5 px-6 rounded`}
        >
          <FaUsers />
          <span>Employees</span>
        </NavLink>

        <NavLink to="/admin-dashboard/activities"
        className={({isActive}) => `${isActive ? "bg-purple-400 " : " "} flex items-center space-x-4 block py-2.5 px-6 rounded`}
        end>
          <FaTasks />
          <span>Activities</span>
        </NavLink>

        <NavLink to="/admin-dashboard"
        className="flex items-center space-x-4 block py-2.5 px-6 rounded"
        >
          <FaMoneyBill />
          <span>Loans</span>
        </NavLink>
        
        <NavLink to="/admin-dashboard"
        className="flex items-center space-x-4 block py-2.5 px-6 rounded">
          <FaSignOutAlt />
          <span>Settings</span>
        </NavLink>
      </div>
    </div>
  )
}

export default AdminSidebar