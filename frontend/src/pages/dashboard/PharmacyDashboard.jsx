import React, { useState } from "react";

const PharmacyDashboard = () => {
  const [medicines, setMedicines] = useState([
    { id: 1, name: "Paracetamol", stock: 50, expiry: "2026-01-01", price: 10 },
    { id: 2, name: "Amoxicillin", stock: 5, expiry: "2025-05-20", price: 25 },
    { id: 3, name: "Cough Syrup", stock: 20, expiry: "2025-10-10", price: 50 },
  ]);

  const [search, setSearch] = useState("");
  const [newMedicine, setNewMedicine] = useState({
    name: "",
    stock: "",
    expiry: "",
    price: "",
  });

  const handleAddMedicine = (e) => {
    e.preventDefault();
    if (!newMedicine.name || !newMedicine.stock || !newMedicine.expiry || !newMedicine.price) {
      alert("Please fill all fields");
      return;
    }

    const newItem = {
      id: medicines.length + 1,
      ...newMedicine,
      stock: parseInt(newMedicine.stock),
      price: parseFloat(newMedicine.price),
    };

    setMedicines([...medicines, newItem]);
    setNewMedicine({ name: "", stock: "", expiry: "", price: "" });
  };

  const handleDeleteMedicine = (id) => {
    if (window.confirm("Are you sure you want to delete this medicine?")) {
      setMedicines(medicines.filter((m) => m.id !== id));
    }
  };

  const filteredMedicines = medicines.filter((med) =>
    med.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalMedicines = medicines.length;
  const lowStockCount = medicines.filter((m) => m.stock < 10).length;
  const expiredCount = medicines.filter((m) => new Date(m.expiry) < new Date()).length;

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">💊 Pharmacy Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white shadow rounded-lg p-6 text-center">
          <h2 className="text-lg text-gray-600">Total Medicines</h2>
          <p className="text-2xl font-bold text-blue-600">{totalMedicines}</p>
        </div>
        <div className="bg-white shadow rounded-lg p-6 text-center">
          <h2 className="text-lg text-gray-600">Low Stock</h2>
          <p className="text-2xl font-bold text-red-600">{lowStockCount}</p>
        </div>
        <div className="bg-white shadow rounded-lg p-6 text-center">
          <h2 className="text-lg text-gray-600">Expired</h2>
          <p className="text-2xl font-bold text-yellow-600">{expiredCount}</p>
        </div>
      </div>

      <input
        type="text"
        placeholder="Search medicine..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-3 border rounded-lg mb-6 shadow-sm"
      />

      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-700 mb-2">⚠️ Low Stock Alerts</h2>
        <div className="bg-white shadow rounded-lg p-4">
          {lowStockCount === 0 ? (
            <p className="text-green-600">All medicines in stock ✅</p>
          ) : (
            medicines
              .filter((m) => m.stock < 10)
              .map((m) => (
                <p key={m.id} className="text-red-600 font-medium">
                  {m.name} is running low (Stock: {m.stock})
                </p>
              ))
          )}
        </div>
      </div>

      <h2 className="text-xl font-semibold text-gray-700 mb-2">📋 Medicine List</h2>
      <div className="overflow-x-auto bg-white shadow rounded-lg">
        <table className="min-w-full text-sm text-center">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="py-3 px-4">Name</th>
              <th className="py-3 px-4">Stock</th>
              <th className="py-3 px-4">Expiry</th>
              <th className="py-3 px-4">Price</th>
              <th className="py-3 px-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredMedicines.map((m) => (
              <tr key={m.id} className="border-b hover:bg-gray-50">
                <td className="py-2 px-4">{m.name}</td>
                <td className="py-2 px-4">{m.stock}</td>
                <td className="py-2 px-4">{m.expiry}</td>
                <td className="py-2 px-4">₹{m.price}</td>
                <td className="py-2 px-4">
                  <button
                    onClick={() => handleDeleteMedicine(m.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-10 bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">➕ Add New Medicine</h2>
        <form onSubmit={handleAddMedicine} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Medicine Name"
            value={newMedicine.name}
            onChange={(e) => setNewMedicine({ ...newMedicine, name: e.target.value })}
            className="p-3 border rounded-lg"
          />
          <input
            type="number"
            placeholder="Stock"
            value={newMedicine.stock}
            onChange={(e) => setNewMedicine({ ...newMedicine, stock: e.target.value })}
            className="p-3 border rounded-lg"
          />
          <input
            type="date"
            value={newMedicine.expiry}
            onChange={(e) => setNewMedicine({ ...newMedicine, expiry: e.target.value })}
            className="p-3 border rounded-lg"
          />
          <input
            type="number"
            placeholder="Price"
            value={newMedicine.price}
            onChange={(e) => setNewMedicine({ ...newMedicine, price: e.target.value })}
            className="p-3 border rounded-lg"
          />
          <button
            type="submit"
            className="col-span-1 md:col-span-2 bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition"
          >
            Add Medicine
          </button>
        </form>
      </div>
    </div>
  );
};

export default PharmacyDashboard;
