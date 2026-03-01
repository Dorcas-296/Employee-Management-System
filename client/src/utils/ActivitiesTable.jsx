import { useNavigate } from "react-router-dom"
import axios from "axios"


export const columns = [
  {
    name: "S No",
    selector: (row) => row.sno
  },
  {
    name: "Activities Name",
    selector: (row) => row.activities_name
    
  },
  {
    name: "Action",
    selector: (row) => row.action
  }
]

 export const ActivitiesButtons = ({Id, onActivitiesDelete}) => {
  const navigate = useNavigate()
  
  const handleDelete = async (id) => {
    const confirm = window.confirm("Do you want to delete?")
    if(confirm) {
     try {
      
            const response = await axios.delete(
              `http://localhost:5000/api/activities/${id}`,
              {
                headers: {
                  Authorization: `Bearer ${localStorage.getItem('token')}`
                }
              }
            )
    
            if (response.data.success) {
              onActivitiesDelete(id)
            }
    
          } catch (error) {
            if (error.response) {
              alert(error.response.data.error)
            }
          }
     }
  }
  return (
    <div className="flex font-bold space-x-3">
      <button 
      className='bg-yellow-500 text-white hover:bg-yellow-600 ml-0.5 px-2 py-1 rounded-md'
      onClick={() => navigate(`/admin-dashboard/activities/${Id}`)}
      >Edit</button>
      <button className='bg-red-500 text-white hover:bg-red-600 ml-0.5 px-2 py-1 rounded-md'
      onClick={() => handleDelete(Id)}
      >Delete</button>
    </div>
  )
}
