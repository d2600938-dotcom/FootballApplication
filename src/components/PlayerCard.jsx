import React from "react";
import { useState } from "react";
import "./PlayerCard.css";
export function PlayerCard({
  image,
  name,
  age,
  glory,
  socialMedia,
  goal,
  assist,
  appereance,
  trophie,
}) {
  const [showState, setShowState] = useState(false);
  return (
    <>
      <div className="footballer_card">
        <img src={image} alt={name} />
        <h3>{name}</h3>
        <p>Age:{age}</p>
        <p>Achivement:{glory}</p>
        <a href={socialMedia}>Instagram</a>
        <button
          className="playerstate"
          onClick={() => setShowState(!showState)}
        >
          {showState ? "Hide States" : "Show States"}
        </button>
      </div>

      {showState && (
        <div className="states">
          <ul>
            <li>Goals:{goal}</li>
            <li>Assists:{assist}</li>
            <li>Appereances:{appereance}</li>
            <li>Trophies:{trophie}</li>
          </ul>
        </div>
      )}
    </>
  );
}
