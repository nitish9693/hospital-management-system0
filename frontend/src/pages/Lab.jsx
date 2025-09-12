import { useState, useEffect } from "react";
import axios from "axios";
import Layout from "../components/Layout";

export default function LabReportPage() {
    const [reports, setReports] = useState([]);
    const [form, setForm] = useState({
        patientName: "",
        testName: "",
        date: "",
        result: "",
        doctorName: "",
    });

    // Dummy Data Fetch (simulate API call)
    useEffect(() => {
        const fetchReports = async () => {
            try {
                // API call (dummy)
                const res = await axios.get("/api/labreports");
                setReports(res.data);

                // Dummy Data for now
                setReports([
                    {
                        id: 1,
                        patientName: "Amit Kumar",
                        testName: "Blood Test",
                        date: "2025-09-05",
                        result: "Normal",
                        doctorName: "Dr. Mehta",
                    },
                    {
                        id: 2,
                        patientName: "Pooja Sharma",
                        testName: "X-Ray",
                        date: "2025-09-07",
                        result: "Fracture detected",
                        doctorName: "Dr. Kapoor",
                    },
                ]);
            } catch (error) {
                console.error("Error fetching reports", error);
            }
        };
        fetchReports();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!form.patientName || !form.testName || !form.date) {
            alert("Please fill all required fields!");
            return;
        }

        const newReport = { ...form, id: Date.now() };
        setReports([newReport, ...reports]);
        setForm({
            patientName: "",
            testName: "",
            date: "",
            result: "",
            doctorName: "",
        });

        // Dummy POST API call
        // axios.post("/api/labreports", newReport);
    };

    const handleDelete = (id) => {
        setReports(reports.filter((r) => r.id !== id));
        // Dummy DELETE API call
        // axios.delete(`/api/labreports/${id}`);
    };

    return (
        <Layout>
            <div className="p-6 bg-gray-100 min-h-screen">
                <h1 className="text-2xl font-bold text-center mb-6">
                    🧪 Lab Report Management
                </h1>

                {/* Lab Report Form */}
                <div className="bg-white p-6 rounded-2xl shadow-md mb-6">
                    <h2 className="text-xl font-semibold mb-4">➕ Add New Lab Report</h2>
                    <form
                        onSubmit={handleSubmit}
                        className="grid grid-cols-1 md:grid-cols-2 gap-4"
                    >
                        <input
                            type="text"
                            name="patientName"
                            placeholder="Patient Name"
                            value={form.patientName}
                            onChange={handleChange}
                            className="p-2 border rounded"
                            required
                        />
                        <input
                            type="text"
                            name="testName"
                            placeholder="Test Name"
                            value={form.testName}
                            onChange={handleChange}
                            className="p-2 border rounded"
                            required
                        />
                        <input
                            type="date"
                            name="date"
                            value={form.date}
                            onChange={handleChange}
                            className="p-2 border rounded"
                            required
                        />
                        <input
                            type="text"
                            name="result"
                            placeholder="Result"
                            value={form.result}
                            onChange={handleChange}
                            className="p-2 border rounded"
                        />
                        <input
                            type="text"
                            name="doctorName"
                            placeholder="Doctor Name"
                            value={form.doctorName}
                            onChange={handleChange}
                            className="p-2 border rounded"
                        />
                        <button
                            type="submit"
                            className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600 md:col-span-2"
                        >
                            Add Report
                        </button>
                    </form>
                </div>

                {/* Latest Report */}
                {reports.length > 0 && (
                    <div className="bg-green-100 p-4 rounded-lg shadow mb-6">
                        <h2 className="text-lg font-bold mb-2">🆕 Latest Report</h2>
                        <p>
                            <span className="font-semibold">Patient:</span>{" "}
                            {reports[0].patientName}
                        </p>
                        <p>
                            <span className="font-semibold">Test:</span> {reports[0].testName}
                        </p>
                        <p>
                            <span className="font-semibold">Date:</span> {reports[0].date}
                        </p>
                        <p>
                            <span className="font-semibold">Result:</span> {reports[0].result}
                        </p>
                        <p>
                            <span className="font-semibold">Doctor:</span>{" "}
                            {reports[0].doctorName}
                        </p>
                    </div>
                )}

                {/* Reports List */}
                <div className="bg-white p-6 rounded-2xl shadow-md">
                    <h2 className="text-xl font-semibold mb-4">📋 All Lab Reports</h2>
                    <table className="w-full border-collapse border">
                        <thead>
                            <tr className="bg-gray-200">
                                <th className="border p-2">Patient</th>
                                <th className="border p-2">Test</th>
                                <th className="border p-2">Date</th>
                                <th className="border p-2">Result</th>
                                <th className="border p-2">Doctor</th>
                                <th className="border p-2">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {reports.map((r) => (
                                <tr key={r.id} className="text-center">
                                    <td className="border p-2">{r.patientName}</td>
                                    <td className="border p-2">{r.testName}</td>
                                    <td className="border p-2">{r.date}</td>
                                    <td className="border p-2">{r.result}</td>
                                    <td className="border p-2">{r.doctorName}</td>
                                    <td className="border p-2">
                                        <button
                                            onClick={() => handleDelete(r.id)}
                                            className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                                        >
                                            ❌ Delete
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
