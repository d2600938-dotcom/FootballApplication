import React, { useState } from "react";
import { Fixtures } from "./Fixtures";

export function FootballFixtures() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchMatches = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost:5000/api/fixtures");
      const data = await response.json();

      if (response.fixtures && data.fixtures.length > 0) {
        setMatches(data.fixtures);
      } else {
        setError("No fixtures found.");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to fetch fixtures from server.");
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: "20px" }}>
      {!matches.length ? (
        <button onClick={fetchMatches}>Show Fixtures</button>
      ) : (
        <button onClick={() => setMatches([])}>Hide Fixtures</button>
      )}

      {loading && <p>Loading fixtures...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul className="mt-6 space-y-4">
        {matches.map((match) => (
          <Fixtures key={match.id} match={match} />
        ))}
      </ul>
    </div>
  );
}
