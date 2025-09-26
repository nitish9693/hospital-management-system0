import { useState, useEffect } from "react";
import axios from "axios";

export default function GenerateBill() {
    const [patients, setPatients] = useState([]);
    const [selectedPatient, setSelectedPatient] = useState("");
    const [items, setItems] = useState([
        { description: "", quantity: 1, price: 0 }
    ]);

    useEffect(() => {
        const fetchPatients = async () => {
            try {
                const res = await axios.get("http://localhost:5000/api/patients");
                setPatients(res.data);
            } catch (err) {
                console.warn("Using dummy data");
                setPatients([
                    { id: 1, name: "John Doe" },
                    { id: 2, name: "Jane Smith" }
                ]);
            }
        };
        fetchPatients();
    }, []);

    const handleItemChange = (index, field, value) => {
        const newItems = [...items];
        newItems[index][field] = field === "description" ? value : Number(value);
        setItems(newItems);
    };

    const addItem = () => setItems([...items, { description: "", quantity: 1, price: 0 }]);
    const removeItem = (index) => setItems(items.filter((_, i) => i !== index));

    const totalAmount = items.reduce((acc, item) => acc + item.quantity * item.price, 0);

    const handleGenerateBill = () => {
        const billData = {
            patientId: selectedPatient,
            items,
            total: totalAmount,
            date: new Date().toISOString()
        };
        console.log("Generated Bill:", billData);
        alert("Bill generated successfully! Check console for details.");
        // Here you can send billData to backend API
        // axios.post("/api/billing", billData)
    };

    return (
        <div className="min-h-screen p-6 bg-gray-50 flex flex-col items-center">
            <h1 className="text-3xl font-bold mb-6">Generate Bill</h1>

            {/* Patient Select */}
            <div className="mb-6 w-full max-w-md">
                <label className="block text-gray-700 font-semibold mb-2">Select Patient</label>
                <select
                    className="w-full border px-4 py-2 rounded-lg shadow-sm"
                    value={selectedPatient}
                    onChange={(e) => setSelectedPatient(e.target.value)}
                >
                    <option value="">-- Choose Patient --</option>
                    {patients.map((p) => (
                        <option key={p.id} value={p.id}>
                            {p.name}
                        </option>
                    ))}
                </select>
            </div>

            {/* Bill Items */}
            <div className="w-full max-w-3xl">
                {items.map((item, index) => (
                    <div key={index} className="flex gap-2 mb-3 items-center">
                        <input
                            type="text"
                            placeholder="Description"
                            className="flex-2 border px-3 py-2 rounded-lg w-full"
                            value={item.description}
                            onChange={(e) => handleItemChange(index, "description", e.target.value)}
                        />
                        <input
                            type="number"
                            placeholder="Qty"
                            className="w-20 border px-3 py-2 rounded-lg"
                            value={item.quantity}
                            min={1}
                            onChange={(e) => handleItemChange(index, "quantity", e.target.value)}
                        />
                        <input
                            type="number"
                            placeholder="Price"
                            className="w-24 border px-3 py-2 rounded-lg"
                            value={item.price}
                            min={0}
                            onChange={(e) => handleItemChange(index, "price", e.target.value)}
                        />
                        <button
                            className="bg-red-500 text-white px-3 py-2 rounded-lg"
                            onClick={() => removeItem(index)}
                        >
                            Remove
                        </button>
                    </div>
                ))}
                <button
                    className="bg-green-500 text-white px-4 py-2 rounded-lg mb-4"
                    onClick={addItem}
                >
                    Add Item
                </button>
            </div>

            {/* Total & Generate */}
            <div className="w-full max-w-3xl flex justify-between items-center mt-4">
                <p className="text-xl font-semibold">Total: ₹{totalAmount}</p>
                <button
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg"
                    onClick={handleGenerateBill}
                    disabled={!selectedPatient || items.length === 0}
                >
                    Generate Bill
                </button>
            </div>
        </div>
    );
}
