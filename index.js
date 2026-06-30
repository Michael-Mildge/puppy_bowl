// === Constants ===
const BASE = "https://fsa-puppy-bowl.herokuapp.com/api";
const COHORT = "2605-ftb-ct-web-pt-mike"; // Make sure to change this!
const API = BASE + "/" + COHORT;

let selectedPlayer = null;

async function init() {
    try {console.log("Initializing...");
    const players  = await fetchPlayers();
    renderRoster(players);
    setupFormListener();
    console.log("App initialized successfully!");
    } catch (error) {
        console.error("Failed to initialize:", error);
    }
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

async function addPuppy(name, breed)    {
    try {
        const response = await fetch(`${API}/players`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: name,
                breed: breed
            })
        });
        const result = await response.json();

        if (result.success) {
            const updatedPlayers= await fetchPlayers();
            renderRoster(updatedPlayers);
        } else {
            console.error("Failed to add puppy:", result.error);
        }
    } catch (error) {
        console.error("Error adding puppy:", error);
    }
}

async function removePuppy(id)  {
    try {
        const response = await fetch(`${API}/players/${id}`, {
            method: "DELETE"
        });
        const result = await response.json();

        if (result.success) {
            const updatedPlayers = await fetchPlayers();
            renderRoster(updatedPlayers);
            selectedPlayer = null;
            renderDetails(null);
        } else {
            console.error("Failed to remove puppy");
        }
    } catch (error) {
        console.error("Error removing puppy:", error);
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

function createPlayerCard(player) {
    const card = document.createElement("div");
    card.className = "player-card";

    card.innerHTML = `
    <img src="${player.imageUrl || 'https://via.placeholder.com/150?text=No+Image'}"
        alt="${player.name}">
    <h3>${player.name}</h3>
 `;

 card.addEventListener("click", () => {
    selectPlayer(player);
 });

 return card;
}

function selectPlayer(player) {
    selectedPlayer = player;
    renderDetails(player);
}

function renderDetails(player) {
    const detailsContent = document.getElementById("details-content");

    if (!player) {
        detailsContent.innerHTML = "<p>Please select a puppy from the roster.</p>";
        return;
    }

    const teamName = player.teamId ? `Team ${player.teamId}` : "Unassigned";

    detailsContent.innerHTML = `
    <h3>${player.name}</h3>
    <img src="${player.imageUrl || 'https://via.placeholder.com/300?text=No+Image'}"
        alt="${player.name}" style="max-width:100%;">
    <p><strong>ID:</strong> ${player.id}</p>
    <p><strong>Breed:</strong> ${player.breed}</p>
    <p><strong>Status:</strong> ${player.status}</p>
    <p><strong>Team:</strong> ${teamName}</p>

    <button id="remove-btn">Remove from Roster</button>
    `;

    document.getElementById("remove-btn").addEventListener("click", () => {
        removePuppy(player.id);
    });
}

function setupFormListener() {
    const form = document.getElementById("puppy-form");

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const breed = document.getElementById("breed").value.trim();

        if (!name || !breed)   return;
        
        await addPuppy(name, breed);
        
        form.reset();
        });
}


document.addEventListener("DOMContentLoaded", init);