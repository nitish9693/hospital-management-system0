import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './ReportList.css';

const ReportList = () => {
  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const response = await axios.get('/api/reports');
      setReports(response.data);
      setFilteredReports(response.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError('Failed to load reports.');
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearch(value);

    const filtered = reports.filter(report =>
      report.patientName.toLowerCase().includes(value)
    );
    setFilteredReports(filtered);
  };

  if (loading) return <p>Loading reports...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="report-list-container">
      <h2>Medical Reports</h2>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by patient name..."
          value={search}
          onChange={handleSearch}
        />
      </div>

      <table className="report-table">
        <thead>
          <tr>
            <th>Report ID</th>
            <th>Patient Name</th>
            <th>Report Type</th>
            <th>Date</th>
            <th>Doctor</th>
          </tr>
        </thead>
        <tbody>
          {filteredReports.map((report) => (
            <tr key={report.id}>
              <td>{report.id}</td>
              <td>{report.patientName}</td>
              <td>{report.type}</td>
              <td>{new Date(report.date).toLocaleDateString()}</td>
              <td>{report.doctorName}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {filteredReports.length === 0 && <p>No reports found.</p>}
    </div>
  );
};

export default ReportList;
