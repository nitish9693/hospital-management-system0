// src/pages/pharmacy/Orders.js
import { useState, useEffect } from "react";
import axios from "axios";
import Layout from "../../components/Layout";

const dummyApi = "https://jsonplaceholder.typicode.com/posts";

export default function Orders() {
    const [orders, setOrders] = useState([]);
    const [formData, setFormData] = useState({
        supplier: "",
        medicine: "",
        qty: "",
        status: "Pending",
    });

    useEffect(() => {
        const fetchOrders = async () => {
            const res = await axios.get(dummyApi);
            const data = res.data.slice(0, 5).map((item, i) => ({
                id: item.id,
                supplier: `Supplier ${i + 1}`,
                medicine: `Medicine ${i + 1}`,
                qty: Math.floor(Math.random() * 50),
                status: "Pending",
            }));
            setOrders(data);
        };
        fetchOrders();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        setOrders([...orders, { id: orders.length + 1, ...formData }]);
        setFormData({ supplier: "", medicine: "", qty: "", status: "Pending" });
    };

    const handleStatusChange = (id, newStatus) => {
        setOrders(
            orders.map((o) => (o.id === id ? { ...o, status: newStatus } : o))
        );
    };

    return (
        <Layout>
            <h2 className="text-2xl font-bold text-center mb-6">Pharmacy Orders</h2>
            <form
                onSubmit={handleSubmit}
                className="bg-white shadow-md rounded-lg p-4 mb-6"
            >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <input
                        type="text"
                        placeholder="Supplier Name"
                        className="border p-2 rounded"
                        value={formData.supplier}
                        onChange={(e) =>
                            setFormData({ ...formData, supplier: e.target.value })
                        }
                    />
                    <input
                        type="text"
                        placeholder="Medicine"
                        className="border p-2 rounded"
                        value={formData.medicine}
                        onChange={(e) =>
                            setFormData({ ...formData, medicine: e.target.value })
                        }
                    />
                    <input
                        type="number"
                        placeholder="Quantity"
                        className="border p-2 rounded"
                        value={formData.qty}
                        onChange={(e) => setFormData({ ...formData, qty: e.target.value })}
                    />
                    <button className="bg-blue-600 text-white px-4 rounded">
                        Place Order
                    </button>
                </div>
            </form>

            <table className="min-w-full bg-white shadow-md rounded">
                <thead className="bg-purple-600 text-white">
                    <tr>
                        <th className="p-2">ID</th>
                        <th className="p-2">Supplier</th>
                        <th className="p-2">Medicine</th>
                        <th className="p-2">Quantity</th>
                        <th className="p-2">Status</th>
                        <th className="p-2">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map((o) => (
                        <tr key={o.id} className="border-b">
                            <td className="p-2">{o.id}</td>
                            <td className="p-2">{o.supplier}</td>
                            <td className="p-2">{o.medicine}</td>
                            <td className="p-2">{o.qty}</td>
                            <td className="p-2">{o.status}</td>
                            <td className="p-2 flex gap-2">
                                <button
                                    className="bg-green-500 text-white px-2 py-1 rounded"
                                    onClick={() => handleStatusChange(o.id, "Completed")}
                                >
                                    Complete
                                </button>
                                <button
                                    className="bg-red-500 text-white px-2 py-1 rounded"
                                    onClick={() => handleStatusChange(o.id, "Cancelled")}
                                >
                                    Cancel
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </Layout>
    );
}
