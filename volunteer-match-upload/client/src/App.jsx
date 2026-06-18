import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api/opportunities";

const emptyForm = {
  title: "",
  location: "",
  date: "",
  skills: "",
  description: ""
};

function App() {
  const [opportunities, setOpportunities] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  function loadOpportunities() {
    setLoading(true);

    fetch(API_URL)
      .then((response) => response.json())
      .then((data) => {
        setOpportunities(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching opportunities:", error);
        setMessage("Could not load opportunities.");
        setLoading(false);
      });
  }

  useEffect(() => {
    loadOpportunities();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value
    }));
  }

  function resetForm() {
    setFormData(emptyForm);
    setEditingId(null);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const method = editingId ? "PUT" : "POST";
    const url = editingId ? `${API_URL}/${editingId}` : API_URL;

    fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Save failed.");
        }

        return response.json();
      })
      .then(() => {
        setMessage(editingId ? "Opportunity updated." : "Opportunity added.");
        resetForm();
        loadOpportunities();
      })
      .catch((error) => {
        console.error("Error saving opportunity:", error);
        setMessage("Could not save opportunity.");
      });
  }

  function startEditing(opportunity) {
    setEditingId(opportunity.id);

    setFormData({
      title: opportunity.title,
      location: opportunity.location,
      date: opportunity.date,
      skills: opportunity.skills.join(", "),
      description: opportunity.description
    });

    setMessage(`Editing: ${opportunity.title}`);
  }

  function deleteOpportunity(id) {
    fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Delete failed.");
        }

        setMessage("Opportunity deleted.");
        loadOpportunities();
      })
      .catch((error) => {
        console.error("Error deleting opportunity:", error);
        setMessage("Could not delete opportunity.");
      });
  }

  return (
    <main className="page">
      <section className="hero">
        <p className="tag">Tech Exercise Part 3</p>
        <h1>Volunteer Match Board</h1>
        <p>
          A functioning React and Node/Express application that reads, creates,
          updates, and deletes volunteer opportunity data stored in a SQLite
          database.
        </p>
      </section>

      <section className="panel">
        <h2>{editingId ? "Edit Opportunity" : "Add Opportunity"}</h2>

        <form className="form" onSubmit={handleSubmit}>
          <label>
            Title
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Food Bank Helper"
              required
            />
          </label>

          <label>
            Location
            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Omaha, NE"
              required
            />
          </label>

          <label>
            Date
            <input
              name="date"
              value={formData.date}
              onChange={handleChange}
              placeholder="Saturday, June 15"
              required
            />
          </label>

          <label>
            Skills
            <input
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="Teamwork, Organization"
              required
            />
          </label>

          <label className="full-width">
            Description
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the volunteer opportunity."
              required
            />
          </label>

          <div className="button-row">
            <button type="submit">
              {editingId ? "Save Changes" : "Add Opportunity"}
            </button>

            {editingId && (
              <button className="secondary" type="button" onClick={resetForm}>
                Cancel Edit
              </button>
            )}
          </div>
        </form>

        {message && <p className="message">{message}</p>}
      </section>

      <section className="section">
        <h2>Available Opportunities</h2>

        {loading ? (
          <p>Loading opportunities...</p>
        ) : (
          <div className="cards">
            {opportunities.map((opportunity) => (
              <article className="card" key={opportunity.id}>
                <h3>{opportunity.title}</h3>
                <p className="location">{opportunity.location}</p>
                <p>{opportunity.description}</p>
                <p>
                  <strong>Date:</strong> {opportunity.date}
                </p>
                <p>
                  <strong>Skills:</strong> {opportunity.skills.join(", ")}
                </p>

                <div className="card-actions">
                  <button onClick={() => startEditing(opportunity)}>
                    Edit
                  </button>

                  <button
                    className="danger"
                    onClick={() => deleteOpportunity(opportunity.id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="database-note">
        <h2>Database Connected</h2>
        <p>
          This page is no longer using hard-coded frontend data. The volunteer
          opportunities are stored in a SQLite database and modified through API
          requests.
        </p>
      </section>
    </main>
  );
}

export default App;