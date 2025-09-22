import React, { useState } from "react";

const ReceptionistDashboard = () => {
  const [patients, setPatients] = useState([
    { id: 1, name: "Rahul Sharma", age: 30, checkedIn: true, appointment: "2025-09-19" },
    { id: 2, name: "Priya Singh", age: 25, checkedIn: false, appointment: "2025-09-19" },
    { id: 3, name: "Amit Kumar", age: 40, checkedIn: false, appointment: "2025-09-20" },
  ]);

  const [search, setSearch] = useState("");
  const [newPatient, setNewPatient] = useState({
    name: "",
    age: "",
    appointment: "",
  });

  const today = new Date().toISOString().split("T")[0];

  const handleAddPatient = (e) => {
    e.preventDefault();
    if (!newPatient.name || !newPatient.age || !newPatient.appointment) {
      alert("Please fill all fields");
      return;
    }
    const newItem = {
      id: patients.length + 1,
      ...newPatient,
      age: parseInt(newPatient.age),
      checkedIn: false,
    };
    setPatients([...patients, newItem]);
    setNewPatient({ name: "", age: "", appointment: "" });
  };

  const handleDelete = (id) => {
    setPatients(patients.filter((p) => p.id !== id));
  };

  const toggleCheckIn = (id) => {
    setPatients(
      patients.map((p) =>
        p.id === id ? { ...p, checkedIn: !p.checkedIn } : p
      )
    );
  };

  const filteredPatients = patients.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalPatients = patients.length;
  const todaysAppointments = patients.filter((p) => p.appointment === today);
  const checkedInCount = patients.filter((p) => p.checkedIn).length;

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Receptionist Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white shadow rounded-lg p-6 text-center">
          <h2 className="text-lg text-gray-600">Total Patients</h2>
          <p className="text-2xl font-bold text-blue-600">{totalPatients}</p>
        </div>
        <div className="bg-white shadow rounded-lg p-6 text-center">
          <h2 className="text-lg text-gray-600">Today's Appointments</h2>
          <p className="text-2xl font-bold text-green-600">{todaysAppointments.length}</p>
        </div>
        <div className="bg-white shadow rounded-lg p-6 text-center">
          <h2 className="text-lg text-gray-600">Checked-in Patients</h2>
          <p className="text-2xl font-bold text-purple-600">{checkedInCount}</p>
        </div>
      </div>

      <input
        type="text"
        placeholder="Search patient..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-3 border rounded-lg mb-6 shadow-sm"
      />

      <h2 className="text-xl font-semibold text-gray-700 mb-2">Patient List</h2>
      <div className="overflow-x-auto bg-white shadow rounded-lg">
        <table className="min-w-full text-sm text-center">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="py-3 px-4">Name</th>
              <th className="py-3 px-4">Age</th>
              <th className="py-3 px-4">Appointment</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredPatients.map((p) => (
              <tr key={p.id} className="border-b hover:bg-gray-50">
                <td className="py-2 px-4">{p.name}</td>
                <td className="py-2 px-4">{p.age}</td>
                <td className="py-2 px-4">{p.appointment}</td>
                <td className="py-2 px-4">
                  {p.checkedIn ? (
                    <span className="text-green-600 font-semibold">Checked In</span>
                  ) : (
                    <span className="text-red-600 font-semibold">Not Checked In</span>
                  )}
                </td>
                <td className="py-2 px-4 space-x-2">
                  <button
                    onClick={() => toggleCheckIn(p.id)}
                    className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600"
                  >
                    {p.checkedIn ? "Check-out" : "Check-in"}
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-10 bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Add New Patient</h2>
        <form onSubmit={handleAddPatient} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Patient Name"
            value={newPatient.name}
            onChange={(e) => setNewPatient({ ...newPatient, name: e.target.value })}
            className="p-3 border rounded-lg"
          />
          <input
            type="number"
            placeholder="Age"
            value={newPatient.age}
            onChange={(e) => setNewPatient({ ...newPatient, age: e.target.value })}
            className="p-3 border rounded-lg"
          />
          <input
            type="date"
            value={newPatient.appointment}
            onChange={(e) => setNewPatient({ ...newPatient, appointment: e.target.value })}
            className="p-3 border rounded-lg"
          />
          <button
            type="submit"
            className="col-span-1 md:col-span-2 bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition"
          >
            Add Patient
          </button>
        </form>
      </div>
    </div>
  );
};

export default ReceptionistDashboard;
