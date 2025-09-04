import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaUserInjured, FaUserMd, FaClipboardList, FaMoneyBill, FaHospital, FaEdit } from "react-icons/fa";

// Stat Card Component
const StatCard = ({ icon: Icon, title, value }) => (
    <div className="flex items-center gap-4 p-5 bg-white dark:bg-gray-800 rounded-2xl shadow hover:shadow-md w-full">
        <div className="text-4xl text-blue-500"><Icon /></div>
        <div>
            <p className="text-gray-500">{title}</p>
            <h2 className="text-2xl font-bold">{value}</h2>
        </div>
    </div>
);

// Editable Table Component
const EditableTable = ({ apiEndpoint, columns, title }) => {
    const [data, setData] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({});

    // Fetch data from backend
    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const res = await axios.get(apiEndpoint);
            setData(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    // Start editing a row
    const handleEditClick = (row) => {
        setEditingId(row.id);
        setFormData({ ...row });
    };

    // Handle input change
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    // Save changes
    const handleSaveClick = async () => {
        try {
            await axios.put(`${apiEndpoint}/${editingId}`, formData);
            setData(data.map((row) => (row.id === editingId ? formData : row)));
            setEditingId(null);
        } catch (err) {
            console.error(err);
            alert("Failed to update data!");
        }
    };

    return (
        <div className="bg-white dark:bg-gray-800 shadow-md rounded-2xl p-5 mb-8">
            <h3 className="text-xl font-bold mb-4 text-gray-700 dark:text-gray-200">{title}</h3>
            <div className="overflow-x-auto">
                <table className="min-w-full table-auto text-gray-700 dark:text-gray-200">
                    <thead>
                        <tr className="bg-gray-200 dark:bg-gray-700">
                            {columns.map((col, idx) => (
                                <th key={idx} className="px-4 py-2">{col.label}</th>
                            ))}
                            <th className="px-4 py-2">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row) => (
                            <tr key={row.id} className="border-b border-gray-200 dark:border-gray-700">
                                {columns.map((col) => (
                                    <td key={col.name} className="px-4 py-2">
                                        {editingId === row.id ? (
                                            <input
                                                type="text"
                                                name={col.name}
                                                value={formData[col.name]}
                                                onChange={handleInputChange}
                                                className="border rounded px-2 py-1 w-full"
                                            />
                                        ) : (
                                            row[col.name]
                                        )}
                                    </td>
                                ))}
                                <td className="px-4 py-2">
                                    {editingId === row.id ? (
                                        <button
                                            onClick={handleSaveClick}
                                            className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                                        >
                                            Save
                                        </button>
                                    ) : (
                                        <button
                                            onClick={() => handleEditClick(row)}
                                            className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 flex items-center gap-1"
                                        >
                                            <FaEdit /> Edit
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// Main Admin Dashboard
const AdminDashboard = () => {
    const stats = [
        { title: "Total Patients", value: 1200, icon: FaUserInjured },
        { title: "Total Doctors", value: 75, icon: FaUserMd },
        { title: "Appointments Today", value: 42, icon: FaClipboardList },
        { title: "Revenue Today", value: "$12,500", icon: FaMoneyBill },
        { title: "Available Beds", value: 25, icon: FaHospital },
    ];

    const patientsColumns = [
        { name: "name", label: "Name" },
        { name: "age", label: "Age" },
        { name: "department", label: "Department" },
        { name: "status", label: "Status" },
    ];

    const doctorsColumns = [
        { name: "name", label: "Name" },
        { name: "specialization", label: "Specialization" },
        { name: "experience", label: "Experience (Years)" },
        { name: "status", label: "Status" },
    ];

    const appointmentsColumns = [
        { name: "patient", label: "Patient" },
        { name: "doctor", label: "Doctor" },
        { name: "date", label: "Date" },
        { name: "status", label: "Status" },
    ];

    const financeColumns = [
        { name: "description", label: "Description" },
        { name: "amount", label: "Amount" },
        { name: "type", label: "Type" },
        { name: "date", label: "Date" },
    ];

    return (
        <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
            {/* Sidebar */}
            <aside className="w-64 bg-white dark:bg-gray-800 shadow-md p-5">
                <h1 className="text-2xl font-bold text-blue-500 mb-8">HMS Admin</h1>
                <ul className="space-y-4 text-gray-700 dark:text-gray-300">
                    {["Dashboard", "Patients", "Doctors", "Appointments", "Finance", "Inventory", "Reports", "Settings"].map((item, idx) => (
                        <li key={idx} className="hover:text-blue-500 cursor-pointer">{item}</li>
                    ))}
                </ul>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8">
                <h2 className="text-3xl font-bold mb-6 text-gray-700 dark:text-gray-200">Dashboard</h2>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    {stats.map((stat, idx) => (
                        <StatCard key={idx} title={stat.title} value={stat.value} icon={stat.icon} />
                    ))}
                </div>

                {/* Editable Tables */}
                <EditableTable apiEndpoint="http://localhost:5000/api/patients" columns={patientsColumns} title="Patients" />
                <EditableTable apiEndpoint="http://localhost:5000/api/doctors" columns={doctorsColumns} title="Doctors" />
                <EditableTable apiEndpoint="http://localhost:5000/api/appointments" columns={appointmentsColumns} title="Appointments" />
                <EditableTable apiEndpoint="http://localhost:5000/api/finance" columns={financeColumns} title="Finance" />
            </main>
        </div>
    );
};

export default AdminDashboard;
