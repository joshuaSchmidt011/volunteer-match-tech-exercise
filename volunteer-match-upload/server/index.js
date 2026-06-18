const express = require("express");
const cors = require("cors");
const path = require("path");
const { DatabaseSync } = require("node:sqlite");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const dbPath = path.join(__dirname, "volunteer.db");
const db = new DatabaseSync(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS opportunities (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    location TEXT NOT NULL,
    skills TEXT NOT NULL,
    date TEXT NOT NULL,
    description TEXT NOT NULL
  )
`);

const countRow = db.prepare("SELECT COUNT(*) AS count FROM opportunities").get();

if (countRow.count === 0) {
  const insert = db.prepare(`
    INSERT INTO opportunities (title, location, skills, date, description)
    VALUES (?, ?, ?, ?, ?)
  `);

  insert.run(
    "Food Bank Helper",
    "Omaha, NE",
    "Organization, Customer Service",
    "Saturday, June 15",
    "Help sort donated food and prepare pickup boxes for local families."
  );

  insert.run(
    "Park Cleanup Crew",
    "Lincoln, NE",
    "Outdoor Work, Teamwork",
    "Sunday, June 16",
    "Join a local cleanup event to remove litter and improve a community park."
  );

  insert.run(
    "Animal Shelter Assistant",
    "Belleview, NE",
    "Animal Care, Patience",
    "Wednesday, June 19",
    "Support shelter staff by helping with basic cleaning, feeding, and animal socialization."
  );
}

function formatOpportunity(row) {
  return {
    id: row.id,
    title: row.title,
    location: row.location,
    skills: row.skills
      ? row.skills.split(",").map((skill) => skill.trim()).filter(Boolean)
      : [],
    date: row.date,
    description: row.description
  };
}

function normalizeSkills(skills) {
  if (Array.isArray(skills)) {
    return skills.join(", ");
  }

  if (typeof skills === "string") {
    return skills
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean)
      .join(", ");
  }

  return "";
}

function validateOpportunity(data) {
  const title = data.title?.trim();
  const location = data.location?.trim();
  const date = data.date?.trim();
  const description = data.description?.trim();
  const skills = normalizeSkills(data.skills);

  if (!title || !location || !date || !description || !skills) {
    return {
      error: "Title, location, date, description, and skills are required."
    };
  }

  return {
    title,
    location,
    date,
    description,
    skills
  };
}

app.get("/", (req, res) => {
  res.send("Volunteer Match Board API is running with SQLite.");
});

app.get("/api/opportunities", (req, res) => {
  const rows = db
    .prepare("SELECT * FROM opportunities ORDER BY id DESC")
    .all();

  res.json(rows.map(formatOpportunity));
});

app.get("/api/opportunities/:id", (req, res) => {
  const id = Number(req.params.id);

  const row = db
    .prepare("SELECT * FROM opportunities WHERE id = ?")
    .get(id);

  if (!row) {
    return res.status(404).json({ error: "Opportunity not found." });
  }

  res.json(formatOpportunity(row));
});

app.post("/api/opportunities", (req, res) => {
  const validated = validateOpportunity(req.body);

  if (validated.error) {
    return res.status(400).json({ error: validated.error });
  }

  const result = db.prepare(`
    INSERT INTO opportunities (title, location, skills, date, description)
    VALUES (?, ?, ?, ?, ?)
  `).run(
    validated.title,
    validated.location,
    validated.skills,
    validated.date,
    validated.description
  );

  const created = db
    .prepare("SELECT * FROM opportunities WHERE id = ?")
    .get(Number(result.lastInsertRowid));

  res.status(201).json(formatOpportunity(created));
});

app.put("/api/opportunities/:id", (req, res) => {
  const id = Number(req.params.id);
  const validated = validateOpportunity(req.body);

  if (validated.error) {
    return res.status(400).json({ error: validated.error });
  }

  const result = db.prepare(`
    UPDATE opportunities
    SET title = ?, location = ?, skills = ?, date = ?, description = ?
    WHERE id = ?
  `).run(
    validated.title,
    validated.location,
    validated.skills,
    validated.date,
    validated.description,
    id
  );

  if (result.changes === 0) {
    return res.status(404).json({ error: "Opportunity not found." });
  }

  const updated = db
    .prepare("SELECT * FROM opportunities WHERE id = ?")
    .get(id);

  res.json(formatOpportunity(updated));
});

app.delete("/api/opportunities/:id", (req, res) => {
  const id = Number(req.params.id);

  const result = db
    .prepare("DELETE FROM opportunities WHERE id = ?")
    .run(id);

  if (result.changes === 0) {
    return res.status(404).json({ error: "Opportunity not found." });
  }

  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`SQLite database file: ${dbPath}`);
});