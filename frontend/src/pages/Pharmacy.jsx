// src/pages/Pharmacy.js
import { useState, useEffect } from "react";
import axios from "axios";
import Layout from "../components/Layout";

// Dummy logged-in user role (can be 'admin', 'pharmacist', 'doctor', 'patient')
const loggedInUser = { role: "admin" };

// Dummy API
const dummyApi = "https://jsonplaceholder.typicode.com/posts";

export default function Pharmacy() {
    const [medicines, setMedicines] = useState([]);
    const [formData, setFormData] = useState({
        name: "",
        quantity: "",
        expiry: "",
        price: "",
    });
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        const fetchMedicines = async () => {
            try {
                const res = await axios.get(dummyApi);
                const data = res.data.slice(0, 5).map((item, index) => ({
                    id: item.id,
                    name: `Medicine ${index + 1}`,
                    quantity: Math.floor(Math.random() * 50) + 1,
                    expiry: `2025-12-${index + 1}`,
                    price: (Math.random() * 500).toFixed(2),
                }));
                setMedicines(data);
            } catch (err) {
                console.log(err);
            }
        };
        fetchMedicines();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.quantity || !formData.expiry || !formData.price) {
            return alert("All fields are required");
        }

        if (editingId) {
            const updated = medicines.map((m) =>
                m.id === editingId ? { ...m, ...formData } : m
            );
            setMedicines(updated);
            setEditingId(null);
        } else {
            const newMedicine = {
                id: medicines.length + 1,
                ...formData,
            };
            setMedicines([...medicines, newMedicine]);
        }

        setFormData({ name: "", quantity: "", expiry: "", price: "" });
    };

    const handleEdit = (medicine) => {
        if (loggedInUser.role === "patient") return alert("Patients cannot edit medicines");
        setEditingId(medicine.id);
        setFormData({
            name: medicine.name,
            quantity: medicine.quantity,
            expiry: medicine.expiry,
            price: medicine.price,
        });
    };

    const handleDelete = (id) => {
        if (loggedInUser.role !== "admin") return alert("Only admin can delete medicines");
        setMedicines(medicines.filter((m) => m.id !== id));
    };

    return (
        <Layout>
            <div className="max-w-6xl mx-auto p-4 md:p-6">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center text-gray-800">
                    Pharmacy
                </h2>

                {/* Medicine Form */}
                <form
                    onSubmit={handleSubmit}
                    className="bg-white shadow-md rounded-lg p-4 md:p-6 mb-6"
                >
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
                        <input
                            type="text"
                            placeholder="Medicine Name"
                            className="border border-gray-300 rounded-lg p-2"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                        <input
                            type="number"
                            placeholder="Quantity"
                            className="border border-gray-300 rounded-lg p-2"
                            value={formData.quantity}
                            onChange={(e) =>
                                setFormData({ ...formData, quantity: e.target.value })
                            }
                        />
                        <input
                            type="date"
                            className="border border-gray-300 rounded-lg p-2"
                            value={formData.expiry}
                            onChange={(e) =>
                                setFormData({ ...formData, expiry: e.target.value })
                            }
                        />
                        <input
                            type="number"
                            step="0.01"
                            placeholder="Price (₹)"
                            className="border border-gray-300 rounded-lg p-2"
                            value={formData.price}
                            onChange={(e) =>
                                setFormData({ ...formData, price: e.target.value })
                            }
                        />
                        <button
                            type="submit"
                            className="bg-blue-600 text-white rounded-lg px-4 py-2 hover:bg-blue-700 transition"
                        >
                            {editingId ? "Update" : "Add"} Medicine
                        </button>
                    </div>
                </form>

                {/* Medicine List */}
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white shadow-md rounded-lg">
                        <thead className="bg-green-600 text-white text-sm sm:text-base">
                            <tr>
                                <th className="py-2 px-3">ID</th>
                                <th className="py-2 px-3">Name</th>
                                <th className="py-2 px-3">Quantity</th>
                                <th className="py-2 px-3">Expiry Date</th>
                                <th className="py-2 px-3">Price (₹)</th>
                                <th className="py-2 px-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="text-gray-700 text-sm sm:text-base">
                            {medicines.map((medicine) => (
                                <tr key={medicine.id} className="border-b hover:bg-gray-100">
                                    <td className="py-2 px-3">{medicine.id}</td>
                                    <td className="py-2 px-3">{medicine.name}</td>
                                    <td className="py-2 px-3">{medicine.quantity}</td>
                                    <td className="py-2 px-3">{medicine.expiry}</td>
                                    <td className="py-2 px-3">₹{medicine.price}</td>
                                    <td className="py-2 px-3 flex gap-2">
                                        <button
                                            className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500 transition"
                                            onClick={() => handleEdit(medicine)}
                                        >
                                            Edit
                                        </button>
                                        {loggedInUser.role === "admin" && (
                                            <button
                                                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                                                onClick={() => handleDelete(medicine.id)}
                                            >
                                                Delete
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </Layout>
    );
}
