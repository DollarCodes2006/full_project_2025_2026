import axios from "axios";
import React, { useEffect, useState } from "react";

function Report() {
  const [report, setReport] = useState([]);
  const [search, setSearch] = useState("");

  const getReport = async () => {
    try {
      const res = await axios.get(
        "http://localhost:7000/report",
        { withCredentials: true }
      );

      setReport(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getReport();
  }, []);

  // Search filter
  const filteredReport = report.filter((item) =>
    item.DriverName?.toLowerCase().includes(search.toLowerCase()) ||
    item.PlateNumber?.toLowerCase().includes(search.toLowerCase()) ||
    item.ServiceName?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-600 p-8">
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-lg p-6">

        <h1 className="text-3xl font-bold text-center mb-6">
          Service Report
        </h1>

        {/* Search Input */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Search by Driver, Plate Number, Service..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300">

            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="p-3 border">Service Date</th>
                <th className="p-3 border">Plate Number</th>
                <th className="p-3 border">Car Type</th>
                <th className="p-3 border">Car Size</th>
                <th className="p-3 border">Driver Name</th>
                <th className="p-3 border">Phone Number</th>
                <th className="p-3 border">AmountPaid</th>
                <th className="p-3 border">PaymentDate</th>
              </tr>
            </thead>

            <tbody>
              {filteredReport.length > 0 ? (
                filteredReport.map((item, index) => (
                  <tr key={index}>
                    <td className="border p-2">{item.ServiceDate}</td>
                    <td className="border p-2">{item.PlateNumber}</td>
                    <td className="border p-2">{item.CarType}</td>
                    <td className="border p-2">{item.CarSize}</td>
                    <td className="border p-2">{item.DriverName}</td>
                    <td className="border p-2">{item.PhoneNumber}</td>
                    <td className="border p-2">{item.AmountPaid}</td>
                    <td className="border p-2">{item.PaymentDate}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="text-center p-4">
                    No matching data found
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

      </div>
    </div>
  );
}

export default Report;