import React, { useState } from "react";

const MedicalStoreForm = ({ addMedicine }) => {
  const [formData, setFormData] = useState({
    name: "",
    stock: "",
    expiry: "",
    status: "Available",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addMedicine(formData); // Pass data to parent
    setFormData({ name: "", stock: "", expiry: "", status: "Available" });
  };

  return (
    <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Medicine Name"
        value={formData.name}
        onChange={handleChange}
        className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
        required
      />
      <input
        type="number"
        name="stock"
        placeholder="Stock Quantity"
        value={formData.stock}
        onChange={handleChange}
        className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
        required
      />
      <input
        type="date"
        name="expiry"
        value={formData.expiry}
        onChange={handleChange}
        className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
        required
      />
      <select
        name="status"
        value={formData.status}
        onChange={handleChange}
        className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
      >
        <option>Available</option>
        <option>Low Stock</option>
        <option>Out of Stock</option>
      </select>
      <button
        type="submit"
        className="md:col-span-2 bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition"
      >
        Save Medicine
      </button>
    </form>
  );
};

export default MedicalStoreForm;
