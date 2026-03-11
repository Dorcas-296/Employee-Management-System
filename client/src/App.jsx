import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import Login from "./pages/Login"
import AdminDashboard from "./pages/AdminDashboard"
import EmployeeDashboard from "./pages/EmployeeDashboard"
import PrivateRoutes from "./utils/PrivateRoutes"
import RoleBaseRoutes from "./utils/RoleBaseRoutes"
import AdminPage from "./components/dashboard/AdminPage"
import ActivitiesList from "./components/dashboard/activities/ActivitiesList"
import AddActivities from "./components/dashboard/activities/AddActivities"
import EditActivities from "./components/dashboard/activities/EditActivities"
import EmployeesList from "./components/dashboard/employee/EmployeesList"
import AddEmployee from "./components/dashboard/employee/AddEmployees"
import EditEmployees from "./components/dashboard/employee/EditEmployees"



function App() {

  return (
     <BrowserRouter>
        <Routes>
          <Route path="/" element={<Link to="/admin-dashboard" />}></Route>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/admin-dashboard" element={
            <PrivateRoutes>
              <RoleBaseRoutes requiredRole={["admin"]}>
               <AdminDashboard />
              </RoleBaseRoutes>
            </PrivateRoutes>
            }>
              <Route index element={<AdminPage />}></Route>
              <Route path='/admin-dashboard/activities' element={<ActivitiesList />}>
              </Route>
              <Route path='/admin-dashboard/add-activities' element={<AddActivities />}>
              </Route>
              <Route path='/admin-dashboard/activities/:id' element={<EditActivities />}>
              </Route>

              <Route index element={<AdminPage />}></Route>
              <Route path='/admin-dashboard/employees' element={<EmployeesList />}>
              </Route>
              <Route path='/admin-dashboard/add-employee' element={<AddEmployee />}>
              </Route>
              <Route path='/admin-dashboard/employees/:id' element={<EditEmployees />}>
              </Route>

            </Route>
          <Route path="/employee-dashboard" element={<EmployeeDashboard />}></Route>
        </Routes>
     </BrowserRouter>
  )
}

export default App;
