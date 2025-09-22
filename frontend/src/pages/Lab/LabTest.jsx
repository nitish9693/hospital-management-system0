import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './LabTest.css';

const LabTest = () => {
  const [labTests, setLabTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchLabTests();
  }, []);

  const fetchLabTests = async () => {
    try {
      const res = await axios.get('/api/lab-tests');
      setLabTests(res.data);
    } catch (err) {
      setError('Failed to fetch lab tests.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p>Loading lab tests...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="lab-test-container">
      <h2>Lab Tests</h2>

      {labTests.length === 0 ? (
        <p>No lab tests found.</p>
      ) : (
        <table className="lab-test-table">
          <thead>
            <tr>
              <th>Patient Name</th>
              <th>Test Type</th>
              <th>Date</th>
              <th>Status</th>
              <th>Assigned To</th>
            </tr>
          </thead>
          <tbody>
            {labTests.map((test) => (
              <tr key={test.id}>
                <td>{test.patientName}</td>
                <td>{test.testType}</td>
                <td>{new Date(test.date).toLocaleDateString()}</td>
                <td className={test.status.toLowerCase()}>{test.status}</td>
                <td>{test.assignedTo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default LabTest;
