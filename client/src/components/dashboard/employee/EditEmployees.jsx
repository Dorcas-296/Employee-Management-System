import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

const EditEmployee = () => {

  const { id } = useParams()
  const navigate = useNavigate()

  const [employee, setEmployee] = useState({
    employee_name: '',
    description: ''
  })

  const [employeeLoading, setEmployeeLoading] = useState(false)

  useEffect(() => {
    const fetchEmployee = async () => {
      setEmployeeLoading(true)
      try {
        const response = await axios.get(
          `http://localhost:5000/api/employee/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`
            }
          }
        )

        if (response.data.success) {
          setEmployee(response.data.employee)
        }

      } catch (error) {
        if (error.response) {
          alert(error.response.data.error)
        }
      } finally {
        setEmployeeLoading(false)
      }
    }

    fetchEmployee()
  }, [id])

  const handleChange = (e) => {
    const { name, value } = e.target
    setEmployee({ ...employee, [name]: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const response = await axios.put(
        `http://localhost:5000/api/employee/${id}`,
        employee,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      )

      if (response.data.success) {
        navigate('/admin-dashboard/employee')
      }

    } catch (error) {
      if (error.response) {
        alert(error.response.data.error)
      }
    }
  }

  if (employeeLoading) {
    return <div>Loading...</div>
  }

  return (
    <div>
      <div className='max-w-3xl mx-auto mt-10 bg-white p-8 rounded-md shadow-md w-96'>
        <h3 className='text-2xl font-bold mb-6'>Edit Employee</h3>

        <form onSubmit={handleSubmit}>
          <div>
            <label className='text-sm font-md text-gray-700'>
              Employee Name
            </label>

            <input
              type='text'
              name='employee_name'
              value={employee.employee_name}
              onChange={handleChange}
              placeholder='Enter Employee Name'
              className='mt-1 w-full p-2 border border-gray-300 rounded-md'
              required
            />
          </div>

          <div className='mt-3'>
            <label className='block text-sm font-md text-gray-700'>
              Description
            </label>

            <textarea
              name='description'
              value={employee.description}
              onChange={handleChange}
              placeholder='Description'
              className='mt-1 p-2 block w-full border border-gray-300 rounded-md'
              rows='4'
            />
          </div>

          <button
            type='submit'
            className='w-full mt-6 bg-purple-600 text-white font-bold py-2 px-4 rounded-md'
          >
            Update Employee
          </button>
        </form>
      </div>
    </div>
  )
}

export default EditEmployee