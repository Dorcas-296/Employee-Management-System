import React from 'react'
import { useAuth } from '../../context/authContext'

const Navbar = () => {
  const {user} = useAuth()
  return (
    <div className='flex items-center text-white justify-between h-12 bg-purple-400 px-6'>
      <p>Welcome {user.name}</p>
      <button className='px-6 py-1 bg-purple-700 hover:bg-purple-800'>Logout</button>
    </div>
  )
}

export default Navbar