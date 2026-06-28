require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MySQL connection
const db = mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "Hemalatha@25",
  database: process.env.DB_NAME || "resume_builder"
});

db.connect(err => {
  if (err) throw err;
  console.log("✅ Connected to MySQL database!");
});

// ------------------ LOGIN ROUTE ------------------
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: "Email & Password required" });
  }

  try {
    db.query("SELECT * FROM users WHERE email = ?", [email], async (err, results) => {
      if (err) return res.status(500).json({ success: false, message: "Database error" });

      if (results.length === 0) {
        const hashedPassword = await bcrypt.hash(password, 10);
        const name = email.split('@')[0].replace(/[^a-zA-Z].*$/, '');
        const formattedName = name.charAt(0).toUpperCase() + name.slice(1) || "User";

        db.query(
          "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
          [formattedName, email, hashedPassword],
          (err, result) => {
            if (err) return res.status(500).json({ success: false, message: "DB insert error" });
            return res.json({ success: true, name: formattedName });
          }
        );
      } else {
        const user = results[0];
        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(401).json({ success: false, message: "Incorrect password" });

        return res.json({ success: true, name: user.name });
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ------------------ CONTACT ROUTE ------------------
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'All fields are required.' });
  }

  const sql = 'INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)';
  db.query(sql, [name, email, message], (err, result) => {
    if (err) {
      console.error('❌ DB insert error (contact):', err);
      return res.status(500).json({ success: false, message: 'Database error.' });
    }
    return res.json({ success: true, id: result.insertId });
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
