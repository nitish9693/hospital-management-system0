import { useState, useEffect } from "react";
import axios from "axios";

const dummyBillingData = [
    { id: 1, patient: "Jane Doe", amount: 500, status: "Paid", date: "2025-09-22" },
    { id: 2, patient: "John Smith", amount: 1200, status: "Pending", date: "2025-09-21" },
    { id: 3, patient: "Alice Brown", amount: 300, status: "Cancelled", date: "2025-09-20" },
    { id: 4, patient: "Bob Martin", amount: 700, status: "Paid", date: "2025-09-19" },
];

const BillingList = () => {
    const [bills, setBills] = useState([]);

    useEffect(() => {
        const fetchBillingData = async () => {
            try {
                const res = await axios.get("http://your-backend.com/api/billing"); // Replace with your API
                setBills(res.data);
            } catch (error) {
                console.warn("Failed to fetch billing data, using dummy data.");
                setBills(dummyBillingData);
            }
        };

        fetchBillingData();
    }, []);

    const getStatusColor = (status) => {
        switch (status.toLowerCase()) {
            case "paid":
                return "bg-green-100 text-green-700";
            case "pending":
                return "bg-yellow-100 text-yellow-700";
            case "cancelled":
                return "bg-red-100 text-red-700";
            default:
                return "bg-gray-100 text-gray-700";
        }
    };

    return (
        <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition mb-12">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Billing List</h2>

            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">ID</th>
                            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Patient</th>
                            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Amount</th>
                            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Date</th>
                            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Status</th>
                            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Action</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-200">
                        {bills.map((bill) => (
                            <tr key={bill.id} className="hover:bg-gray-50 transition">
                                <td className="px-6 py-4 text-gray-600">{bill.id}</td>
                                <td className="px-6 py-4 text-gray-600">{bill.patient}</td>
                                <td className="px-6 py-4 text-gray-600">${bill.amount}</td>
                                <td className="px-6 py-4 text-gray-600">{bill.date}</td>
                                <td className="px-6 py-4">
                                    <span
                                        className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                                            bill.status
                                        )}`}
                                    >
                                        {bill.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <button className="bg-blue-500 text-white px-3 py-1 rounded-lg shadow hover:bg-blue-600 transition">
                                        View
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {bills.length === 0 && (
                    <p className="text-gray-400 text-center py-4">No billing records found.</p>
                )}
            </div>
        </div>
    );
};

export default BillingList;
