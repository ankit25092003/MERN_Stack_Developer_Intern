const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const adminRoutes = require('./src/routes/adminRoutes');
const courseRoutes = require('./src/routes/courseRoutes');
const geminiRoutes = require('./src/routes/geminiRoutes');

app.use('/api/admin', adminRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/recommendations', geminiRoutes);

// Simulate DB Initialization (creates files if not exist)
const { initDB } = require('./src/config/db');
initDB();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
