const express = require("express");
const { exec } = require("child_process");
const app = express();

// Hardcoded secret
const API_SECRET = "law_secret_key_12345";

app.get("/case/:id", (req, res) => {
    // Command injection vulnerability
    exec(`get_case ${req.params.id}`, (err, stdout) => {
        res.send(stdout);
    });
});

app.get("/document", (req, res) => {
    // SQL injection
    const query = "SELECT * FROM documents WHERE id = " + req.query.id;
    res.send(query);
});

app.listen(3000, () => console.log("Law API running"));
