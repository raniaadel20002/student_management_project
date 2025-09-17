const express = require('express');

const registerRoute = require('./routes/register');
const loginRoute = require('./routes/login');
const addStudentRoute = require('./routes/addStudent');
const deleteStudentRoute = require('./routes/deleteStudent');
const editStudentRoute = require('./routes/editStudent');
const getAllStudentsRoute = require('./routes/getAllStudents');
const getStudentByIdRoute = require('./routes/getStudentById');

const app = express();

app.use(express.json());

// Auth
app.use('/api/auth/register', registerRoute);
app.use('/api/auth/login', loginRoute);

// Students
app.use('/api/students/add', addStudentRoute);
app.use('/api/students/delete', deleteStudentRoute);
app.use('/api/students/edit', editStudentRoute);
app.use('/api/students/all', getAllStudentsRoute);
app.use('/api/students', getStudentByIdRoute);


app.listen(3000, () => console.log("Server running on port 3000"));
