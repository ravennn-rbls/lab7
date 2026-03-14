require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const morgan = require('morgan'); // Extra Credit: Logging
const rateLimit = require('express-rate-limit'); // Extra Credit: Rate Limiting

const app = express();
const PORT = process.env.PORT || 5000;

// --- MIDDLEWARE ---
app.use(cors());
app.use(express.json());

// 1. Extra Credit: Request Logging (Morgan)
// This logs every request to your terminal automatically
app.use(morgan('dev')); 

// 2. Extra Credit: Rate Limiting
// Prevents API abuse (e.g., spamming the Save button)
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per window
    message: "Too many requests from this IP, please try again after 15 minutes"
});
app.use(limiter);

// --- DATABASE CONNECTION ---
const db = mysql.createConnection({
    host: process.env.DB_HOST || 'mysql-lab6-roblesraven38-765b.a.aivencloud.com',
    user: process.env.DB_USER || 'avnadmin',
    password: process.env.DB_PASSWORD || 'AVNS_3ma7Szl5JVg1sRIOPvC',
    database: process.env.DB_NAME || 'defaultdb',
    port: process.env.DB_PORT || 20844,
    ssl: { rejectUnauthorized: false }
});

db.connect((err) => {
    if (err) {
        console.error('❌ Aiven Connection Failed:', err.message);
        return;
    }
    console.log('✅ Successfully connected to Aiven MySQL Cloud!');
});

// --- ROUTES ---

// Part 4: Health Check Route
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'OK', message: 'API is running and accessible' });
});

// Part 0.2: Mood Submission Route
app.post('/api/moods', (req, res) => {
    const { user_name, mood } = req.body;

    // Observability: Backend Logging
    console.log('--- New Mood Submission ---');
    console.log('Incoming Data:', { user_name, mood });

    const sql = 'INSERT INTO mood_log (user_name, mood) VALUES (?, ?)';
    db.query(sql, [user_name, mood], (err, result) => {
        if (err) {
            console.error('❌ SQL Logic Error:', err.message);
            return res.status(500).json({ error: err.message });
        }
        
        console.log('✅ Database Insert Successful:', result);
        res.status(200).json({ 
            message: `Success! Mood saved for ${user_name}.`,
            id: result.insertId 
        });
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Server monitoring active at http://localhost:${PORT}`);
    console.log('Ready for Lab 7 Extra Credit Tasks.');
});