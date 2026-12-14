import "./App.css";
import { useState } from "react";
import mjpic from "./assets/mj.jpg";
import lbpic from "./assets/lb.jpg";
import kobepic from "./assets/kobe.jpg";
import shaqpic from "./assets/shaq.jpg";
import kdpic from "./assets/kd.jpg";
import currypic from "./assets/curry.jpg"
import kyriepic from "./assets/kyrie.png"
import sgapic from "./assets/sga.jpg"
import logo from "./assets/logo.png";


function Player({
  name,
  team,
  position,
  playerImage,
  rating
}) {
  return (
    <div className="player-item">
      <img
        className="player-image"
        src={playerImage}
        alt={name}
      />
      <p><strong>{name}</strong></p>
      <p>Team: {team}</p>
      <p>Position: {position}</p>
      <p className="player-rating">Rating: {rating}/10</p>
    </div>
  );
}

function PlayerCollection({ players }) {
  return (
    <div className="player-list">
      {players.map((player) => {
        return (
          <Player
            key={player.id}
            name={player.name}
            team={player.team}
            position={player.position}
            playerImage={player.playerImage}
            rating={player.rating}
          />
        );
      })}
    </div>
  );
}


function App() {
  const [players] = useState([{
    id: 1,
    name: "Michael Jordan",
    team: "Chicago Bulls",
    position: "Shooting Guard",
    playerImage: mjpic,
    rating: 10,
  },
  {
    id: 2,
    name: "LeBron James",
    team: "Los Angeles Lakers",
    position: "Small Forward",
    playerImage: lbpic,
    rating: 9,
  },
  {
    id: 3,
    name: "Kobe Bryant",
    team: "Los Angeles Lakers",
    position: "Shooting Guard",
    playerImage: kobepic,
    rating: 9,
  },
  {
    id: 4,
    name: "Shaquille O'Neal",
    team: "Los Angeles Lakers",
    position: "Center",
    playerImage: shaqpic,
    rating: 8,
  },
  {
    id: 5,
    name: "Kevin Durant",
    team: "Houston Rockets",
    position: "Small Forward",
    playerImage: kdpic,
    rating: 9,
  },
  {
    id: 6,
    name: "Stephen Curry",
    team: "Golden State Warriors",
    position: "Point Guard",
    playerImage: currypic,
    rating: 9,
  },
  {
    id: 7,
    name: "Kyrie Irving",
    team: "Dallas Mavericks",
    position: "Point Guard",
    playerImage: kyriepic,
    rating: 7,
  },
  {
    id: 8,
    name: "Shai Gilgeous-Alexander",
    team: "Oklahoma City Thunder",
    position: "Small Forward",
    playerImage: sgapic,
    rating: 8,
  },
  ]);
  const [selectedTeam, setSelectedTeam] = useState("All");

  const filteredPlayers =
    selectedTeam === "All"
      ? players
      : players.filter((player) => {
        return player.team === selectedTeam;
      });
  return (
    <>
      <header className="site-header">
        <img
          className="site-logo"
          src={logo}
          alt="HoopVault Logo"
        />


        <div>
          <h1>HoopVault</h1>
          <p>Welcome to the NBA Player Collection</p>
        </div>
        <p className="player-count">
          Total Players: {filteredPlayers.length}
        </p>
      </header>
      <div className="filter-buttons">
        <button onClick={() => setSelectedTeam("All")}>
          All
        </button>


        <button onClick={() => setSelectedTeam("Chicago Bulls")}>
          Chicago Bulls
        </button>

        <button onClick={() => setSelectedTeam("Los Angeles Lakers")}>
          Los Angeles Lakers
        </button>

        <button onClick={() => setSelectedTeam("Golden State Warriors")}>
          Golden State Warriors
        </button>

        <button onClick={() => setSelectedTeam("Dallas Mavericks")}>
          Dallas Mavericks
        </button>
        <button onClick={() => setSelectedTeam("Oklahoma City Thunder")}>
          Oklahoma City Thunder
        </button>
        <button onClick={() => setSelectedTeam("Houston Rockets")}>
          Houston Rockets
        </button>
      </div>
      <PlayerCollection players={filteredPlayers} />
    </>
  );
}

export default App;