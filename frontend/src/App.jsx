import './App.css'
import { Navigate, Route,Routes } from 'react-router-dom'

import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Reports from './pages/Reports'
import AddReadings from './pages/AddReadings'
import Login from './pages/LoginPage'
function App() {
  
  return (
   <Routes>
    <Route  path='/' element={<Navigate to='/login' replace/>}/>
    <Route path='/login' element={<Login/>}/>
    <Route path='/register' element={<Register/>}/>
    <Route path='/dashboard' element={<Dashboard/>}/>
    <Route path='/reports' element={<Reports/>}/>
    <Route path='/add' element={<AddReadings/>}/>
   </Routes>
  )
}

export default App
