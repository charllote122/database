const sqlite3 = require('sqlite3').verbose();
const DBSOURCE = "db.sqlite";

const db = new sqlite3.Database(DBSOURCE, (err) => {
    if (err) {
        console.error(err.message);
        throw err;
    }
    console.log('Connected to SQLite database.');

    // Create students table
    db.run(`CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT UNIQUE
    )`, (err) => {
        if (err) {
            console.error("Error creating students table", err.message);
            return;
        }

        // Insert sample students if table is empty
        db.get("SELECT COUNT(*) AS count FROM students", (err, row) => {
            if (err) {
                console.error(err.message);
            } else if (row.count === 0) {
                console.log("Inserting sample students...");
                const insert = 'INSERT INTO students (name, email) VALUES (?, ?)';
                db.run(insert, ['John Doe', 'john@example.com']);
                db.run(insert, ['Jane Smith', 'jane@example.com']);
                db.run(insert, ['Emily Clark', 'emily@example.com']);
            }
        });
    });

    // Create courses table
    db.run(`CREATE TABLE IF NOT EXISTS courses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      description TEXT
    )`, (err) => {
        if (err) {
            console.error("Error creating courses table", err.message);
            return;
        }

        // Insert sample courses if table is empty
        db.get("SELECT COUNT(*) AS count FROM courses", (err, row) => {
            if (err) {
                console.error(err.message);
            } else if (row.count === 0) {
                console.log("Inserting sample courses...");
                const insert = 'INSERT INTO courses (title, description) VALUES (?, ?)';
                db.run(insert, ['Mathematics', 'Basic Math course']);
                db.run(insert, ['Physics', 'Introduction to Physics']);
                db.run(insert, ['Computer Science', 'Learn programming basics']);
            }
        });
    });

});

module.exports = db;
