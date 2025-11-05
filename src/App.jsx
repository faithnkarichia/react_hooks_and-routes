
import './App.css'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Home from './components/Home'
import Dashboard from './components/Dashboard'
import Login from './components/Login'
import { UserContext } from './UserContext'
import { useState } from 'react'
import ProtectedRoute from './Protected'
function App() {
  const [user, setUser]=useState(null)
  

  return (
    <UserContext.Provider  value={{user,setUser}}>
    <BrowserRouter>
    <Routes>
       
      <Route path='/' element={<Home/>}/>
      <Route path='/dashboard' element={<ProtectedRoute><Dashboard/></ProtectedRoute>}/>
      <Route path='/login' element={<Login/>}/>
      
     
     
    </Routes>
    
    </BrowserRouter>
     </UserContext.Provider>
  )
}

export default App
