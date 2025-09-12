// src/pages/pharmacy/Inventory.js
import { useState, useEffect } from "react";
import axios from "axios";
import Layout from "../../components/Layout";

const dummyApi = "https://jsonplaceholder.typicode.com/posts";

export default function Inventory() {
    const [inventory, setInventory] = useState([]);
    const [formData, setFormData] = useState({ name: "", stock: "", expiry: "" });
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        const fetchInventory = async () => {
            const res = await axios.get(dummyApi);
            const data = res.data.slice(0, 5).map((item, i) => ({
                id: item.id,
                name: `Medicine ${i + 1}`,
                stock: Math.floor(Math.random() * 100),
                expiry: `2025-12-${i + 1}`,
            }));
            setInventory(data);
        };
        fetchInventory();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.stock || !formData.expiry)
            return alert("All fields required");

        if (editingId) {
            setInventory(
                inventory.map((m) =>
                    m.id === editingId ? { ...m, ...formData } : m
                )
            );
            setEditingId(null);
        } else {
            setInventory([
                ...inventory,
                { id: inventory.length + 1, ...formData },
            ]);
        }
        setFormData({ name: "", stock: "", expiry: "" });
    };

    const handleEdit = (med) => {
        setEditingId(med.id);
        setFormData({ name: med.name, stock: med.stock, expiry: med.expiry });
    };

    const handleDelete = (id) => {
        setInventory(inventory.filter((m) => m.id !== id));
    };

    return (
        <Layout>
            <h2 className="text-2xl font-bold text-center mb-6">Pharmacy Inventory</h2>
            <form
                onSubmit={handleSubmit}
                className="bg-white shadow-md rounded-lg p-4 mb-6"
            >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <input
                        type="text"
                        placeholder="Medicine Name"
                        className="border p-2 rounded"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                    <input
                        type="number"
                        placeholder="Stock"
                        className="border p-2 rounded"
                        value={formData.stock}
                        onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    />
                    <input
                        type="date"
                        className="border p-2 rounded"
                        value={formData.expiry}
                        onChange={(e) =>
                            setFormData({ ...formData, expiry: e.target.value })
                        }
                    />
                    <button className="bg-blue-600 text-white rounded px-4">
                        {editingId ? "Update" : "Add"}
                    </button>
                </div>
            </form>

            <table className="min-w-full bg-white shadow-md rounded">
                <thead className="bg-blue-600 text-white">
                    <tr>
                        <th className="p-2">ID</th>
                        <th className="p-2">Medicine</th>
                        <th className="p-2">Stock</th>
                        <th className="p-2">Expiry</th>
                        <th className="p-2">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {inventory.map((m) => (
                        <tr key={m.id} className="border-b">
                            <td className="p-2">{m.id}</td>
                            <td className="p-2">{m.name}</td>
                            <td className="p-2">{m.stock}</td>
                            <td className="p-2">{m.expiry}</td>
                            <td className="p-2 flex gap-2">
                                <button
                                    onClick={() => handleEdit(m)}
                                    className="bg-yellow-500 text-white px-2 py-1 rounded"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(m.id)}
                                    className="bg-red-500 text-white px-2 py-1 rounded"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </Layout>
    );
}
