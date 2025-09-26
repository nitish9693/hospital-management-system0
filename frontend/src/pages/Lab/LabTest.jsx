import React, { useEffect, useState } from "react";
import axios from "axios";
import LabTestForm from "./LabTestForm";

const LabTest = () => {
  const [labTests, setLabTests] = useState([]);
  const [editingTest, setEditingTest] = useState(null);

  // Fetch lab tests from backend
  useEffect(() => {
    fetchLabTests();
  }, []);

  const fetchLabTests = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/labtests");
      setLabTests(res.data);
    } catch (error) {
      console.error("Error fetching lab tests:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/labtests/${id}`);
      fetchLabTests();
    } catch (error) {
      console.error("Error deleting lab test:", error);
    }
  };

  const handleEdit = (test) => {
    setEditingTest(test);
  };

  const handleFormSubmit = () => {
    setEditingTest(null);
    fetchLabTests();
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Lab Tests</h1>

      {/* Lab Test Form */}
      <LabTestForm
        onFormSubmit={handleFormSubmit}
        editingTest={editingTest}
      />

      {/* List of Lab Tests */}
      <ul className="mt-6">
        {labTests.map((test) => (
          <li
            key={test._id}
            className="flex justify-between items-center border p-3 mb-2 rounded-lg"
          >
            <div>
              <p className="font-semibold">{test.testName}</p>
              <p>Cost: ₹{test.cost}</p>
              <p>Category: {test.category}</p>
            </div>
            <div>
              <button
                className="bg-blue-500 text-white px-3 py-1 rounded mr-2"
                onClick={() => handleEdit(test)}
              >
                Edit
              </button>
              <button
                className="bg-red-500 text-white px-3 py-1 rounded"
                onClick={() => handleDelete(test._id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LabTest;
