import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ReportList = () => {
  const [reports, setReports] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch reports from backend API
    fetch("http://localhost:5000/api/reports")
      .then((res) => res.json())
      .then((data) => setReports(data))
      .catch((err) => console.error("Error fetching reports:", err));
  }, []);

  const handleView = (id) => {
    navigate(`/reports/${id}`);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Reports List</h2>
      <table className="w-full border-collapse border border-gray-300">
        <thead className="bg-gray-200">
          <tr>
            <th className="border p-2">#</th>
            <th className="border p-2">Patient Name</th>
            <th className="border p-2">Report Type</th>
            <th className="border p-2">Date</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {reports.length > 0 ? (
            reports.map((report, index) => (
              <tr key={report._id}>
                <td className="border p-2">{index + 1}</td>
                <td className="border p-2">{report.patientName}</td>
                <td className="border p-2">{report.reportType}</td>
                <td className="border p-2">
                  {new Date(report.date).toLocaleDateString()}
                </td>
                <td className="border p-2 text-center">
                  <button
                    onClick={() => handleView(report._id)}
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td className="border p-2 text-center" colSpan="5">
                No reports available.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ReportList;
