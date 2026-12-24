const game = document.getElementById("game");

const width = 16;
const height = 12;

let selectedBlock = "grass";

let player = {
    x: 8,
    y: 5
};

let world = [];

for (let y = 0; y < height; y++) {
    let row = [];

    for (let x = 0; x < width; x++) {
        if (y < 8) {
            row.push("air");
        } else if (y === 8) {
            row.push("grass");
        } else if (y < 10) {
            row.push("dirt");
        } else {
            row.push("stone");
        }
    }

    world.push(row);
}

function selectBlock(block) {
    selectedBlock = block;

    document.querySelectorAll(".toolbar button")
        .forEach(button => {
            button.classList.toggle(
                "active",
                button.textContent.toLowerCase()
                    .includes(block)
            );
        });
}

function renderWorld() {
    game.innerHTML = "";

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const block = document.createElement("div");

            block.className = "block " + world[y][x];

            if (player.x === x && player.y === y) {
                block.className = "block player";
            }

            block.addEventListener("click", () => {
                if (player.x === x && player.y === y) return;

                world[y][x] = selectedBlock;
                renderWorld();
            });

            block.addEventListener("contextmenu", event => {
                event.preventDefault();

                world[y][x] = "air";
                renderWorld();
            });

            game.appendChild(block);
        }
    }
}

document.addEventListener("keydown", event => {
    let newX = player.x;
    let newY = player.y;

    switch (event.key.toLowerCase()) {
        case "w":
            newY--;
            break;

        case "s":
            newY++;
            break;

        case "a":
            newX--;
            break;

        case "d":
            newX++;
            break;
    }

    if (
        newX >= 0 &&
        newX < width &&
        newY >= 0 &&
        newY < height &&
        world[newY][newX] === "air"
    ) {
        player.x = newX;
        player.y = newY;
    }

    renderWorld();
});

selectBlock("grass");
renderWorld();