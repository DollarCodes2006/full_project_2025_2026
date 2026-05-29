import axios from 'axios'
import React, { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

function Login() {

  const [user, setUser] = useState({
    email: "",
    password: ""
  })

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const res = await axios.post(
        'http://localhost:7000/login',
        user,
        { withCredentials: true }
      )

      toast.success(res.data.message)

      setUser({
        email: "",
        password: ""
      })

      navigate('/dashboard')

    } catch (error) {
      toast.error(error.response?.data?.error || "Server error")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-400 via-purple-500 to-pink-500">

     
      <div className="w-full max-w-md bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-2xl">

        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Welcome To Login
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">

          
          <div>
            <label className="block text-sm font-medium mb-1">
              Email
            </label>
            <input
              type="text"
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
              placeholder="Enter email"
              className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

       
          <div>
            <label className="block text-sm font-medium mb-1">
              Password
            </label>
            <input
              type="password"
              value={user.password}
              onChange={(e) => setUser({ ...user, password: e.target.value })}
              placeholder="Enter password"
              className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

     
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition font-semibold"
          >
            Login
          </button>

         
          <div className="text-center text-sm space-y-2">

            <p>
              Don't have account?{" "}
              <NavLink to="/register" className="text-indigo-600 hover:underline">
                Register
              </NavLink>
            </p>

            <Link
              to="/forgot-password"
              className="text-red-500 hover:underline"
            >
              Forgot Password?
            </Link>

          </div>

        </form>

      </div>
    </div>
  )
}

export default Login