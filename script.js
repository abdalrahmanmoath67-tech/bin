const games = [
    {
        name: "Snake",
        category: "Arcade",
        icon: "🐍"
    },
    {
        name: "2048",
        category: "Puzzle",
        icon: "🧩"
    },
    {
        name: "Memory Cards",
        category: "Brain",
        icon: "🧠"
    },
    {
        name: "Racing",
        category: "Racing",
        icon: "🏎️"
    },
    {
        name: "Basketball",
        category: "Sports",
        icon: "🏀"
    },
    {
        name: "Tic Tac Toe",
        category: "Puzzle",
        icon: "❌"
    },
    {
        name: "Space Shooter",
        category: "Action",
        icon: "🚀"
    },
    {
        name: "Chess",
        category: "Strategy",
        icon: "♟️"
    }
];

const gamesContainer = document.getElementById("games");
const searchInput = document.getElementById("search");

function displayGames(list) {
    gamesContainer.innerHTML = "";

    if (list.length === 0) {
        gamesContainer.innerHTML =
            "<p>No games found.</p>";
        return;
    }

    list.forEach(game => {
        const card = document.createElement("div");
        card.className = "game-card";

        card.innerHTML = `
            <div class="game-icon">${game.icon}</div>
            <h3>${game.name}</h3>
            <p>${game.category}</p>
            <button type="button">Coming Soon</button>
        `;

        gamesContainer.appendChild(card);
    });
}

searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();

    const filteredGames = games.filter(game =>
        game.name.toLowerCase().includes(query) ||
        game.category.toLowerCase().includes(query)
    );

    displayGames(filteredGames);
});

displayGames(games);
