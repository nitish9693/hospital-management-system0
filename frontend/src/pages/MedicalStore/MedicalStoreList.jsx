import React from "react";

const MedicalStoreList = ({ medicines }) => {
  return (
    <table className="w-full text-left border-collapse">
      <thead>
        <tr className="bg-gray-100 text-gray-600">
          <th className="p-3 border-b">Name</th>
          <th className="p-3 border-b">Stock</th>
          <th className="p-3 border-b">Expiry</th>
          <th className="p-3 border-b">Status</th>
        </tr>
      </thead>
      <tbody>
        {medicines.map((med) => (
          <tr key={med.id} className="hover:bg-gray-50 transition">
            <td className="p-3 border-b">{med.name}</td>
            <td className="p-3 border-b">{med.stock}</td>
            <td className="p-3 border-b">{med.expiry}</td>
            <td className="p-3 border-b">
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium 
                  ${
                    med.status === "Available"
                      ? "bg-green-100 text-green-600"
                      : med.status === "Low Stock"
                      ? "bg-yellow-100 text-yellow-600"
                      : "bg-red-100 text-red-600"
                  }`}
              >
                {med.status}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default MedicalStoreList;

