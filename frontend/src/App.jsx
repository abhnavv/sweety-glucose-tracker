import './App.css'
import { Navigate, Route,Routes } from 'react-router-dom'

import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Reports from './pages/Reports'
import AddReadings from './pages/AddReadings'
import Login from './pages/LoginPage'
import AppLayout from './components/AppLayout'
import EditReading from './pages/EditReading'
import ProtectedRoute from './components/ProtectedRoute'
function App() {
  
  return (
   <Routes>
    <Route  path='/' element={<Navigate to='/login' replace/>}/>
    <Route path='/login' element={<Login/>}/>
    <Route path='/register' element={<Register/>}/>
    <Route element={<ProtectedRoute/>}>
      <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/add" element={<AddReadings />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/edit/:id" element={<EditReading />} />
      </Route>
    </Route>
   </Routes>
  )
}

export default App
