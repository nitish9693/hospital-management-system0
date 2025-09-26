import { useState, useEffect } from "react";
import axios from "axios";
import { FaPills, FaPlus, FaEdit, FaTrash } from "react-icons/fa";

const loggedInUser = { role: "admin" };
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
        <div className="min-h-screen bg-gray-50 py-16 px-6 flex flex-col items-center">
            <div className="w-full max-w-7xl">
                {/* Header */}
                <div className="text-center mb-14">
                    <FaPills className="text-rose-600 text-6xl mx-auto mb-4" />
                    <h2 className="text-4xl font-bold text-gray-800">Pharmacy Management</h2>
                    <p className="text-gray-600 mt-2 text-lg">
                        Manage your medicines, stock, and pricing with ease
                    </p>
                </div>

                {/* --- Form Section --- */}
                <div className="bg-white shadow-md rounded-2xl p-8 mb-12 border border-gray-100">
                    <h3 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
                        {editingId ? "Update Medicine" : "Add New Medicine"}
                    </h3>
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                        <input
                            type="text"
                            placeholder="Medicine Name"
                            className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-rose-500"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                        <input
                            type="number"
                            placeholder="Quantity"
                            className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-rose-500"
                            value={formData.quantity}
                            onChange={(e) =>
                                setFormData({ ...formData, quantity: e.target.value })
                            }
                        />
                        <input
                            type="date"
                            className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-rose-500"
                            value={formData.expiry}
                            onChange={(e) =>
                                setFormData({ ...formData, expiry: e.target.value })
                            }
                        />
                        <input
                            type="number"
                            step="0.01"
                            placeholder="Price (₹)"
                            className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-rose-500"
                            value={formData.price}
                            onChange={(e) =>
                                setFormData({ ...formData, price: e.target.value })
                            }
                        />
                        <button
                            type="submit"
                            className="bg-rose-600 text-white rounded-lg px-4 py-3 hover:bg-rose-700 transition flex items-center justify-center gap-2"
                        >
                            <FaPlus /> {editingId ? "Update" : "Add"}
                        </button>
                    </form>
                </div>

                {/* --- Medicines Table --- */}
                <div className="bg-white shadow-md rounded-2xl p-8 border border-gray-100">
                    <h3 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
                        Medicines Inventory
                    </h3>
                    <div className="overflow-x-auto">
                        <table className="min-w-full text-sm md:text-base border border-gray-200 rounded-lg overflow-hidden">
                            <thead className="bg-rose-600 text-white">
                                <tr>
                                    <th className="py-3 px-4">ID</th>
                                    <th className="py-3 px-4">Name</th>
                                    <th className="py-3 px-4">Quantity</th>
                                    <th className="py-3 px-4">Expiry Date</th>
                                    <th className="py-3 px-4">Price (₹)</th>
                                    <th className="py-3 px-4">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="text-gray-700">
                                {medicines.map((medicine) => (
                                    <tr key={medicine.id} className="border-b hover:bg-gray-50">
                                        <td className="py-3 px-4">{medicine.id}</td>
                                        <td className="py-3 px-4">{medicine.name}</td>
                                        <td className="py-3 px-4">{medicine.quantity}</td>
                                        <td className="py-3 px-4">{medicine.expiry}</td>
                                        <td className="py-3 px-4">₹{medicine.price}</td>
                                        <td className="py-3 px-4 flex gap-2 flex-wrap">
                                            <button
                                                className="bg-yellow-500 text-white px-3 py-1 rounded-lg flex items-center gap-1 hover:bg-yellow-600 transition"
                                                onClick={() => handleEdit(medicine)}
                                            >
                                                <FaEdit /> Edit
                                            </button>
                                            {loggedInUser.role === "admin" && (
                                                <button
                                                    className="bg-red-500 text-white px-3 py-1 rounded-lg flex items-center gap-1 hover:bg-red-600 transition"
                                                    onClick={() => handleDelete(medicine.id)}
                                                >
                                                    <FaTrash /> Delete
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
