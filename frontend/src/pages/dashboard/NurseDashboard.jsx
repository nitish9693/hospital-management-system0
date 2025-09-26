import React from "react";
import { User, ClipboardList, Clock, PlusCircle } from "lucide-react";

const NurseDashboard = () => {
  // Sample data (replace later with API)
  const tasks = [
    { id: 1, task: "Administer Medication", patient: "John Doe", time: "09:00 AM", status: "Pending" },
    { id: 2, task: "Check Vitals", patient: "Jane Smith", time: "10:30 AM", status: "Completed" },
    { id: 3, task: "Assist Doctor", patient: "Robert Lee", time: "11:00 AM", status: "Pending" },
  ];

  const patients = [
    { id: 1, name: "John Doe", room: "101A", condition: "Stable" },
    { id: 2, name: "Jane Smith", room: "102B", condition: "Critical" },
    { id: 3, name: "Robert Lee", room: "103C", condition: "Recovering" },
  ];

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Nurse Dashboard</h1>

      {/* --- Summary Cards --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl shadow p-6 flex items-center space-x-4">
          <User className="text-blue-500 w-10 h-10" />
          <div>
            <p className="text-gray-500">Assigned Patients</p>
            <h2 className="text-2xl font-bold">{patients.length}</h2>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow p-6 flex items-center space-x-4">
          <ClipboardList className="text-green-500 w-10 h-10" />
          <div>
            <p className="text-gray-500">Today’s Tasks</p>
            <h2 className="text-2xl font-bold">{tasks.length}</h2>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow p-6 flex items-center space-x-4">
          <Clock className="text-yellow-500 w-10 h-10" />
          <div>
            <p className="text-gray-500">Current Shift</p>
            <h2 className="text-2xl font-bold">Morning</h2>
          </div>
        </div>
      </div>

      {/* --- Today’s Tasks --- */}
      <div className="bg-white rounded-2xl shadow p-6 mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Today’s Tasks</h2>
          <button className="flex items-center bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">
            <PlusCircle className="w-5 h-5 mr-2" />
            Add Task
          </button>
        </div>

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-600">
              <th className="p-3 border-b">Task</th>
              <th className="p-3 border-b">Patient</th>
              <th className="p-3 border-b">Time</th>
              <th className="p-3 border-b">Status</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id} className="hover:bg-gray-50 transition">
                <td className="p-3 border-b">{task.task}</td>
                <td className="p-3 border-b">{task.patient}</td>
                <td className="p-3 border-b">{task.time}</td>
                <td className="p-3 border-b">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium 
                      ${
                        task.status === "Completed"
                          ? "bg-green-100 text-green-600"
                          : "bg-yellow-100 text-yellow-600"
                      }`}
                  >
                    {task.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* --- Patient Assignments --- */}
      <div className="bg-white rounded-2xl shadow p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">Assigned Patients</h2>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-600">
              <th className="p-3 border-b">Name</th>
              <th className="p-3 border-b">Room</th>
              <th className="p-3 border-b">Condition</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient) => (
              <tr key={patient.id} className="hover:bg-gray-50 transition">
                <td className="p-3 border-b">{patient.name}</td>
                <td className="p-3 border-b">{patient.room}</td>
                <td className="p-3 border-b">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium 
                      ${
                        patient.condition === "Stable"
                          ? "bg-green-100 text-green-600"
                          : patient.condition === "Critical"
                          ? "bg-red-100 text-red-600"
                          : "bg-yellow-100 text-yellow-600"
                      }`}
                  >
                    {patient.condition}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* --- Quick Add Task Form --- */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Quick Add Task</h2>
        <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Task Description"
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
          />
          <input
            type="text"
            placeholder="Patient Name"
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
          />
          <input
            type="time"
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
          />
          <select className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none">
            <option>Status</option>
            <option>Pending</option>
            <option>Completed</option>
          </select>
          <button
            type="submit"
            className="md:col-span-2 bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Save Task
          </button>
        </form>
      </div>
    </div>
  );
};

export default NurseDashboard;
