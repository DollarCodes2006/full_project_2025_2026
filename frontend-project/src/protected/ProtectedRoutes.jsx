import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'

function ProtectedRoutes() {
   const[user,getuser]  = useState(null)

   const getuers =  async()=>{
    try {
        await axios.get("http://localhost:7000/dashboard",{withCredentials:true})
        
            return true
        
    } catch (error) {
        return false
    }
   }
  useEffect(()=>{
    getuers().then(getuser)
  },[])

  if (user===null) {
    return <h1>User Not Found</h1>
  }

  return user ? <Outlet/> : <Navigate to={'/'}/>

}


export default ProtectedRoutes;