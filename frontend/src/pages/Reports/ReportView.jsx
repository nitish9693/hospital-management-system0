import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import './ReportView.css';

const ReportView = () => {
  const { id } = useParams();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get(`/api/reports/${id}`)
      .then(response => {
        setReport(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to fetch report details.');
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading report details...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!report) return <p>No report found.</p>;

  return (
    <div className="report-view">
      <h2>Report Details</h2>
      <div className="report-info">
        <p><strong>Report ID:</strong> {report.id}</p>
        <p><strong>Patient Name:</strong> {report.patientName}</p>
        <p><strong>Type:</strong> {report.type}</p>
        <p><strong>Date:</strong> {new Date(report.date).toLocaleString()}</p>
        <p><strong>Doctor:</strong> {report.doctorName}</p>
        <p><strong>Notes:</strong> {report.notes || 'N/A'}</p>
      </div>
      <Link to="/reports">← Back to Reports</Link>
    </div>
  );
};

export default ReportView;
