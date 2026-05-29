import React, { useState } from 'react'
import axios from 'axios'
import { toast } from 'sonner'
import { NavLink, useNavigate } from 'react-router-dom'

function Register() {

  const [user, setUser] = useState({
    username: "",
    email: "",
    password: ""
  })

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const res = await axios.post('http://localhost:7000/register', user)

      toast.success(res.data.message)

      setUser({
        username: "",
        email: "",
        password: ""
      })

      navigate('/')

    } catch (error) {
      toast.error(error.response?.data?.error || "Server error")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 via-pink-400 to-green-300">

     
      <div className="w-full max-w-md bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-2xl">

        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Create New Account
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

         
          <div>
            <label className="block text-sm font-medium mb-1">Username</label>
            <input
              type="text"
              value={user.username}
              onChange={(e) => setUser({ ...user, username: e.target.value })}
              placeholder="Enter username"
              className="w-full border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>

      
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="text"
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
              placeholder="Enter email"
              className="w-full border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>

         
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              value={user.password}
              onChange={(e) => setUser({ ...user, password: e.target.value })}
              placeholder="Enter password"
              className="w-full border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>

         
          <button
            type="submit"
            className="w-full bg-pink-600 text-white py-2 rounded-lg hover:bg-pink-700 transition font-semibold"
          >
            Register
          </button>

         
          <p className="text-center text-sm">
            Have Account?{" "}
            <NavLink to="/" className="text-pink-700 hover:underline">
              Login
            </NavLink>
          </p>

        </form>

      </div>
    </div>
  )
}

export default Register