import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { toast } from 'sonner'

function Package() {

  const [user, setUser] = useState({
    PackageName: "",
    PackageDescription: "",
    PackagePrice: ""
  })

  const [all, setAll] = useState([])

  const fetchData = async () => {
    try {
      const res = await axios.get(
        "http://localhost:7000/package",
        { withCredentials: true }
      )
      setAll(res.data)

    } catch (error) {
      console.log("Fetch error:", error)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!user.PackageName || !user.PackagePrice) {
      toast.error("Please fill required fields")
      return
    }

    try {
      const res = await axios.post(
        "http://localhost:7000/package",
        user,
        { withCredentials: true }
      )

      toast.success(res.data.message)

      setUser({
        PackageName: "",
        PackageDescription: "",
        PackagePrice: ""
      })

      fetchData()

    } catch (error) {
      toast.error(error.response?.data?.error || "Something went wrong")
    }
  }

  return (

    <div className="min-h-screen bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-8">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold text-center text-white mb-8">
          Package Management
        </h1>

        {/* FORM */}
        <div className="bg-white/90 rounded-2xl shadow-2xl p-8 mb-10">

          <h2 className="text-2xl font-semibold text-gray-700 mb-6">
            Add Package
          </h2>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* NAME */}
            <div>
              <label className="block mb-2 font-medium">Package Name</label>
              <input
                value={user.PackageName}
                onChange={(e) => setUser({ ...user, PackageName: e.target.value })}
                className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* PRICE */}
            <div>
              <label className="block mb-2 font-medium">Package Price</label>
              <input
                type="number"
                value={user.PackagePrice}
                onChange={(e) => setUser({ ...user, PackagePrice: e.target.value })}
                className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* DESCRIPTION */}
            <div className="md:col-span-2">
              <label className="block mb-2 font-medium">Description</label>
              <textarea
                value={user.PackageDescription}
                onChange={(e) => setUser({ ...user, PackageDescription: e.target.value })}
                className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-purple-500"
                rows="4"
              />
            </div>

            {/* BUTTON */}
            <div className="md:col-span-2">
              <button
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold hover:opacity-90"
              >
                Save Package
              </button>
            </div>

          </form>
        </div>

        {/* TABLE */}
        <div className="bg-white/90 rounded-2xl shadow-2xl p-8 overflow-x-auto">

          <h2 className="text-2xl font-semibold mb-6">Package List</h2>

          <table className="w-full">

            <thead>
              <tr className="bg-purple-600 text-white">
                <th className="p-3 text-left">#</th>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Description</th>
                <th className="p-3 text-left">Price</th>
              </tr>
            </thead>

            <tbody>
              {all.map((e) => (
                <tr key={e.PackageNumber} className="border-b hover:bg-gray-100">
                  <td className="p-3">{e.PackageNumber}</td>
                  <td className="p-3">{e.PackageName}</td>
                  <td className="p-3">{e.PackageDescription}</td>
                  <td className="p-3">{e.PackagePrice}</td>
                </tr>
              ))}
            </tbody>

          </table>

        </div>

      </div>
    </div>
  )
}

export default Package