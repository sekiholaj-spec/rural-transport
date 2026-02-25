const express = require("express");
const { exec } = require("child_process");

const app = express();

app.get("/", (req, res) => {
  res.send("Node + Python integration running");
});

app.get("/python-data", (req, res) => {
  exec("python transport.py", (error, stdout, stderr) => {
    if (error) {
      console.error(error);
      return res.status(500).send("Python execution error");
    }

    try {
      const data = JSON.parse(stdout);
      res.json(data);
    } catch (err) {
      res.status(500).send("Invalid JSON from Python");
    }
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});