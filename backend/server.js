// Import required modules
const express = require("express");
const mongoose = require("mongoose");
const Doctor = require("./models/Doctor.js");
const cors = require("cors");
require("dotenv").config(); // to load .env variables

// Initialize app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Default route
app.get("/", (req, res) => {
  res.send("Hospital Management System Backend Running 🚀");
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});


main()
.then(() => {
    console.log("Connected to MongoDB");
})
.catch((err) => console.log(err));

async function main() {
    await mongoose.connect("mongodb://localhost:27017/hospitalDB");
}

let doctor1 = new Doctor({
    name: "Dr. Smith",
    specialization: "Cardiology", 
    contactNumber: "123-456-7890",
    foreignKey: "64a7f0c4f1d3c2b1a5e4d6f7" // Example ObjectId, replace with actual User ObjectId
});

doctor1.save()
.then(res => {
  console.log(res);
}).catch(err => {
  console.log(err);
});
