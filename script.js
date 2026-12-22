const games = [
    {
        name: "Snake",
        category: "Arcade",
        icon: "🐍",
        url: "games/snake.html"
    },
    {
        name: "2048",
        category: "Puzzle",
        icon: "🧩",
        url: "#"
    },
    {
        name: "Memory Cards",
        category: "Brain",
        icon: "🧠",
        url: "#"
    },
    {
        name: "Racing",
        category: "Racing",
        icon: "🏎️",
        url: "#"
    },
    {
        name: "Basketball",
        category: "Sports",
        icon: "🏀",
        url: "#"
    },
    {
        name: "Tic Tac Toe",
        category: "Puzzle",
        icon: "❌",
        url: "#"
    },
    {
        name: "Space Shooter",
        category: "Action",
        icon: "🚀",
        url: "#"
    },
    {
        name: "Chess",
        category: "Strategy",
        icon: "♟️",
        url: "#"
    }
];

const gamesContainer = document.getElementById("games");
const searchInput = document.getElementById("search");

function displayGames(list) {
    gamesContainer.innerHTML = "";

    if (list.length === 0) {
        gamesContainer.innerHTML = "<p>No games found.</p>";
        return;
    }

    list.forEach(game => {
        const card = document.createElement("div");
        card.className = "game-card";

        card.innerHTML = `
            <div class="game-icon">${game.icon}</div>
            <h3>${game.name}</h3>
            <p>${game.category}</p>
            ${
                game.url !== "#"
                ? `<a class="play-button" href="${game.url}">Play Now</a>`
                : `<button disabled>Coming Soon</button>`
            }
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
