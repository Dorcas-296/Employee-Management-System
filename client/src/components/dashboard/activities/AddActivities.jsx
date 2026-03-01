import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddActivities = () => {

  const [activities, setActivities] = useState({
    activities_name: "",
    description: ""
  })
  const navigate = useNavigate()

  const handleChange = (e) => {
    const {name, value} = e.target;
    setActivities({...activities, [name] : value})
  }

  const handleSubmit =  async (e) => {
    e.preventDefault()
    try {
       const response = await axios.post('http://localhost:5000/api/activities/add', activities, {
        headers: {
          "Authorization" : `Bearer ${localStorage.getItem('token')}`
        }
       })
       if(response.data.success) {
           navigate('/admin-dashboard/activities')
       }
    } catch (error) {
      if(error.response && !error.response.data.success) {
        alert(error.response.data.error)
      }
    }
  }
  return (
    <div>
      <div className='max-w-3xl mx-auto mt-10 bg-white p-8 rounded-md shadow-md w-96'>
        <h3 className='text-2xl font-bold mb-6'>Add Activities</h3>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor='act_name' className='text-sm font-md text-gray-700'>Activities Name</label>

            <input 
            type='text'
            name='activities_name'
            onChange={handleChange}
            placeholder='Enter Activities Name' 
            className='mt-l w-full p-2 boeder border-gray-300 rounded-md' 
            required />
          </div>
          <div className='mt-3'> 
            <label 
            htmlFor='description' className='block text-sm font-md text-gray-700'>Description
            </label>
            <textarea name='description' placeholder='Description'
            onChange={handleChange} 
            className='mt-1 p-2 block w-full border border-gray-300 rounded-md'
            rows='4' />
            </div>
            <button type='submit' className='w-full mt-6 bg-purple-600 text-white font-bold py-2 px-4 rounded-md'>Add Activities</button>
        </form>
      </div>
    </div>
  )
}

export default AddActivities