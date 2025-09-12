// src/pages/pharmacy/Billing.js
import { useState } from "react";
import Layout from "../../components/Layout";

export default function Billing() {
    const [patient, setPatient] = useState("");
    const [medicine, setMedicine] = useState("");
    const [price, setPrice] = useState("");
    const [quantity, setQuantity] = useState("");
    const [bills, setBills] = useState([]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const total = price * quantity;
        setBills([
            ...bills,
            { id: bills.length + 1, patient, medicine, price, quantity, total },
        ]);
        setPatient("");
        setMedicine("");
        setPrice("");
        setQuantity("");
    };

    return (
        <Layout>
            <h2 className="text-2xl font-bold text-center mb-6">Pharmacy Billing</h2>
            <form
                onSubmit={handleSubmit}
                className="bg-white shadow-md rounded-lg p-4 mb-6"
            >
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    <input
                        type="text"
                        placeholder="Patient Name"
                        className="border p-2 rounded"
                        value={patient}
                        onChange={(e) => setPatient(e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Medicine"
                        className="border p-2 rounded"
                        value={medicine}
                        onChange={(e) => setMedicine(e.target.value)}
                    />
                    <input
                        type="number"
                        placeholder="Price"
                        className="border p-2 rounded"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                    />
                    <input
                        type="number"
                        placeholder="Quantity"
                        className="border p-2 rounded"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                    />
                    <button className="bg-green-600 text-white px-4 rounded">
                        Generate Bill
                    </button>
                </div>
            </form>

            <table className="min-w-full bg-white shadow-md rounded">
                <thead className="bg-green-600 text-white">
                    <tr>
                        <th className="p-2">ID</th>
                        <th className="p-2">Patient</th>
                        <th className="p-2">Medicine</th>
                        <th className="p-2">Price</th>
                        <th className="p-2">Quantity</th>
                        <th className="p-2">Total</th>
                    </tr>
                </thead>
                <tbody>
                    {bills.map((b) => (
                        <tr key={b.id} className="border-b">
                            <td className="p-2">{b.id}</td>
                            <td className="p-2">{b.patient}</td>
                            <td className="p-2">{b.medicine}</td>
                            <td className="p-2">₹{b.price}</td>
                            <td className="p-2">{b.quantity}</td>
                            <td className="p-2">₹{b.total}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </Layout>
    );
}
