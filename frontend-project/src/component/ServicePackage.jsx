import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { toast } from 'sonner'

function ServicePackage() {

  // PACKAGE STATE
  const [packages, setPackage] = useState([])

  // CAR STATE
  const [car, setCar] = useState([])

  // FORM STATE
  const [user, setUser] = useState({
    ServiceDate: "",
    PlateNumber: "",
    PackageNumber: ""
  })

  // ALL DATA
  const [all, setAll] = useState([])

  // EDIT STATE
  const [editId, setEditId] = useState(null)

  // FETCH PACKAGES
  const fetchPackages = async () => {
    try {

      const res = await axios.get(
        "http://localhost:7000/package",
        { withCredentials: true }
      )

      setPackage(res.data)

    } catch (error) {
      console.log(error)
    }
  }

  // FETCH CARS
  const fetchCars = async () => {
    try {

      const res = await axios.get(
        "http://localhost:7000/car",
        { withCredentials: true }
      )

      setCar(res.data)

    } catch (error) {
      console.log(error)
    }
  }

  // FETCH SERVICE PACKAGE DATA
  const fetchData = async () => {
    try {

      const res = await axios.get(
        "http://localhost:7000/servicePackage",
        { withCredentials: true }
      )

      setAll(res.data)

    } catch (error) {
      console.log(error)
    }
  }

  // SAVE OR UPDATE
  const getUser = async (e) => {
    e.preventDefault()

    try {

      // UPDATE
      if (editId) {

        const res = await axios.put(
          `http://localhost:7000/servicePackage/${editId}`,
          user,
          { withCredentials: true }
        )

        toast.success(res.data.message)

        setEditId(null)

      } else {

        // CREATE
        const res = await axios.post(
          "http://localhost:7000/servicePackage",
          user,
          { withCredentials: true }
        )

        toast.success(res.data.message)
      }

      // RESET FORM
      setUser({
        ServiceDate: "",
        PlateNumber: "",
        PackageNumber: ""
      })

      // REFRESH TABLE
      fetchData()

    } catch (error) {

      toast.error(
        error.response?.data?.error || "Something went wrong"
      )

    }
  }

  // DELETE
  const handleDelete = async (id) => {

    try {

      const res = await axios.delete(
        `http://localhost:7000/servicePackage/${id}`,
        { withCredentials: true }
      )

      toast.success(res.data.message)

      fetchData()

    } catch (error) {

      toast.error(
        error.response?.data?.error || "Delete failed"
      )

    }
  }

  // EDIT
  const handleEdit = (e) => {

    setUser({
      ServiceDate: e.ServiceDate,
      PlateNumber: e.PlateNumber,
      PackageNumber: e.PackageNumber
    })

    setEditId(e.RecordNumber)
  }

  // USE EFFECT
  useEffect(() => {
    fetchPackages()
    fetchCars()
    fetchData()
  }, [])

  return (

    <div className="min-h-screen bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-8">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold text-center text-white mb-8">
          Service Package Management
        </h1>

        {/* FORM */}
        <div className="bg-white/90 rounded-2xl shadow-2xl p-8 mb-10">

          <h2 className="text-2xl font-semibold text-gray-700 mb-6">
            {editId ? "Update Service Package" : "Add Service Package"}
          </h2>

          <form
            onSubmit={getUser}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >

            {/* SERVICE DATE */}
            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Service Date
              </label>

              <input
                type="date"
                value={user.ServiceDate}
                onChange={(e) =>
                  setUser({
                    ...user,
                    ServiceDate: e.target.value
                  })
                }
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* CAR */}
            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Car Type
              </label>

              <select
                value={user.PlateNumber}
                onChange={(e) =>
                  setUser({
                    ...user,
                    PlateNumber: e.target.value
                  })
                }
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">Select Car Type</option>

                {car.map((e) => (
                  <option
                    key={e.PlateNumber}
                    value={e.PlateNumber}
                  >
                    {e.CarType}
                  </option>
                ))}

              </select>
            </div>

            {/* PACKAGE */}
            <div className="md:col-span-2">
              <label className="block mb-2 font-medium text-gray-700">
                Package Name
              </label>

              <select
                value={user.PackageNumber}
                onChange={(e) =>
                  setUser({
                    ...user,
                    PackageNumber: e.target.value
                  })
                }
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">Select Package Name</option>

                {packages.map((e) => (
                  <option
                    key={e.PackageNumber}
                    value={e.PackageNumber}
                  >
                    {e.PackageName}
                  </option>
                ))}

              </select>
            </div>

            {/* BUTTON */}
            <div className="md:col-span-2">
              <button
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-purple-600 hover:to-pink-600 text-white py-3 rounded-xl font-bold text-lg transition duration-300"
              >
                {editId ? "Update" : "Save"}
              </button>
            </div>

          </form>
        </div>

        {/* TABLE */}
        <div className="bg-white/90 rounded-2xl shadow-2xl p-8 overflow-x-auto">

          <h2 className="text-2xl font-semibold text-gray-700 mb-6">
            Service Package List
          </h2>

          <table className="w-full border-collapse">

            <thead>
              <tr className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">

                <th className="p-4 text-left">Record Number</th>
                <th className="p-4 text-left">Service Date</th>
                <th className="p-4 text-left">Plate Number</th>
                <th className="p-4 text-left">Package Number</th>
                <th className="p-4 text-left">Actions</th>

              </tr>
            </thead>

            <tbody>

              {all.map((e) => (
                <tr
                  key={e.RecordNumber}
                  className="border-b hover:bg-purple-100 transition duration-300"
                >
                  <td className="p-4">{e.RecordNumber}</td>
                  <td className="p-4">{e.ServiceDate}</td>
                  <td className="p-4">{e.PlateNumber}</td>
                  <td className="p-4">{e.PackageNumber}</td>

                  <td className="p-4 flex gap-3">

                    {/* EDIT BUTTON */}
                    <button
                      onClick={() => handleEdit(e)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                    >
                      Edit
                    </button>

                    {/* DELETE BUTTON */}
                    <button
                      onClick={() => handleDelete(e.RecordNumber)}
                      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                    >
                      Delete
                    </button>

                  </td>

                </tr>
              ))}

            </tbody>

          </table>
        </div>

      </div>
    </div>
  )
}

export default ServicePackage