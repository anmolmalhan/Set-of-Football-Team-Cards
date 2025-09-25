const footballTeam = {
  team: "Argentina",
  year: 1986,
  headCoach: "Carlos Bilardo",
  players: [
    { name: "Sergio Batista", position: "midfielder", isCaptain: false },
    { name: "Diego Maradona", position: "midfielder", isCaptain: true },
    { name: "Oscar Ruggeri", position: "defender", isCaptain: false },
    { name: "Nery Pumpido", position: "goalkeeper", isCaptain: false }
  ]
};

document.getElementById("team").textContent = footballTeam.team;
document.getElementById("year").textContent = footballTeam.year;
document.getElementById("head-coach").textContent = footballTeam.headCoach;

const positionSelect = document.getElementById("players");
const playerCardsElem = document.getElementById("player-cards");

function renderPlayerCards(playersArray) {
  playerCardsElem.innerHTML = "";
  playersArray.forEach(player => {
    const playerDiv = document.createElement("div");
    playerDiv.className = "player-card";
    let header = player.isCaptain
      ? `<h2>(Captain) ${player.name}</h2>`
      : `<h2>${player.name}</h2>`;
    playerDiv.innerHTML = `${header}<p>Position: ${player.position}</p>`;
    playerCardsElem.appendChild(playerDiv);
  });
}

renderPlayerCards(footballTeam.players);

positionSelect.addEventListener("change", function () {
  const selected = positionSelect.value;
  if (selected === "all") {
    renderPlayerCards(footballTeam.players);
  } else {
    const filtered = footballTeam.players.filter(
      player => player.position === selected
    );
    renderPlayerCards(filtered);
  }
});
