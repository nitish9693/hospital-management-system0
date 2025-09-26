import React, { useEffect, useState } from "react";
import axios from "axios";
import LabTestForm from "./LabTestForm";

const labTestsData = [
  {
    id: "LT001",
    patientName: "Ravi Kumar",
    testName: "Complete Blood Count (CBC)",
    category: "Hematology",
    doctor: "Dr. Meera Sharma",
    dateRequested: "2025-09-20",
    dateCompleted: "2025-09-21",
    status: "Completed",
    result: "Normal",
  },
  {
    id: "LT002",
    patientName: "Anita Verma",
    testName: "Liver Function Test (LFT)",
    category: "Biochemistry",
    doctor: "Dr. Rajesh Patel",
    dateRequested: "2025-09-21",
    dateCompleted: "2025-09-22",
    status: "Completed",
    result: "Elevated Bilirubin",
  },
  {
    id: "LT003",
    patientName: "Suresh Yadav",
    testName: "Thyroid Function Test (TFT)",
    category: "Endocrinology",
    doctor: "Dr. Anjali Nair",
    dateRequested: "2025-09-22",
    dateCompleted: "2025-09-23",
    status: "Completed",
    result: "Hypothyroidism",
  },
  {
    id: "LT004",
    patientName: "Priya Singh",
    testName: "Blood Glucose (Fasting)",
    category: "Biochemistry",
    doctor: "Dr. Manish Gupta",
    dateRequested: "2025-09-23",
    dateCompleted: "2025-09-23",
    status: "Completed",
    result: "Normal",
  },
  {
    id: "LT005",
    patientName: "Rahul Mehta",
    testName: "COVID-19 RT-PCR",
    category: "Virology",
    doctor: "Dr. Kavita Iyer",
    dateRequested: "2025-09-23",
    dateCompleted: "2025-09-24",
    status: "Completed",
    result: "Negative",
  },
  {
    id: "LT006",
    patientName: "Sneha Kapoor",
    testName: "Urine Routine Test",
    category: "Pathology",
    doctor: "Dr. Vivek Choudhary",
    dateRequested: "2025-09-24",
    dateCompleted: "2025-09-24",
    status: "Completed",
    result: "Normal",
  },
  {
    id: "LT007",
    patientName: "Amit Sharma",
    testName: "Lipid Profile",
    category: "Biochemistry",
    doctor: "Dr. Sunita Rao",
    dateRequested: "2025-09-25",
    dateCompleted: null,
    status: "Pending",
    result: null,
  },
];

function LabTest() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-center">Lab Tests</h2>
      <div className="overflow-x-auto shadow-lg rounded-lg">
        <table className="table-auto w-full border border-gray-200 rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2">Test ID</th>
              <th className="px-4 py-2">Patient</th>
              <th className="px-4 py-2">Test</th>
              <th className="px-4 py-2">Category</th>
              <th className="px-4 py-2">Doctor</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2">Result</th>
            </tr>
          </thead>
          <tbody>
            {labTestsData.map((test) => (
              <tr
                key={test.id}
                className="text-center border-t hover:bg-gray-50 transition"
              >
                <td className="px-4 py-2">{test.id}</td>
                <td className="px-4 py-2">{test.patientName}</td>
                <td className="px-4 py-2">{test.testName}</td>
                <td className="px-4 py-2">{test.category}</td>
                <td className="px-4 py-2">{test.doctor}</td>
                <td
                  className={`px-4 py-2 font-semibold ${
                    test.status === "Completed"
                      ? "text-green-600"
                      : "text-yellow-600"
                  }`}
                >
                  {test.status}
                </td>
                <td className="px-4 py-2">
                  {test.result ? test.result : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default LabTest;

