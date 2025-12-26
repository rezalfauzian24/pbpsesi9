const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const app = express();

const db = new sqlite3.Database('./belajar.db');
db.run("CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT)");

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/submit', (req, res) => {
    const namaInput = req.body.username;
    db.run("INSERT INTO users (name) VALUES (?)", [namaInput], function(err) {
        if (err) return res.send("Gagal menyimpan.");
        res.send("Berhasil! Data tersimpan. <a href='/'>Kembali</a>");
    });
});

app.listen(3000, () => console.log('Server lari di http://localhost:3000'));
