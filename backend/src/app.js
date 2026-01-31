const express = require('express');
const cors = require('cors');
const { syncDatabase } = require('./models');
const routes = require('./routes/routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json()); // Parsing JSON Body

// Routes
app.use('/api', routes);

const path = require('path');
// Serve Frontend (Web)
app.use(express.static(path.join(__dirname, '../../frontend')));



// Start Server
const startServer = async () => {
    await syncDatabase();
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer();
