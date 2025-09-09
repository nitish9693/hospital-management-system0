// const mongoose = require("mongoose");

// const connectDB = async () => {
//     try {
//         await mongoose.connect('mongodb://localhost:27017/hospitalDB', {
//             useNewUrlParser: true,
//             useUnifiedTopology: true,
//         });
//         console.log('MongoDB connected.');
//     } catch (error) {
//         console.error('MongoDB connection failed:', error.message);
//         process.exit(1);
//     }
// };

// module.exports = connectDB;


const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log(' MongoDB Atlas connected.');
    } catch (error) {
        console.error('❌ MongoDB connection failed:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;


// Connect to MongoDB Atlas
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
