const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// middleware to read POST form data
app.use(express.urlencoded({ extended: true }));

// serve static files
app.use(express.static("views"));

let userName = ""; // variable to store name

// Home Page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "index.html"));
});

// POST request (receive name)
app.post("/submit", (req, res) => {
    userName = req.body.name; // store name
    res.redirect("/greeting"); // redirect using GET
});

// GET request (display name)
app.get("/greeting", (req, res) => {
    res.send(`
        <h1>Hello, ${userName}!</h1>
        <a href="/">Go Back</a>
    `);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});