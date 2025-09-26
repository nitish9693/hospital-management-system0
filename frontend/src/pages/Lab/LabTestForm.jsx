import React, { useEffect, useState } from "react";
import axios from "axios";

const LabTestForm = ({ onFormSubmit, editingTest }) => {
  const [formData, setFormData] = useState({
    testName: "",
    cost: "",
    category: "",
  });

  useEffect(() => {
    if (editingTest) {
      setFormData(editingTest);
    } else {
      setFormData({ testName: "", cost: "", category: "" });
    }
  }, [editingTest]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingTest) {
        await axios.put(
          `http://localhost:5000/api/labtests/${editingTest._id}`,
          formData
        );
      } else {
        await axios.post("http://localhost:5000/api/labtests", formData);
      }
      onFormSubmit();
      setFormData({ testName: "", cost: "", category: "" });
    } catch (error) {
      console.error("Error saving lab test:", error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-100 p-4 rounded-lg shadow-md"
    >
      <h2 className="text-lg font-semibold mb-3">
        {editingTest ? "Edit Lab Test" : "Add Lab Test"}
      </h2>

      <input
        type="text"
        name="testName"
        placeholder="Test Name"
        value={formData.testName}
        onChange={handleChange}
        required
        className="w-full p-2 mb-3 border rounded"
      />

      <input
        type="number"
        name="cost"
        placeholder="Cost"
        value={formData.cost}
        onChange={handleChange}
        required
        className="w-full p-2 mb-3 border rounded"
      />

      <input
        type="text"
        name="category"
        placeholder="Category (e.g., Blood, Urine, Imaging)"
        value={formData.category}
        onChange={handleChange}
        required
        className="w-full p-2 mb-3 border rounded"
      />

      <button
        type="submit"
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        {editingTest ? "Update" : "Add"}
      </button>
    </form>
  );
};

export default LabTestForm;
