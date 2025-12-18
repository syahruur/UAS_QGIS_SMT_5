const express = require('express');
const path = require('path');
const cors = require('cors');
const mysql = require('mysql2');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '.')));

// --- Configuration ---
// Try to connect to MySQL. If fail, fall back to JSON file.
let useMySQL = false;

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',      // XAMPP default
    password: '',      // XAMPP default
    database: 'sig_desa',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Initial Connection Check
pool.getConnection((err, connection) => {
    if (err) {
        console.warn('⚠️  MySQL Connection Failed:', err.code);
        console.warn('👉  Falling back to JSON file mode (data/infrastructure.json)');
        console.warn('👉  Ensure XAMPP MySQL is running and database "sig_desa" exists.');
        useMySQL = false;
    } else {
        console.log('✅  Connected to MySQL Database');
        useMySQL = true;
        connection.release();
    }
});

// --- Helper Functions for JSON Mode ---
const getJsonData = () => {
    try {
        const dataPath = path.join(__dirname, 'data', 'infrastructure.json');
        if (!fs.existsSync(dataPath)) return [];
        return JSON.parse(fs.readFileSync(dataPath, 'utf8'));
    } catch { return []; }
};

const saveJsonData = (data) => {
    try {
        const dataPath = path.join(__dirname, 'data', 'infrastructure.json');
        fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
        return true;
    } catch { return false; }
};

// --- API Endpoints (Hybrid) ---

// GET
app.get('/api/data', (req, res) => {
    if (useMySQL) {
        pool.query('SELECT * FROM infrastruktur ORDER BY id DESC', (err, results) => {
            if (err) return res.status(500).json({ error: 'DB Error' });
            res.json(results);
        });
    } else {
        res.json(getJsonData());
    }
});

// POST
app.post('/api/data', (req, res) => {
    const { name, category, lat, lng } = req.body;

    if (useMySQL) {
        const query = 'INSERT INTO infrastruktur (name, category, lat, lng) VALUES (?, ?, ?, ?)';
        pool.query(query, [name, category, lat, lng], (err, results) => {
            if (err) return res.status(500).json({ error: 'DB Error' });
            res.status(201).json({ id: results.insertId, name, category, lat, lng });
        });
    } else {
        const data = getJsonData();
        const newItem = { id: Date.now(), name, category, lat, lng };
        data.push(newItem);
        if (saveJsonData(data)) res.status(201).json(newItem);
        else res.status(500).json({ error: 'Save Failed' });
    }
});

// PUT
app.put('/api/data/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { name, category, lat, lng } = req.body;

    if (useMySQL) {
        const query = 'UPDATE infrastruktur SET name = ?, category = ?, lat = ?, lng = ? WHERE id = ?';
        pool.query(query, [name, category, lat, lng, id], (err, results) => {
            if (err) return res.status(500).json({ error: 'DB Error' });
            res.json({ id, name, category, lat, lng });
        });
    } else {
        const data = getJsonData();
        const index = data.findIndex(item => item.id === id);
        if (index !== -1) {
            data[index] = { ...data[index], name, category, lat, lng };
            if (saveJsonData(data)) res.json(data[index]);
            else res.status(500).json({ error: 'Save Failed' });
        } else {
            res.status(404).json({ error: 'Not Found' });
        }
    }
});

// DELETE
app.delete('/api/data/:id', (req, res) => {
    const id = parseInt(req.params.id);

    if (useMySQL) {
        pool.query('DELETE FROM infrastruktur WHERE id = ?', [id], (err, results) => {
            if (err) return res.status(500).json({ error: 'DB Error' });
            res.json({ message: 'Deleted' });
        });
    } else {
        const data = getJsonData();
        const newData = data.filter(item => item.id !== id);
        if (saveJsonData(newData)) res.json({ message: 'Deleted' });
        else res.status(500).json({ error: 'Save Failed' });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
