import React, { useState } from "react";

const AdminDashboard = () => {
    // Simple stats data
    const stats = [
        { title: "Total Users", value: 1500 },
        { title: "Active Sessions", value: 300 },
        { title: "New Orders", value: 75 },
    ];

    // Simple table data
    const [users, setUsers] = useState([
        { id: 1, name: "Alice", email: "alice@example.com" },
        { id: 2, name: "Bob", email: "bob@example.com" },
        { id: 3, name: "Charlie", email: "charlie@example.com" },
    ]);

    return (
        <div style={{ fontFamily: "Arial, sans-serif", padding: 20, background: "#f0f2f5", minHeight: "100vh" }}>
            <h1 style={{ textAlign: "center", marginBottom: 30 }}>Admin Dashboard</h1>

            {/* Stats Section */}
            <div style={{ display: "flex", justifyContent: "center", gap: 20, marginBottom: 40 }}>
                {stats.map((stat, index) => (
                    <div
                        key={index}
                        style={{
                            background: "#fff",
                            padding: 20,
                            borderRadius: 8,
                            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                            width: 150,
                            textAlign: "center",
                        }}
                    >
                        <div style={{ fontSize: 24, fontWeight: "bold" }}>{stat.value}</div>
                        <div style={{ marginTop: 5, color: "#555" }}>{stat.title}</div>
                    </div>
                ))}
            </div>

            {/* Simple Users Table */}
            <div style={{ maxWidth: 600, margin: "0 auto", background: "#fff", padding: 20, borderRadius: 8, boxShadow: "0 2px 5px rgba(0,0,0,0.1)" }}>
                <h2 style={{ marginBottom: 15 }}>Users</h2>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                        <tr style={{ borderBottom: "1px solid #ddd" }}>
                            <th style={{ textAlign: "left", padding: 8 }}>ID</th>
                            <th style={{ textAlign: "left", padding: 8 }}>Name</th>
                            <th style={{ textAlign: "left", padding: 8 }}>Email</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id} style={{ borderBottom: "1px solid #eee" }}>
                                <td style={{ padding: 8 }}>{user.id}</td>
                                <td style={{ padding: 8 }}>{user.name}</td>
                                <td style={{ padding: 8 }}>{user.email}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminDashboard;
