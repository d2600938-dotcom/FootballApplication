import React from "react";

export function Fixtures({ match }) {
  return (
    <li className="vs">
      <span className="team">
        {match.team.home.name}vs{match.team.away.name}
      </span>
      <span className="dateofmatch">
        {new Date(match.fixture.date).toLocaleString()}
      </span>
    </li>
  );
}
