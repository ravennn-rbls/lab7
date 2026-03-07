const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Connection setup gamit ang Environment Variable mula sa Render/Aiven
const db = mysql.createConnection(process.env.DATABASE_URL);

// Test route para malaman kung working ang API
app.get('/', (req, res) => {
    res.send("Backend is running and ready for Lab 6!");
});

// Route para mag-save ng mood
app.post('/api/moods',  async (req, res) => {
    const { user_mood, ai_response } = req.body;
    const query = 'INSERT INTO mood_entries (user_mood, ai_response) VALUES (?, ?)';
    
    db.query(query, [user_mood, ai_response], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).send(err);
        }
        res.send({ message: 'Mood saved to Aiven!', id: result.insertId });
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));