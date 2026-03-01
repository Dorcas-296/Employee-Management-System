import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import AddActivities from './AddActivities'
import DataTable from 'react-data-table-component'
import { columns } from '../../../utils/ActivitiesTable.jsx'
import axios from 'axios'
import { ActivitiesButtons } from '../../../utils/ActivitiesTable.jsx'

const ActivitiesList = () => {
  const [activities, setActivities] = useState([]);
  const [activitiesLoading, setActivitiesLoading] = useState(false)
  const [filteredActivities, setFilteredActivities] = useState ([])
  const onActivitiesDelete = async (id) => {
    const data = activities.filter(activities => activities._id !== id)

    setActivities(data)
  }

  useEffect(() => {
     const fetchActivities = async () => {
      setActivitiesLoading(true)
        try {
          const response = await axios.get('http://localhost:5000/api/activities', {
            headers: {
              "Authorization" : `Bearer ${localStorage.getItem('token')}`
            }
          })
          if (response.data.success) {
           let sno = 1;
           const data = await response.data.activities.map((activities) => (
            {
              _id: activities._id,
              sno: sno++,
              activities_name: activities.activities_name,
              action: <ActivitiesButtons Id={activities._id}onActivitiesDelete={onActivitiesDelete}  />,
            }
           ))
           setActivities(data);
           setFilteredActivities(data)
          }
        } catch(error) {
           if(error.response && !error.response.data.success) {
             alert(error.response.data.error)
            }
          } finally {
            setActivitiesLoading(false)
          }
      }; 
      fetchActivities()
    },  []);

    const filterActivities = (e) => {
      const records = activities.filter((activities) => 
      activities.activities_name.toLowerCase().includes(e.target.value.toLowerCase()))
      setFilteredActivities(records)
    }

  return (
  <>{activitiesLoading ? <div>Loading...</div> : 
    <div className='p-5'>
      <div className='text-center'>
        <h3 className='text-2xl font-bold'>Manage Activities</h3>
      </div>
      <div className='flex justify-between items-center'>
        <input 
        type='text' 
        placeholder='Search by Activites Name' 
        className='px-4 py-0.5 border'
        onChange={filterActivities} />
        <Link to='/admin-dashboard/add-activities' className='px-4 py-1 bg-purple-500 rounded text-white'>Add New Activities</Link>
      </div>
      <div className='mt-5'>
        <DataTable 
           columns={columns} data={filteredActivities}
           pagination
        />
      </div>
    </div>
    }</>
  );
};

export default ActivitiesList