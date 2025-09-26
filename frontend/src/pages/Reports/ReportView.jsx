import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const ReportView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [report, setReport] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/reports/${id}`)
      .then((res) => res.json())
      .then((data) => setReport(data))
      .catch((err) => console.error("Error fetching report:", err));
  }, [id]);

  if (!report) {
    return <div className="p-6">Loading report details...</div>;
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Report Details</h2>
      <div className="border rounded p-4 shadow-md bg-white">
        <p><strong>Patient Name:</strong> {report.patientName}</p>
        <p><strong>Report Type:</strong> {report.reportType}</p>
        <p><strong>Date:</strong> {new Date(report.date).toLocaleDateString()}</p>
        <p><strong>Description:</strong> {report.description}</p>
        {report.fileUrl && (
          <p>
            <a
              href={report.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline"
            >
              Download Report
            </a>
          </p>
        )}
      </div>
      <button
        onClick={() => navigate("/reports")}
        className="mt-4 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
      >
        Back to List
      </button>
    </div>
  );
};

export default ReportView;
