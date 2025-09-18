import { useState, useEffect } from "react";
import axios from "axios";

const dummyApi = "https://jsonplaceholder.typicode.com/users";

export default function PatientManagement() {
    const [patients, setPatients] = useState([]);
    const [filteredPatients, setFilteredPatients] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [editingPatient, setEditingPatient] = useState(null); // patient being edited
    const [editForm, setEditForm] = useState({
        name: "",
        age: "",
        gender: "",
        contact: "",
        address: "",
    });

    useEffect(() => {
        const fetchPatients = async () => {
            try {
                const res = await axios.get(dummyApi);
                const data = res.data.slice(0, 10).map((p, i) => ({
                    id: p.id,
                    name: p.name,
                    age: 20 + i,
                    gender: i % 2 === 0 ? "Male" : "Female",
                    contact: "9876543210",
                    address: p.address?.street || "Unknown",
                }));
                setPatients(data);
                setFilteredPatients(data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchPatients();
    }, []);

    const handleSearch = () => {
        const result = patients.filter(
            (p) =>
                p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                p.id.toString() === searchTerm
        );
        setFilteredPatients(result);
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            handleSearch();
        }
    };

    const handleDelete = (id) => {
        const updated = patients.filter((p) => p.id !== id);
        setPatients(updated);
        setFilteredPatients(updated);
        // If editing patient deleted, close modal if open
        if (editingPatient?.id === id) {
            setEditingPatient(null);
        }
    };

    const handleViewReport = (id) => {
        alert(`Navigate to report page for patient ID: ${id}`);
    };

    const openEditModal = async (id) => {
        try {
            // simulate fetch by id from backend, here using local patients
            const patient = patients.find((p) => p.id === id);
            if (patient) {
                // In real app, you might fetch more detailed data from backend
                setEditingPatient(patient);
                setEditForm({
                    name: patient.name,
                    age: patient.age,
                    gender: patient.gender,
                    contact: patient.contact,
                    address: patient.address,
                });
            }
        } catch (err) {
            console.error("Failed to fetch patient details:", err);
            alert("Failed to fetch patient details.");
        }
    };

    const handleEditChange = (e) => {
        const { name, value } = e.target;
        setEditForm((prev) => ({ ...prev, [name]: value }));
    };

    const saveEdit = () => {
        if (
            !editForm.name ||
            !editForm.age ||
            !editForm.gender ||
            !editForm.contact
        ) {
            alert("Please fill all required fields");
            return;
        }
        const updatedPatients = patients.map((p) =>
            p.id === editingPatient.id ? { ...p, ...editForm, age: Number(editForm.age) } : p
        );
        setPatients(updatedPatients);
        setFilteredPatients(updatedPatients);
        setEditingPatient(null);
    };

    const closeModal = () => {
        setEditingPatient(null);
    };

    return (
        <div className="max-w-6xl mx-auto p-6">
            <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
                Patient Management
            </h2>

            {/* Search Section */}
            <div className="mb-6 flex flex-col md:flex-row items-center gap-3 justify-between">
                <div className="flex w-full md:w-1/2 gap-2">
                    <input
                        type="text"
                        placeholder="Search by ID or Name"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="flex-grow px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                    <button
                        onClick={handleSearch}
                        className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition"
                    >
                        Search
                    </button>
                </div>

                <span className="text-gray-500 text-sm">
                    Showing {filteredPatients.length} of {patients.length} patients
                </span>
            </div>

            {/* Table */}
            <div className="overflow-x-auto shadow-md rounded-lg">
                <table className="min-w-full bg-white">
                    <thead className="bg-red-600 text-white">
                        <tr>
                            <th className="p-3 text-left">ID</th>
                            <th className="p-3 text-left">Name</th>
                            <th className="p-3 text-left">Age</th>
                            <th className="p-3 text-left">Gender</th>
                            <th className="p-3 text-left">Contact</th>
                            <th className="p-3 text-left">Address</th>
                            <th className="p-3 text-left">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredPatients.map((p) => (
                            <tr key={p.id} className="border-b hover:bg-gray-50">
                                <td className="p-3">{p.id}</td>
                                <td className="p-3">{p.name}</td>
                                <td className="p-3">{p.age}</td>
                                <td className="p-3">{p.gender}</td>
                                <td className="p-3">{p.contact}</td>
                                <td className="p-3">{p.address}</td>
                                <td className="p-3 flex gap-2">
                                    <button
                                        onClick={() => openEditModal(p.id)}
                                        className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(p.id)}
                                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                                    >
                                        Delete
                                    </button>
                                    <button
                                        onClick={() => handleViewReport(p.id)}
                                        className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                                    >
                                        View Report
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {filteredPatients.length === 0 && (
                            <tr>
                                <td colSpan="7" className="text-center py-6 text-gray-500">
                                    No matching patients found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Edit Modal */}
            {editingPatient && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg">
                        <h3 className="text-xl font-semibold mb-4">Edit Patient</h3>
                        <div className="space-y-4">
                            <input
                                type="text"
                                name="name"
                                placeholder="Name"
                                value={editForm.name}
                                onChange={handleEditChange}
                                className="w-full p-2 border rounded"
                            />
                            <input
                                type="number"
                                name="age"
                                placeholder="Age"
                                value={editForm.age}
                                onChange={handleEditChange}
                                className="w-full p-2 border rounded"
                            />
                            <select
                                name="gender"
                                value={editForm.gender}
                                onChange={handleEditChange}
                                className="w-full p-2 border rounded"
                            >
                                <option value="">Select Gender</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                            <input
                                type="text"
                                name="contact"
                                placeholder="Contact"
                                value={editForm.contact}
                                onChange={handleEditChange}
                                className="w-full p-2 border rounded"
                            />
                            <input
                                type="text"
                                name="address"
                                placeholder="Address"
                                value={editForm.address}
                                onChange={handleEditChange}
                                className="w-full p-2 border rounded"
                            />
                        </div>
                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                onClick={closeModal}
                                className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={saveEdit}
                                className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700"
                            >
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
