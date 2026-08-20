const exress = require('express');
const app = exress();
const PORT = 3000;

const students = [
    { rollNo: 1, name: 'Ayush', section: D },
    { rollNo: 2, name: 'Krishn', section: D },
    { rollNo: 3, name: 'Aditi', section: C }
];

app.get("/students", (req, res) => {
    res.send( "students");
});

app.listen(PORT, () => console.log("Server is running on port 3000"));



