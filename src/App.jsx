import React, { useState, useEffect } from "react";
import { PlayerCard } from "./components/PlayerCard";
import { FootballFixtures } from "./components/FootballFixtures";
import { Counter } from "./components/Counter";
import "./App.css";
function App() {
  //theme toggle setting
  const [theme, setTheme] = useState("light");
  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };
  //fetching footballer data from local storage api
  const [footballer, setfootballer] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/players")
      .then((res) => res.json())
      .then((data) => setfootballer(data))
      .catch((err) => console.error(err));
  }, []);
  return (
    <>
      <div className={theme}>
        <button onClick={toggleTheme} className="togglebtn">
          Switch Theme to {theme === "light" ? "dark" : "light"}
        </button>

        <div className="pleyerinfo">
          {footballer.map((player) => (
            <PlayerCard
              image={player.img}
              key={player.id}
              name={player.name}
              age={player.age}
              glory={player.biggestAchievement}
              socialMedia={player.instagram}
              goal={player.goals}
              assist={player.assists}
              appereance={player.appearances}
              trophie={player.trophies}
            />
          ))}
        </div>
        <div className="upcommingfootballFixtures">
          <FootballFixtures />
        </div>
        <div className="counterInApp">
          <Counter />
        </div>
      </div>
    </>
  );
}
export default App;
