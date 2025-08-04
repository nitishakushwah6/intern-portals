const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());

// Dummy intern data endpoint
app.get('/api/intern', (req, res) => {
  res.json({
    name: "Aayush",
    referralCode: "aayush2025",
    donations: 1500,
    rewards: ["Certificate", "T-shirt", "Badge"]
  });
});

// Dummy leaderboard endpoint
app.get('/api/leaderboard', (req, res) => {
  res.json([
    { name: "Aayush", donations: 1500 },
    { name: "Priya", donations: 1200 },
    { name: "Rahul", donations: 900 }
  ]);
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});