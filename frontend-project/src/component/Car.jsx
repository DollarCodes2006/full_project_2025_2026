import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { toast } from 'sonner'

function Car() {

  const [user, setUser] = useState({
    CarType: "",
    CarSize: "",
    DriverName: "",
    PhoneNumber: ""
  })

  const [all, setall] = useState([])

  const fetchCars = async () => {
    try {
      const res = await axios.get("http://localhost:7000/car", {
        withCredentials: true
      })

      setall(res.data)

    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchCars()
  }, [])

  const handleError = async (e) => {
    e.preventDefault()

    try {
      const res = await axios.post(
        "http://localhost:7000/car",
        user,
        { withCredentials: true }
      )

      toast.success(res.data.message)

      setUser({
        CarType: "",
        CarSize: "",
        DriverName: "",
        PhoneNumber: ""
      })

      fetchCars()

    } catch (error) {
      toast.error(error.response?.data?.error || "Something went wrong")
    }
  }

  return (

    <div className="min-h-screen bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-8">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold text-center text-white mb-8">
          Car Management System
        </h1>

        <div className="bg-white/90 backdrop-blur-md shadow-2xl rounded-2xl p-8 mb-10">

          <h2 className="text-2xl font-semibold mb-6 text-gray-700">
            Add New Car
          </h2>

          <form
            onSubmit={handleError}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Car Type
              </label>

              <input
                type="text"
                value={user.CarType}
                onChange={(e) =>
                  setUser({ ...user, CarType: e.target.value })
                }
                placeholder="Enter car type"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Car Size
              </label>

              <input
                type="text"
                value={user.CarSize}
                onChange={(e) =>
                  setUser({ ...user, CarSize: e.target.value })
                }
                placeholder="Enter car size"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Driver Name
              </label>

              <input
                type="text"
                value={user.DriverName}
                onChange={(e) =>
                  setUser({ ...user, DriverName: e.target.value })
                }
                placeholder="Enter driver name"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Phone Number
              </label>

              <input
                type="text"
                value={user.PhoneNumber}
                onChange={(e) =>
                  setUser({ ...user, PhoneNumber: e.target.value })
                }
                placeholder="Enter phone number"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div className="md:col-span-2">
              <button
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-purple-600 hover:to-pink-600 text-white px-6 py-3 rounded-xl font-bold text-lg transition duration-300 shadow-lg"
              >
                Save Car
              </button>
            </div>

          </form>
        </div>

        {/* TABLE */}
        <div className="bg-white/90 backdrop-blur-md shadow-2xl rounded-2xl p-8 overflow-x-auto">

          <h2 className="text-2xl font-semibold mb-6 text-gray-700">
            Car List
          </h2>

          <table className="w-full border-collapse overflow-hidden rounded-xl">

            <thead>
              <tr className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">

                <th className="p-4 text-left">Plate Number</th>
                <th className="p-4 text-left">Car Type</th>
                <th className="p-4 text-left">Car Size</th>
                <th className="p-4 text-left">Driver Name</th>
                <th className="p-4 text-left">Phone Number</th>

              </tr>
            </thead>

            <tbody>

              {all.map((e) => (
                <tr
                  key={e.PlateNumber}
                  className="border-b hover:bg-purple-100 transition duration-300"
                >
                  <td className="p-4">{e.PlateNumber}</td>
                  <td className="p-4">{e.CarType}</td>
                  <td className="p-4">{e.CarSize}</td>
                  <td className="p-4">{e.DriverName}</td>
                  <td className="p-4">{e.PhoneNumber}</td>
                </tr>
              ))}

            </tbody>

          </table>
        </div>

      </div>
    </div>
  )
}

export default Car