const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = 4000;
const filePath = "./campaigns.json";

if (!fs.existsSync(filePath)) fs.writeFileSync(filePath, JSON.stringify([]));

// GET /campaigns
app.get("/campaigns", (req, res) => {
  const data = JSON.parse(fs.readFileSync(filePath));
  res.json({ success: true, campaigns: data });
});

// POST /campaigns
app.post("/campaigns", (req, res) => {
  const { name, objective, budget } = req.body;
  if (!name || !objective || !budget) {
    return res.status(400).json({ success: false, message: "Missing required fields" });
  }

  const campaigns = JSON.parse(fs.readFileSync(filePath));
  const newCampaign = {
    id: "CAMP-" + String(Date.now()).slice(-5),
    name,
    objective,
    budget,
    createdAt: new Date().toISOString()
  };

  campaigns.push(newCampaign);
  fs.writeFileSync(filePath, JSON.stringify(campaigns, null, 2));

  res.status(201).json({ success: true, campaign: newCampaign });
});

app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
