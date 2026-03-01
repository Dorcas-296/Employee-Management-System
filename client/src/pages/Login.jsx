import axios from 'axios'
import React, { useState } from 'react'
import { useAuth } from '../context/authContext'
import { useNavigate} from 'react-router-dom'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const {login} = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
        const response = await axios.post('http://localhost:5000/api/auth/login', { email, password }
        );
        if (response.data.success) {
          login(response.data.user)
          localStorage.setItem("token", response.data.token)
          if(response.data.user.role === "admin") {
            navigate('/admin-dashboard')
          } else {
            navigate("/employee-dashboard")
          }
        }
    } catch(error) {
      if (error.response && !error.response.data.success) {
        setError(error.response.data.error)
      } else {
        setError("Server Error")
      }
    }
  };

  return (
    <div className=" flex flex-col items-center h-screen justify-center space-y-6 bg-gray-300">

      <h2 className=" font-robot text-black text-3xl font-medium">Employee Management System</h2>

      <div className='border shadow p-6 w-80 bg-white rounded-md'>

        <h2 className='text-2xl font-bold mb-4'>Login</h2>

        {error && <p className='text-red-500'>{error}</p>}

        <form onSubmit={handleSubmit}>

          <div className='mb-4'>
            <label htmlFor="email" className='block text-black'>
              Email
            </label>
            <input 
              type="email"
              id='email'
              name='email'
              className='w-full py-2 px-2 border rounded-sm'
              placeholder='user@gmail.com'
              required
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className='mb-4'>
            <label 
              htmlFor="password" className='block text-black rounded-sm'>
              Password
            </label>

            <input 
              type="password" 
              id='password'
              name='password'
              className='w-full px-2 py-2 border'
              placeholder='********'
              required
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className='mb-4'>
            <button 
              type='submit'
              className='w-full py-2 px-2  bg-purple-800 text-white rounded-sm cursor-pointer hover:bg-purple-900 transition duration-150 ease-in-out delay-100 hover:scale-110'>
              Login
            </button>
          </div>
          <div className='mb-4 flex item-center justify-center'>
            <a 
               href="#" className=' text-purple-800 text-sm'> 
             forgot Password? 
            </a>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login
