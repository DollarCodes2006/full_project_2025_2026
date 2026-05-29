import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { toast } from 'sonner'

function Payment() {

  const [user, setUser] = useState({
    AmountPaid: "",
    PaymentDate: "",
    RecordNumber: ""
  })

  const [all, setAll] = useState([])

  // FETCH ALL PAYMENTS
  const getFetch = async () => {
    try {

      const res = await axios.get(
        "http://localhost:7000/payment",
        { withCredentials: true }
      )

      setAll(res.data)

    } catch (error) {

      console.log(error)

    }
  }

  // LOAD DATA
  useEffect(() => {
    getFetch()
  }, [])

  // CREATE PAYMENT
  const handleError = async (e) => {
    e.preventDefault()

    try {

      const res = await axios.post(
        "http://localhost:7000/payment",
        user,
        { withCredentials: true }
      )

      toast.success(res.data.message)

      setUser({
        AmountPaid: "",
        PaymentDate: "",
        RecordNumber: ""
      })

      getFetch()

    } catch (error) {

      toast.error(
        error.response?.data?.error || "Something went wrong"
      )

    }
  }

  return (

    <div className="min-h-screen bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-8">

      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl font-bold text-center text-white mb-8">
          Payment Management
        </h1>

      
        <div className="bg-white/90 rounded-2xl shadow-2xl p-8 mb-10">

          <h2 className="text-2xl font-semibold mb-6 text-gray-700">
            Add Payment
          </h2>

          <form
            onSubmit={handleError}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >

         
            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Amount Paid
              </label>

              <input
                type="text"
                value={user.AmountPaid}
                onChange={(e) =>
                  setUser({
                    ...user,
                    AmountPaid: e.target.value
                  })
                }
                placeholder="Enter amount paid"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

        
            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Payment Date
              </label>

              <input
                type="date"
                value={user.PaymentDate}
                onChange={(e) =>
                  setUser({
                    ...user,
                    PaymentDate: e.target.value
                  })
                }
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            
            <div className="md:col-span-2">
              <label className="block mb-2 font-medium text-gray-700">
                Record Number
              </label>

              <input
                type="text"
                value={user.RecordNumber}
                onChange={(e) =>
                  setUser({
                    ...user,
                    RecordNumber: e.target.value
                  })
                }
                placeholder="Enter record number"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

          
            <div className="md:col-span-2">
              <button
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-purple-600 hover:to-pink-600 text-white py-3 rounded-xl font-bold text-lg transition duration-300"
              >
                Submit Payment
              </button>
            </div>

          </form>
        </div>

        
        <div className="bg-white/90 rounded-2xl shadow-2xl p-8 overflow-x-auto">

          <h2 className="text-2xl font-semibold mb-6 text-gray-700">
            Payment List
          </h2>

          <table className="w-full border-collapse">

            <thead>
              <tr className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">

                <th className="p-4 text-left">Payment Number</th>
                <th className="p-4 text-left">Amount Paid</th>
                <th className="p-4 text-left">Payment Date</th>
                <th className="p-4 text-left">Record Number</th>

              </tr>
            </thead>

            <tbody>

              {all.map((e) => (
                <tr
                  key={e.PaymentNumber}
                  className="border-b hover:bg-purple-100 transition duration-300"
                >
                  <td className="p-4">{e.PaymentNumber}</td>
                  <td className="p-4">{e.AmountPaid}</td>
                  <td className="p-4">{e.PaymentDate}</td>
                  <td className="p-4">{e.RecordNumber}</td>
                </tr>
              ))}

            </tbody>

          </table>
        </div>

      </div>
    </div>
  )
}

export default Payment