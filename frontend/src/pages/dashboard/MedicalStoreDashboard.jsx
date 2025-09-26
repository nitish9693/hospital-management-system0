import React, { useState } from "react";
import { Pill, AlertTriangle, CalendarX } from "lucide-react";
import MedicalStoreList from "../../pages/medicalStore/MedicalStoreList";
import MedicalStoreForm from "../../pages/medicalStore/MedicalStoreForm";

const MedicalDashboard = () => {
  const [medicines, setMedicines] = useState([
    { id: 1, name: "Paracetamol", stock: 120, expiry: "2026-02-15", status: "Available" },
    { id: 2, name: "Amoxicillin", stock: 8, expiry: "2025-10-01", status: "Low Stock" },
  ]);

  // // Function to add a new medicine
  const addMedicine = (newMed) => {
    setMedicines([...medicines, { id: Date.now(), ...newMed }]);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Medical Store Dashboard</h1>

      {/* --- Stats Cards --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl shadow p-6 flex items-center space-x-4">
          <Pill className="text-blue-500 w-10 h-10" />
          <div>
            <p className="text-gray-500">Total Medicines</p>
            <h2 className="text-2xl font-bold">{medicines.length}</h2>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow p-6 flex items-center space-x-4">
          <AlertTriangle className="text-yellow-500 w-10 h-10" />
          <div>
            <p className="text-gray-500">Low Stock</p>
            <h2 className="text-2xl font-bold">
              {medicines.filter((med) => med.status === "Low Stock").length}
            </h2>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow p-6 flex items-center space-x-4">
          <CalendarX className="text-red-500 w-10 h-10" />
          <div>
            <p className="text-gray-500">Expired</p>
            <h2 className="text-2xl font-bold">
              {medicines.filter((med) => new Date(med.expiry) < new Date()).length}
            </h2>
          </div>
        </div>
      </div>

      {/* --- Medicine Form --- */}
      <div className="bg-white rounded-2xl shadow p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">Add New Medicine</h2>
        <MedicalStoreForm addMedicine={addMedicine} />
      </div>

      {/* --- Medicine List --- */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Medicines</h2>
        <MedicalStoreList medicines={medicines} />
      </div>
    </div>
  );
};

export default MedicalDashboard;
