// components/LabTestForm.jsx

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './LabTestForm.css';

const LabTestForm = ({ testToEdit, onSubmitSuccess }) => {
  const [formData, setFormData] = useState({
    patientName: '',
    testType: '',
    date: '',
    status: 'Pending',
    assignedTo: ''
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Pre-fill form if editing
  useEffect(() => {
    if (testToEdit) {
      setFormData({
        patientName: testToEdit.patientName || '',
        testType: testToEdit.testType || '',
        date: testToEdit.date?.substring(0, 10) || '',
        status: testToEdit.status || 'Pending',
        assignedTo: testToEdit.assignedTo || ''
      });
    }
  }, [testToEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.patientName || !formData.testType || !formData.date) {
      setError('Please fill in all required fields.');
      return;
    }

    try {
      if (testToEdit) {
        // Update existing test
        await axios.put(`/api/lab-tests/${testToEdit.id}`, formData);
        setSuccess('Lab test updated successfully.');
      } else {
        // Add new test
        await axios.post('/api/lab-tests', formData);
        setSuccess('Lab test added successfully.');
        setFormData({
          patientName: '',
          testType: '',
          date: '',
          status: 'Pending',
          assignedTo: ''
        });
      }

      if (onSubmitSuccess) onSubmitSuccess();
    } catch (err) {
      setError('Something went wrong while submitting the form.');
    }
  };

  return (
    <div className="lab-test-form">
      <h2>{testToEdit ? 'Edit Lab Test' : 'Add Lab Test'}</h2>

      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}

      <form onSubmit={handleSubmit}>
        <label>Patient Name *</label>
        <input
          type="text"
          name="patientName"
          value={formData.patientName}
          onChange={handleChange}
          required
        />

        <label>Test Type *</label>
        <input
          type="text"
          name="testType"
          value={formData.testType}
          onChange={handleChange}
          required
        />

        <label>Date *</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <label>Status</label>
        <select name="status" value={formData.status} onChange={handleChange}>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>

        <label>Assigned To</label>
        <input
          type="text"
          name="assignedTo"
          value={formData.assignedTo}
          onChange={handleChange}
        />

        <button type="submit">{testToEdit ? 'Update Test' : 'Add Test'}</button>
      </form>
    </div>
  );
};

export default LabTestForm;
