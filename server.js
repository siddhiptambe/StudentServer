const express = require('express');
const morgan = require('morgan');

const app = express();
const path = require('path');

app.use(express.json()); 
app.use(morgan('dev'));  

let student = {};

app.get('/', (req, res) => {
    res.send('Welcome to Student Information Server');
});

app.get('/about', (req, res) => {
    if (student.name) {
        res.send(`
            Name: ${student.name} <br>
            Roll No: ${student.rollNo || "N/A"} <br>
            Course: ${student.course || "N/A"}
        `);
    } else {
        res.send('No student data available');
    }
});

app.get('/contact', (req, res) => {
    if (student.email) {
        res.send(`Email: ${student.email}`);
    } else {
        res.send('No contact info available');
    }
});

app.post('/register', (req, res) => {
    const { name, email, rollNo, course } = req.body;

    if (!name || !email) {
        return res.status(400).send('Name and Email are required');
    }

    student = { name, email, rollNo, course };

    res.status(201).send(`Student Registered: ${name}, Email: ${email}`);
});

app.put('/update', (req, res) => {
    const { name, email, rollNo, course } = req.body;

    if (!student.name) {
        return res.status(404).send('No student to update');
    }
 
    if (name) student.name = name;
    if (email) student.email = email;
    if (rollNo) student.rollNo = rollNo;
    if (course) student.course = course;

    res.status(200).send('Student Updated Successfully');
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

app.get('/form', (req, res) => {
    res.sendFile(path.join(__dirname, 'form.html'));
});