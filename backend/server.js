const express = require('express');
const mysql = require('mysql2');
require('dotenv').config();

const app = express();
// ... other middleware ...

// Siguraduhin na DATABASE_URL ang gamit mo rito para mag-match sa Render environment variable
const db = mysql.createConnection(process.env.DATABASE_URL);

// ... rest of your code ...