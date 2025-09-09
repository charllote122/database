const express = require('express');
const bodyParser = require('body-parser');
const db = require('./database');

const app = express();
const PORT = 3000;

app.use(bodyParser.json());

// CRUD for Students

// Create Student
app.post('/students', (req, res) => {
    const { name, email } = req.body;
    const sql = 'INSERT INTO students (name, email) VALUES (?, ?)';
    db.run(sql, [name, email], function (err) {
        if (err) {
            return res.status(400).json({ error: err.message });
        }
        res.json({ id: this.lastID, name, email });
    });
});

// Read all Students
app.get('/students', (req, res) => {
    const sql = 'SELECT * FROM students';
    db.all(sql, [], (err, rows) => {
        if (err) return res.status(400).json({ error: err.message });
        res.json(rows);
    });
});

// Update Student by ID
app.put('/students/:id', (req, res) => {
    const { name, email } = req.body;
    const { id } = req.params;
    const sql = 'UPDATE students SET name = ?, email = ? WHERE id = ?';
    db.run(sql, [name, email, id], function (err) {
        if (err) return res.status(400).json({ error: err.message });
        res.json({ message: 'Student updated', changes: this.changes });
    });
});

// Delete Student by ID
app.delete('/students/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM students WHERE id = ?';
    db.run(sql, id, function (err) {
        if (err) return res.status(400).json({ error: err.message });
        res.json({ message: 'Student deleted', changes: this.changes });
    });
});

// CRUD for Courses

// Create Course
app.post('/courses', (req, res) => {
    const { title, description } = req.body;
    const sql = 'INSERT INTO courses (title, description) VALUES (?, ?)';
    db.run(sql, [title, description], function (err) {
        if (err) return res.status(400).json({ error: err.message });
        res.json({ id: this.lastID, title, description });
    });
});

// Read all Courses
app.get('/courses', (req, res) => {
    const sql = 'SELECT * FROM courses';
    db.all(sql, [], (err, rows) => {
        if (err) return res.status(400).json({ error: err.message });
        res.json(rows);
    });
});

// Update Course by ID
app.put('/courses/:id', (req, res) => {
    const { title, description } = req.body;
    const { id } = req.params;
    const sql = 'UPDATE courses SET title = ?, description = ? WHERE id = ?';
    db.run(sql, [title, description, id], function (err) {
        if (err) return res.status(400).json({ error: err.message });
        res.json({ message: 'Course updated', changes: this.changes });
    });
});

// Delete Course by ID
app.delete('/courses/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM courses WHERE id = ?';
    db.run(sql, id, function (err) {
        if (err) return res.status(400).json({ error: err.message });
        res.json({ message: 'Course deleted', changes: this.changes });
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
