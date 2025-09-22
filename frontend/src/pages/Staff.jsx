import { useState, useEffect } from "react";
import axios from "axios";

// Dummy Staff Data
const dummyStaffData = [
    { id: 1, name: "Bob Martin", salary: 30000, workingDays: 22, attendance: "Present", date: "2025-09-22" },
    { id: 2, name: "Alice Brown", salary: 28000, workingDays: 20, attendance: "Absent", date: "2025-09-22" },
    { id: 3, name: "John Doe", salary: 32000, workingDays: 23, attendance: "Present", date: "2025-09-21" },
];

const StaffManagement = () => {
    const [staffList, setStaffList] = useState([]);
    const [newStaff, setNewStaff] = useState({ name: "", salary: "", workingDays: "" });
    const [searchName, setSearchName] = useState("");
    const [attendanceFilter, setAttendanceFilter] = useState("");
    const [dateFilter, setDateFilter] = useState("");

    // Fetch Staff Data
    useEffect(() => {
        const fetchStaffData = async () => {
            try {
                const res = await axios.get("http://your-backend.com/api/staff"); // replace with your API
                setStaffList(res.data);
            } catch (error) {
                console.warn("API failed, using dummy data.");
                setStaffList(dummyStaffData);
            }
        };
        fetchStaffData();
    }, []);

    // Add new staff
    const handleAddStaff = () => {
        if (!newStaff.name || !newStaff.salary || !newStaff.workingDays) {
            alert("Please fill all fields");
            return;
        }
        const newEntry = {
            ...newStaff,
            id: Date.now(),
            attendance: "Present", // default attendance
            date: new Date().toISOString().split("T")[0],
        };
        setStaffList([...staffList, newEntry]);
        setNewStaff({ name: "", salary: "", workingDays: "" });
    };

    // Delete staff
    const handleDeleteStaff = (id) => {
        setStaffList(staffList.filter((staff) => staff.id !== id));
    };

    // Row click (view/edit)
    const handleRowClick = (staff) => {
        alert(`Staff Selected:\nName: ${staff.name}\nSalary: ${staff.salary}\nAttendance: ${staff.attendance}\nDate: ${staff.date}`);
    };

    // Filter staff based on search, attendance, and date
    const filteredStaff = staffList.filter((staff) => {
        const matchesName = staff.name.toLowerCase().includes(searchName.toLowerCase());
        const matchesAttendance = attendanceFilter ? staff.attendance === attendanceFilter : true;
        const matchesDate = dateFilter ? staff.date === dateFilter : true;
        return matchesName && matchesAttendance && matchesDate;
    });

    return (
        <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition mb-12">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Staff Management</h2>

            {/* Add Staff Form */}
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
                <input
                    type="text"
                    placeholder="Name"
                    value={newStaff.name}
                    onChange={(e) => setNewStaff({ ...newStaff, name: e.target.value })}
                    className="p-2 border border-gray-300 rounded-lg flex-1"
                />
                <input
                    type="number"
                    placeholder="Salary"
                    value={newStaff.salary}
                    onChange={(e) => setNewStaff({ ...newStaff, salary: e.target.value })}
                    className="p-2 border border-gray-300 rounded-lg flex-1"
                />
                <input
                    type="number"
                    placeholder="Working Days"
                    value={newStaff.workingDays}
                    onChange={(e) => setNewStaff({ ...newStaff, workingDays: e.target.value })}
                    className="p-2 border border-gray-300 rounded-lg flex-1"
                />
                <button
                    onClick={handleAddStaff}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-600 transition"
                >
                    Add Staff
                </button>
            </div>

            {/* Filter/Search */}
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
                <input
                    type="text"
                    placeholder="Search by Name"
                    value={searchName}
                    onChange={(e) => setSearchName(e.target.value)}
                    className="p-2 border border-gray-300 rounded-lg flex-1"
                />
                <select
                    value={attendanceFilter}
                    onChange={(e) => setAttendanceFilter(e.target.value)}
                    className="p-2 border border-gray-300 rounded-lg"
                >
                    <option value="">All Attendance</option>
                    <option value="Present">Present</option>
                    <option value="Absent">Absent</option>
                </select>
                <input
                    type="date"
                    value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                    className="p-2 border border-gray-300 rounded-lg"
                />
                <button
                    onClick={() => { }}
                    className="bg-green-500 text-white px-4 py-2 rounded-lg shadow hover:bg-green-600 transition"
                >
                    Search
                </button>
            </div>

            {/* Staff Table */}
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">ID</th>
                            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Name</th>
                            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Salary</th>
                            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Working Days</th>
                            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Attendance</th>
                            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Date</th>
                            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Action</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-200">
                        {filteredStaff.map((staff) => (
                            <tr
                                key={staff.id}
                                className="hover:bg-gray-50 transition cursor-pointer"
                                onClick={() => handleRowClick(staff)}
                            >
                                <td className="px-6 py-4 text-gray-600 font-medium">{staff.id}</td>
                                <td className="px-6 py-4 text-gray-600">{staff.name}</td>
                                <td className="px-6 py-4 text-gray-600">${staff.salary}</td>
                                <td className="px-6 py-4 text-gray-600">{staff.workingDays}</td>
                                <td className="px-6 py-4 text-gray-600">{staff.attendance}</td>
                                <td className="px-6 py-4 text-gray-600">{staff.date}</td>
                                <td className="px-6 py-4">
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleDeleteStaff(staff.id);
                                        }}
                                        className="bg-red-500 text-white px-3 py-1 rounded-lg shadow hover:bg-red-600 transition"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {filteredStaff.length === 0 && (
                    <p className="text-gray-400 text-center py-4">No staff records found.</p>
                )}
            </div>
        </div>
    );
};

export default StaffManagement;
