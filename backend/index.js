const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sequelize = require('./database');
const Run = require('./models/Run');
const Suite = require('./models/Suite');
const Case = require('./models/Case');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json({ limit: '50mb' })); // Support large test reports

// Sync database
sequelize.sync().then(() => {
    console.log('Database synced');
});

app.get('/', (req, res) => {
    res.send('Test Tracker API');
});


// Import routes
app.use('/api', require('./routes/runs'));


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
