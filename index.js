// === Constants ===
const BASE = "https://fsa-puppy-bowl.herokuapp.com/api";
const COHORT = "2605-ftb-ct-web-pt-mike"; // Make sure to change this!
const API = BASE + COHORT;
async function init() {
    const player = await fetchPlayers();
    renderRoster(players);
    setupFormListener();
}

async function fetchPlayers() {
    try {
        const response = await fetch(`${API}/players`);
        const result = await response.json();

        if (!result.success) {
            throw new Error(result.error?.message || "Failed to fetch the players");
        }

        return result.data.players;
    } catch (error) {
        console.error("Error fetching players:", error);
        return []
    }
}

function renderRoster(players) {
    const rosterList = document.getElementById("roster-list");
    rosterList.innerHTML = "";

    players.forEach(player => {
        const card = createPlayerCard(player);
        rosterList.appendChild(card);
    });
}

let selectedPlayer = null;