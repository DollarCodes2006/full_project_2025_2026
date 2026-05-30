import React, { useEffect, useState } from 'react'
import axios from 'axios'

import {
  Car,
  Package,
  CreditCard,
  Wrench
} from 'lucide-react'

function Dashboard() {

  const [cars, setCars] = useState([])
  const [packages, setPackages] = useState([])
  const [payments, setPayments] = useState([])
  const [services, setServices] = useState([])

  const fetchCars = async () => {
    const res = await axios.get("http://localhost:7000/car", { withCredentials: true })
    setCars(res.data)
  }

  const fetchPackages = async () => {
    const res = await axios.get("http://localhost:7000/package", { withCredentials: true })
    setPackages(res.data)
  }

  const fetchPayments = async () => {
    const res = await axios.get("http://localhost:7000/payment", { withCredentials: true })
    setPayments(res.data)
  }

  const fetchServices = async () => {
    const res = await axios.get("http://localhost:7000/servicePackage", { withCredentials: true })
    setServices(res.data)
  }

  useEffect(() => {
    fetchCars()
    fetchPackages()
    fetchPayments()
    fetchServices()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-8">

      <h1 className="text-4xl font-bold text-white text-center mb-10">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

     
        <div className="bg-white/90 p-6 rounded-2xl shadow-xl text-center hover:scale-105 transition">
          <Car className="mx-auto text-blue-600" size={40} />
          <h2 className="text-xl font-bold text-gray-700 mt-3">
            Cars
          </h2>
          <p className="text-4xl font-bold text-blue-600 mt-2">
            {cars.length}
          </p>
        </div>

       
        <div className="bg-white/90 p-6 rounded-2xl shadow-xl text-center hover:scale-105 transition">
          <Package className="mx-auto text-purple-600" size={40} />
          <h2 className="text-xl font-bold text-gray-700 mt-3">
            Packages
          </h2>
          <p className="text-4xl font-bold text-purple-600 mt-2">
            {packages.length}
          </p>
        </div>

      
        <div className="bg-white/90 p-6 rounded-2xl shadow-xl text-center hover:scale-105 transition">
          <CreditCard className="mx-auto text-green-600" size={40} />
          <h2 className="text-xl font-bold text-gray-700 mt-3">
            Payments
          </h2>
          <p className="text-4xl font-bold text-green-600 mt-2">
            {payments.length}
          </p>
        </div>

     
        <div className="bg-white/90 p-6 rounded-2xl shadow-xl text-center hover:scale-105 transition">
          <Wrench className="mx-auto text-pink-600" size={40} />
          <h2 className="text-xl font-bold text-gray-700 mt-3">
            Services
          </h2>
          <p className="text-4xl font-bold text-pink-600 mt-2">
            {services.length}
          </p>
        </div>

      </div>

    </div>
  )
}

export default Dashboard