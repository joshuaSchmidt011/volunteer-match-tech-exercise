const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const opportunities = [
  {
    id: 1,
    title: "Food Bank Helper",
    location: "Omaha, NE",
    skills: ["Organization", "Customer Service"],
    date: "Saturday, June 15",
    description: "Help sort donated food and prepare pickup boxes for local families."
  },
  {
    id: 2,
    title: "Park Cleanup Crew",
    location: "Lincoln, NE",
    skills: ["Outdoor Work", "Teamwork"],
    date: "Sunday, June 16",
    description: "Join a local cleanup event to remove litter and improve a community park."
  },
  {
    id: 3,
    title: "Animal Shelter Assistant",
    location: "Belleview, NE",
    skills: ["Animal Care", "Patience"],
    date: "Wednesday, June 19",
    description: "Support shelter staff by helping with basic cleaning, feeding, and animal socialization."
  }
];

app.get("/", (req, res) => {
  res.send("Volunteer Match Board API is running.");
});

app.get("/api/opportunities", (req, res) => {
  res.json(opportunities);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});