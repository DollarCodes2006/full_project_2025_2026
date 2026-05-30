import axios from "axios";
import React, { useEffect, useMemo, useState, useRef } from "react";

function Report() {
  const [report, setReport] = useState([]);
  const [search, setSearch] = useState("");

  const printRef = useRef();

  // GET REPORT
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

  // 🔥 FAST & CLEAN SEARCH (optimized)
  const filteredReport = useMemo(() => {
    return report.filter((item) => {
      const keyword = search.toLowerCase();

      return (
        item.DriverName?.toLowerCase().includes(keyword) ||
        item.PlateNumber?.toLowerCase().includes(keyword) ||
        item.ServiceName?.toLowerCase().includes(keyword) ||
        item.CarType?.toLowerCase().includes(keyword)
      );
    });
  }, [report, search]);

  // PRINT FUNCTION (clean)
  const handlePrint = () => {
    const content = printRef.current;
    const newWindow = window.open("");

    newWindow.document.write(`
      <html>
        <head>
          <title>Report Print</title>
          <style>
            table { width: 100%; border-collapse: collapse; }
            th, td { border: 1px solid black; padding: 8px; text-align: left; }
            th { background: #2563eb; color: white; }
          </style>
        </head>
        <body>
          ${content.innerHTML}
        </body>
      </html>
    `);

    newWindow.document.close();
    newWindow.print();
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-600 p-8">

      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-lg p-6">

        <h1 className="text-3xl font-bold text-center mb-6">
          Service Report
        </h1>

        {/* SEARCH + PRINT */}
        <div className="flex gap-3 mb-4">

          <input
            type="text"
            placeholder="Search by Driver, Plate, Service..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={handlePrint}
            className="bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            Print
          </button>

        </div>

        {/* TABLE */}
        <div ref={printRef} className="overflow-x-auto">

          <table className="w-full border border-gray-300">

            <thead>
              <tr className="bg-blue-600 text-white">
                <th className="p-3 border">Service Date</th>
                <th className="p-3 border">Plate Number</th>
                <th className="p-3 border">Car Type</th>
                <th className="p-3 border">Car Size</th>
                <th className="p-3 border">Driver Name</th>
                <th className="p-3 border">Phone</th>
                <th className="p-3 border">Amount</th>
                <th className="p-3 border">Payment Date</th>
              </tr>
            </thead>

            <tbody>
              {filteredReport.length > 0 ? (
                filteredReport.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-100">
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
                    No data found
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