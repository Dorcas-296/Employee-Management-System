import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import AddEmployees from './AddEmployees.jsx'
import DataTable from 'react-data-table-component'
import { columns } from '../../../utils/ActivitiesTable.jsx'
import axios from 'axios'
import { EmployeeButtons } from '../../../utils/EmployeesTable.jsx'

const EmployeesList = () => {
  const [employee, setEmployee] = useState([]);
  const [employeeLoading, setEmployeeLoading] = useState(false)
  const [filteredEmployee, setFilteredEmployee] = useState ([])
  const onEmployeeDelete = async (id) => {
    const data = employee.filter(employee => employee._id !== id)

    setEmployee(data)
  }

  useEffect(() => {
     const fetchEmployees = async () => {
      setEmployeeLoading(true)
        try {
          const response = await axios.get('http://localhost:5000/api/employee', {
            headers: {
              "Authorization" : `Bearer ${localStorage.getItem('token')}`
            }
          })
          if (response.data.success) {
           let sno = 1;
           const data = await response.data.employee.map((employee) => (
            {
              _id: employee._id,
              sno: sno++,
              employee_name: employee.employee_name,
              action: <EmployeeButtons Id={employee._id}onEmployeeDelete={onEmployeeDelete}  />,
            }
           ))
           setEmployee(data);
           setFilteredEmployee(data)
          }
        } catch(error) {
           if(error.response && !error.response.data.success) {
            //  alert(error.response.data.error)
            }
          } finally {
            setEmployeeLoading(false)
          }
      }; 
      fetchEmployees()
    },  []);

    const filterEmployee = (e) => {
      const records = employee.filter((employee) => 
      employee.employee_name.toLowerCase().includes(e.target.value.toLowerCase()))
      setFilteredEmployee(records)
    }

  return (
  <>{employeeLoading ? <div>Loading...</div> : 
    <div className='p-5'>
      <div className='text-center'>
        <h3 className='text-2xl font-bold'>Manage Employees</h3>
      </div>
      <div className='flex justify-between items-center'>
        <input 
        type='text' 
        placeholder='Search by Employees name' 
        className='px-4 py-0.5 border'
        onChange={filterEmployee} />
        <Link to='/admin-dashboard/add-employee' className='px-4 py-1 bg-purple-500 rounded text-white'>Add New Employee</Link>
      </div>
      <div className='mt-5'>
        <DataTable 
           columns={columns} data={filteredEmployee}
           pagination
        />
      </div>
    </div>
    }</>
  );
};

export default EmployeesList