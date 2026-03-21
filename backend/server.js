require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const morgan = require('morgan'); 
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const escape = require('escape-html');

const app = express();
const PORT = process.env.PORT || 5000;

// --- MIDDLEWARE ---

// PART 5: Security Headers
// ❌ BEFORE: Comment this out to show missing headers in Network Tab
// ✅ AFTER: Keep this active for the secured screenshot
app.use(helmet()); 

// PART 3: CORS Testing
// ❌ BEFORE (Vulnerable): Change origin to "*" to show successful fetch from google.com
// ✅ AFTER (Secured): Use the line below to show the red CORS error in console
app.use(cors({ origin: "http://localhost:5173" }));

app.use(express.json());
app.use(morgan('dev')); 

// PART 6: Rate Limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, 
    max: 100, 
    message: "Too many requests from this IP, please try again after 15 minutes"
});
app.use(limiter);

// --- DATABASE CONNECTION ---
// PART 4: Environment Variables
// ❌ BEFORE (Insecure): Use hardcoded strings here for your screenshot
// ✅ AFTER (Secure): Use the process.env variables as shown below
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD, // This must be in your .env file
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    ssl: { rejectUnauthorized: false }
});

db.connect((err) => {
    if (err) {
        console.error('❌ Aiven Connection Failed:', err.message);
        return;
    }
    console.log('✅ Successfully connected to Aiven MySQL Cloud!');
});

// --- LAB 8 TESTING ROUTES ---

// PART 1: SQL Injection
app.get('/api/search-users', (req, res) => {
    const user = req.query.user;
    // ✅ SECURE VERSION (Parameterized)
    const sql = "SELECT * FROM users WHERE username = ?";
    db.query(sql, [user], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// PART 2: XSS Testing
app.get('/api/echo', (req, res) => {
    const msg = req.query.msg;
    // ✅ SECURE VERSION (Escaped)
    const safeMsg = escape(msg); 
    res.send(`<html><body><h1>Message:</h1><p>${safeMsg}</p></body></html>`);
});

// --- ORIGINAL ROUTES ---
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'OK', message: 'API is running' });
});

app.listen(PORT, () => {
    console.log(`🚀 Server active at http://localhost:${PORT}`);
});