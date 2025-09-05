// server.js
import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors()); // allow requests from localhost

const API_KEY = "117e745cc4da4c6cac944c9fede74140";

app.get("/api/fixtures", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.football-data.org/v4/fixtures?competitions=PL&dateFrom=2023-09-01&dateTo=2023-09-30",
      { headers: { "X-Auth-Token": API_KEY } }
    );
    const data = await response.json();
    res.json(data);
  } catch {
    res.status(500).json({ error: "Failed to fetch" });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));
