import React, { useState } from "react";

// function to add new test
  const handleAddTest = (newTest) => {
    setLabTests([...labTests, newTest]);
  };

export default function LabTestForm({ onAddTest }) {
  const [formData, setFormData] = useState({
    id: "",
    patientName: "",
    testName: "",
    category: "",
    doctor: "",
    dateRequested: "",
    dateCompleted: "",
    status: "Pending",
    result: "",
  });

  // handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.id || !formData.patientName || !formData.testName) {
      alert("Please fill required fields (ID, Patient, Test)");
      return;
    }
    onAddTest(formData);
    setFormData({
      id: "",
      patientName: "",
      testName: "",
      category: "",
      doctor: "",
      dateRequested: "",
      dateCompleted: "",
      status: "Pending",
      result: "",
    });
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-center">Add New Lab Test</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Test ID */}
        <div>
          <label className="block text-sm font-medium">Test ID *</label>
          <input
            type="text"
            name="id"
            value={formData.id}
            onChange={handleChange}
            className="mt-1 w-full p-2 border rounded-md"
            placeholder="LT001"
            required
          />
        </div>

        {/* Patient Name */}
        <div>
          <label className="block text-sm font-medium">Patient Name *</label>
          <input
            type="text"
            name="patientName"
            value={formData.patientName}
            onChange={handleChange}
            className="mt-1 w-full p-2 border rounded-md"
            placeholder="Ravi Kumar"
            required
          />
        </div>

        {/* Test Name */}
        <div>
          <label className="block text-sm font-medium">Test Name *</label>
          <input
            type="text"
            name="testName"
            value={formData.testName}
            onChange={handleChange}
            className="mt-1 w-full p-2 border rounded-md"
            placeholder="Complete Blood Count (CBC)"
            required
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium">Category</label>
          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="mt-1 w-full p-2 border rounded-md"
            placeholder="Hematology / Biochemistry"
          />
        </div>

        {/* Doctor Name */}
        <div>
          <label className="block text-sm font-medium">Doctor</label>
          <input
            type="text"
            name="doctor"
            value={formData.doctor}
            onChange={handleChange}
            className="mt-1 w-full p-2 border rounded-md"
            placeholder="Dr. Meera Sharma"
          />
        </div>

        {/* Dates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">Date Requested</label>
            <input
              type="date"
              name="dateRequested"
              value={formData.dateRequested}
              onChange={handleChange}
              className="mt-1 w-full p-2 border rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Date Completed</label>
            <input
              type="date"
              name="dateCompleted"
              value={formData.dateCompleted}
              onChange={handleChange}
              className="mt-1 w-full p-2 border rounded-md"
            />
          </div>
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm font-medium">Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="mt-1 w-full p-2 border rounded-md"
          >
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        {/* Result */}
        <div>
          <label className="block text-sm font-medium">Result</label>
          <input
            type="text"
            name="result"
            value={formData.result}
            onChange={handleChange}
            className="mt-1 w-full p-2 border rounded-md"
            placeholder="Normal / Abnormal / Negative"
          />
        </div>

        {/* Submit */}
        <div className="text-center">
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
          >
            Save Lab Test
          </button>
        </div>
      </form>
    </div>
  );
}
