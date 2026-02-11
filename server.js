const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const sequelize = require('./config/database');
const templateRoutes = require('./routes/templateRoutes');
const { Category, Template } = require('./models/associations');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/templates', templateRoutes);

// Database connection and synchronization
// sync({ alter: true }) keeps existing data and updates schema if needed. 
// sync({ force: true }) drops table and recreates it (use with caution).
// Using default sync() which creates if not exists.
sequelize.sync()
    .then(() => {
        console.log('Database connected and tables synced...');
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch(err => {
        console.error('Error connecting/syncing database:', err);
    });
