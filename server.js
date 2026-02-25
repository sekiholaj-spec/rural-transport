const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Rural Transport App Backend is running");
});

app.get("/python-data", (req, res) => {
  res.json({
    vehicles: ["Bus 1", "Mini Bus 2", "Van 3"],
    departure_times: {
      "Bus 1": "08:00 AM",
      "Mini Bus 2": "09:30 AM",
      "Van 3": "11:00 AM"
    },
    routes: ["Village A - Town B", "Village C - Town D"],
    prices: {
      "Village A - Town B": 50,
      "Village C - Town D": 70
    },
    seat_availability: {
      "Bus 1": 10,
      "Mini Bus 2": 5,
      "Van 3": 2
    },
    driver_contacts: {
      "Bus 1": "0712345678",
      "Mini Bus 2": "0798765432",
      "Van 3": "0701122334"
    }
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
