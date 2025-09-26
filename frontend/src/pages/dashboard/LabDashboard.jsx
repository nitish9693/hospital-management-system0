import React from "react";
import { FlaskConical, Clock, CheckCircle } from "lucide-react";
import LabTestForm from "../../pages/lab/LabTestForm";
import LabTest from "../../pages/lab/LabTest";

const LabDashboard = () => {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Lab Dashboard</h1>

      {/* --- Stats Cards --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl shadow p-6 flex items-center space-x-4">
          <FlaskConical className="text-blue-500 w-10 h-10" />
          <div>
            <p className="text-gray-500">Total Tests</p>
            <h2 className="text-2xl font-bold">120</h2>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow p-6 flex items-center space-x-4">
          <Clock className="text-yellow-500 w-10 h-10" />
          <div>
            <p className="text-gray-500">Pending</p>
            <h2 className="text-2xl font-bold">15</h2>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow p-6 flex items-center space-x-4">
          <CheckCircle className="text-green-500 w-10 h-10" />
          <div>
            <p className="text-gray-500">Completed</p>
            <h2 className="text-2xl font-bold">105</h2>
          </div>
        </div>
      </div>

      {/* --- Lab Test Form --- */}
      <div className="bg-white rounded-2xl shadow p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">Add New Lab Test</h2>
        <LabTestForm />
      </div>

      {/* --- Lab Test List --- */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Lab Tests</h2>
        <LabTest />
      </div>
    </div>
  );
};

export default LabDashboard;
