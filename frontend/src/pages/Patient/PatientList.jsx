import { useState, useEffect } from "react";
import axios from "axios";
import Layout from "../../components/Layout";

// Dummy API URL
const dummyApi = "https://jsonplaceholder.typicode.com/users";

export default function PatientManagement() {
    const [patients, setPatients] = useState([]);
    const [formData, setFormData] = useState({
        name: "",
        age: "",
        gender: "",
        contact: "",
        address: "",
    });
    const [editingId, setEditingId] = useState(null);

    // Fetch dummy patients from API
    useEffect(() => {
        const fetchPatients = async () => {
            try {
                const res = await axios.get(dummyApi);
                const data = res.data.slice(0, 5).map((p, i) => ({
                    id: p.id,
                    name: p.name,
                    age: 20 + i,
                    gender: i % 2 === 0 ? "Male" : "Female",
                    contact: "9876543210",
                    address: p.address?.street || "Unknown",
                }));
                setPatients(data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchPatients();
    }, []);

    // Handle Add/Update
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.age || !formData.gender || !formData.contact) {
            return alert("All fields are required");
        }

        if (editingId) {
            setPatients(
                patients.map((p) => (p.id === editingId ? { ...p, ...formData } : p))
            );
            setEditingId(null);
        } else {
            setPatients([...patients, { id: Date.now(), ...formData }]);
        }

        setFormData({ name: "", age: "", gender: "", contact: "", address: "" });
    };

    // Edit patient
    const handleEdit = (patient) => {
        setEditingId(patient.id);
        setFormData(patient);
    };

    // Delete patient
    const handleDelete = (id) => {
        setPatients(patients.filter((p) => p.id !== id));
    };

    return (
        <Layout>
            <div className="max-w-6xl mx-auto p-6">
                <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
                    Patient Management
                </h2>

                {/* Patient Form */}
                <form
                    onSubmit={handleSubmit}
                    className="bg-white shadow-md rounded-lg p-6 mb-6"
                >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <input
                            type="text"
                            placeholder="Full Name"
                            className="border p-2 rounded"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                        <input
                            type="number"
                            placeholder="Age"
                            className="border p-2 rounded"
                            value={formData.age}
                            onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                        />
                        <select
                            className="border p-2 rounded"
                            value={formData.gender}
                            onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                        >
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                        </select>
                        <input
                            type="text"
                            placeholder="Contact Number"
                            className="border p-2 rounded"
                            value={formData.contact}
                            onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                        />
                        <input
                            type="text"
                            placeholder="Address"
                            className="border p-2 rounded"
                            value={formData.address}
                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        />
                        <button className="bg-blue-600 text-white px-4 py-2 rounded">
                            {editingId ? "Update" : "Add"} Patient
                        </button>
                    </div>
                </form>

                {/* Patient List */}
                <div className="overflow-x-auto shadow-md rounded-lg">
                    <table className="min-w-full bg-white">
                        <thead className="bg-blue-600 text-white">
                            <tr>
                                <th className="p-2">ID</th>
                                <th className="p-2">Name</th>
                                <th className="p-2">Age</th>
                                <th className="p-2">Gender</th>
                                <th className="p-2">Contact</th>
                                <th className="p-2">Address</th>
                                <th className="p-2">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {patients.map((p) => (
                                <tr key={p.id} className="border-b hover:bg-gray-100">
                                    <td className="p-2">{p.id}</td>
                                    <td className="p-2">{p.name}</td>
                                    <td className="p-2">{p.age}</td>
                                    <td className="p-2">{p.gender}</td>
                                    <td className="p-2">{p.contact}</td>
                                    <td className="p-2">{p.address}</td>
                                    <td className="p-2 flex gap-2">
                                        <button
                                            onClick={() => handleEdit(p)}
                                            className="bg-yellow-500 text-white px-2 py-1 rounded"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(p.id)}
                                            className="bg-red-500 text-white px-2 py-1 rounded"
                                        >
                                            Delete
                                        </button>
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
