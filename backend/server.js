// // Import required modules
// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors"); 
// require("dotenv").config(); // to load .env variables
// const connectDB = require("./config/db"); // to connect to MongoDB

// // Connect to MongoDB
// connectDB();


// // Initialize app
// const app = express();
// const PORT = process.env.PORT || 5000;

// // Middleware
// app.use(cors());
// app.use(express.json());
// app.use("/api/admin", require("./routes/adminRoutes"));

// // Default route
// app.get("/", (req, res) => {
//   res.send("Hospital Management System Backend Running 🚀");
// });

// Start server
// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
// });



// // Connect to MongoDB Atlas
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log("MongoDB Connected"))
//   .catch(err => console.log("Mongo Error:", err));

// // GET users
// app.get('/api/users', async (req, res) => {
//   const users = await User.find();
//   res.json(users);
// });

// // POST user
// app.post('/api/users', async (req, res) => {
//   const { name, email } = req.body;
//   const newUser = await User.create({ name, email });
//   res.json(newUser);
// });

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(Server running on port ${PORT}));






// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// require("dotenv").config(); // to load .env variables

// // Import DB connection function
// const connectDB = require("./config/db"); 
// // Import User model
// const User = require("./models/User");

// // Connect to MongoDB
// connectDB();

// // Initialize app
// const app = express();
// const PORT = process.env.PORT || 5000;

// // Middleware
// app.use(cors());
// app.use(express.json());

// // Routes
// app.use("/api/admin", require("./routes/adminRoutes"));

// // Default route
// app.get("/", (req, res) => {
//   res.send("Hospital Management System Backend Running 🚀");
// });

// // GET users
// app.get("/api/users", async (req, res) => {
//   try {
//     const users = await User.find();
//     res.json(users);
//   } catch (err) {
//     res.status(500).json({ error: "Server error" });
//   }
// });

// // POST user
// app.post("/api/users", async (req, res) => {
//   try {
//     const { name, email } = req.body;
//     const newUser = await User.create({ name, email });
//     res.json(newUser);
//   } catch (err) {
//     res.status(500).json({ error: "Server error" });
//   }
// });

// // Start server
// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
// });




const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config(); 

// DB connect
const connectDB = require("./config/db");
connectDB();

// Import middlewares
const { errorHandler } = require("./middlewares/errorMiddleware");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/admin", require("./routes/adminRoutes"));

// Error test route (GET)
app.get("/error-test", (req, res, next) => {
  next(new Error("🚨 Manual test error triggered!"));
});

// Default route
app.get("/", (req, res) => {
  res.send("Hospital Management System Backend Running 🚀");
});

// Error middleware 
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});


