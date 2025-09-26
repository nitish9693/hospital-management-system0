import { FlaskConical, Clock, CheckCircle } from "lucide-react";
import LabTestForm from "./Lab/LabTestForm";
import LabTest from "./Lab/LabTest";

const labTestsData = [
    { id: "LT001", status: "Completed" },
    { id: "LT002", status: "Completed" },
    { id: "LT003", status: "Completed" },
    { id: "LT004", status: "Completed" },
    { id: "LT005", status: "Completed" },
    { id: "LT006", status: "Completed" },
    { id: "LT007", status: "Pending" },
];

function LabDashboard() {
    const totalTests = labTestsData.length;
    const completedTests = labTestsData.filter(
        (test) => test.status === "Completed"
    ).length;
    const pendingTests = labTestsData.filter(
        (test) => test.status === "Pending"
    ).length;

    return (
        <div className="min-h-screen bg-gray-100 py-10 px-6 flex flex-col items-center">
            <div className="w-full max-w-7xl">
                {/* --- Header --- */}
                <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">
                    Lab Dashboard
                </h1>

                {/* --- Stats Cards --- */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                    <div className="bg-white rounded-2xl shadow p-6 flex items-center space-x-4">
                        <FlaskConical className="text-blue-500 w-12 h-12" />
                        <div>
                            <p className="text-gray-500">Total Tests</p>
                            <h2 className="text-3xl font-bold">{totalTests}</h2>
                        </div>
                    </div>
                    <div className="bg-white rounded-2xl shadow p-6 flex items-center space-x-4">
                        <Clock className="text-yellow-500 w-12 h-12" />
                        <div>
                            <p className="text-gray-500">Pending</p>
                            <h2 className="text-3xl font-bold">{pendingTests}</h2>
                        </div>
                    </div>
                    <div className="bg-white rounded-2xl shadow p-6 flex items-center space-x-4">
                        <CheckCircle className="text-green-500 w-12 h-12" />
                        <div>
                            <p className="text-gray-500">Completed</p>
                            <h2 className="text-3xl font-bold">{completedTests}</h2>
                        </div>
                    </div>
                </div>

                {/* --- Lab Test Form --- */}
                <div className="bg-white rounded-2xl shadow p-8 mb-12">
                    <h2 className="text-2xl font-semibold mb-6 text-gray-800 text-center">
                        Add New Lab Test
                    </h2>
                    <LabTestForm />
                </div>

                {/* --- Lab Test List --- */}
                <div className="bg-white rounded-2xl shadow p-8">
                    <h2 className="text-2xl font-semibold mb-6 text-gray-800 text-center">
                        Recent Lab Tests
                    </h2>
                    <LabTest />
                </div>
            </div>
        </div>
    );
}

export default LabDashboard;
