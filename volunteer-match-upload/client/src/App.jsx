import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/opportunities")
      .then((response) => response.json())
      .then((data) => {
        setOpportunities(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching opportunities:", error);
        setLoading(false);
      });
  }, []);

  return (
    <main className="page">
      <section className="hero">
        <p className="tag">Tech Exercise Part 2</p>
        <h1>Volunteer Match Board</h1>
        <p>
          A partially running React and Node/Express prototype for discovering
          local volunteer opportunities.
        </p>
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
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="map-placeholder">
        <h2>Map Integration Coming Soon</h2>
        <p>
          Future versions will use the Google Maps API to show nearby volunteer
          opportunities on an interactive map.
        </p>
      </section>
    </main>
  );
}

export default App;