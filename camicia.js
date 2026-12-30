



const player1 = document.querySelector(".playerACard");
const player2 = document.querySelector(".playerBCard");
const start = document.querySelector(".start");
const flow = document.querySelector(".flow");
const history = document.querySelector(".history");

let playerA = [];
let playerB = [];
let pile = [];

let gameRunning = false;
let gameId = 0;

const deck = [
    "A", "K", "Q", "J",
    "10", "9", "8", "7", "6",
    "5", "4", "3", "2"
];

const penaltyValues = {
    A: 4,
    K: 3,
    Q: 2,
    J: 1
};

function createDeck() {
    let cards = [];
    for (let i = 0; i < 4; i++) {
        cards.push(...deck);
    }
    for (let i = cards.length - 1; i > 0; i--) {
        let random = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[random]] =[cards[random], cards[i]];
    }
    return cards;
}


function getCard(player) {
    const cards = [];
    for (let i = 0; i < 10; i++) {
        cards.push(player.shift());
    }
    return cards;
}


function updateCards() {
    player1.innerHTML = "";
    player2.innerHTML = "";
    playerA.forEach(() => {
        const div = document.createElement("div");
        div.classList.add("card");
        div.classList.add("card-animation");
        div.innerText = "?";
        player1.appendChild(div);
    });
    playerB.forEach(() => {
        const div = document.createElement("div");
        div.classList.add("card");
        div.classList.add("card-animation");
        div.innerText = "?";
        player2.appendChild(div);
    });
}

// start.addEventListener("click", () => {
//     gameId++;
//     const currentGame = gameId;
//     gameRunning = true;
//     start.disabled = true;
//     pile = [];
//     flow.innerHTML = "";
//     history.innerHTML = "";
//     const cards = createDeck();
//     playerA = getCard(cards);
//     playerB = getCard(cards);
//     updateCards();
//     play(playerA, 0, currentGame);
// });

start.addEventListener("click", () => {
    const oldWinner = document.querySelector(".winner");
    if (oldWinner) {
        oldWinner.remove();
    }
    gameId++;
    const currentGame = gameId;
    gameRunning = true;
    start.disabled = true;
    pile = [];
    flow.innerHTML = "";
    history.innerHTML = "";
    const cards = createDeck();
    playerA = getCard(cards);
    playerB = getCard(cards);
    updateCards();
    play(playerA, 0, currentGame);
});


function playerselect(flag) {
    return flag === 0 ? 1 : 0;
}


function sleep(ms) {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
}

function getPlayer(flag) {
    return flag === 0 ? playerA : playerB;
}


function getPlayerName(flag) {
    return flag === 0 ? "Player A" : "Player B";
}


function penaltycard(card) {
    return penaltyValues[card] || 0;
}


function addHistory(flag) {
    const code = document.createElement("p");
    code.innerText = "==========================";
    const name = document.createElement("h2");
    name.innerText = getPlayerName(flag) + " Plays";
    const p = document.createElement("p");
    p.innerText = "Player A: " + playerA.length + " cards";
    const p2 = document.createElement("p");
    p2.innerText = "Player B: " + playerB.length + " cards";
    const p3 = document.createElement("p");
    p3.innerText = "Pile: " + pile.join(", ");
    history.appendChild(code);
    history.appendChild(name);
    history.appendChild(p);
    history.appendChild(p2);
    history.appendChild(p3);
}


async function playOneCard(flag, currentGame) {
    const player = getPlayer(flag);
    if (player.length === 0) {
        return null;
    }

    const card = player.shift();
    pile.push(card);
    updateCards();
    addHistory(flag);
    console.log(getPlayerName(flag) + ":", card);
    await showCarplaying(card, getPlayerName(flag));
    if (currentGame !== gameId) {
        return null;
    }
    return card;
}


function distributePile(flag) {
    const player = getPlayer(flag);
    player.push(...pile);
    console.log(
        getPlayerName(flag) + " collected:",
        pile
    );
    pile = [];
    updateCards();
    setTimeout(() => {
        flow.innerHTML = "";
    }, 1000);
}


async function play(player, flag, currentGame) {
    if (!gameRunning || currentGame !== gameId) {
        return;
    }
    if (playerA.length === 0 || playerB.length === 0) {
        finishGame();
        return;
    }

    let card = await playOneCard(flag, currentGame);
    if (currentGame !== gameId || card === null) {
        return;
    }
    let rotation = penaltycard(card);
    if (rotation === 0) {
        flag = playerselect(flag);
    }
    else {
        let penaltyOwner = flag;
        let responder = playerselect(flag);
        let completed = false;
        while (!completed) {
            let failed = false;
            for (let i = 0; i < rotation; i++) {
                if (currentGame !== gameId) {
                    return;
                }
                const currentPlayer = getPlayer(responder);
                if (currentPlayer.length === 0) {
                    failed = true;
                    break;
                }
                const responseCard = await playOneCard(
                    responder,
                    currentGame
                );
                if (currentGame !== gameId) {
                    return;
                }
                const newPenalty = penaltycard(responseCard);
                if (newPenalty > 0) {
                    penaltyOwner = responder;
                    responder = playerselect(responder);
                    rotation = newPenalty;
                    failed = false;
                    break;
                }

                if (i === rotation - 1) {
                    completed = true;
                }
            }
            if (failed) {
                completed = true;
            }
        }

        distributePile(penaltyOwner);
        flag = penaltyOwner;
    }
    if (playerA.length === 0 || playerB.length === 0) {
        finishGame();
        return;
    }

    if (currentGame === gameId && gameRunning) {
        await sleep(500);
        await play(getPlayer(flag), flag, currentGame);
    }
}


function finishGame() {
    gameRunning = false;
    start.disabled = false;
    let winnerMessage = "";
    if (playerA.length === 0 && playerB.length === 0) {
        winnerMessage = "Game Draw!";
    }
    else if (playerA.length === 0) {
        winnerMessage = "Player B Wins!";
    }
    else if (playerB.length === 0) {
        winnerMessage = "Player A Wins!";
    }
    const oldWinner = document.querySelector(".winner");
    if (oldWinner) {
        oldWinner.remove();
    }
    const winner = document.createElement("div");
    winner.classList.add("winner");
    winner.innerText = winnerMessage;
    document.body.appendChild(winner);
    console.log("Game Over:", winnerMessage);
}


// function finishGame() {

//     gameRunning = false;

//     // Enable the start button
//     start.disabled = false;

//     let winnerMessage = "";

//     if (playerA.length === 0 && playerB.length === 0) {

//         winnerMessage = "Game Draw!";

//     }
//     else if (playerA.length === 0) {

//         winnerMessage = "Player B is the Winner!";

//     }
//     else if (playerB.length === 0) {

//         winnerMessage = "Player A is the Winner!";

//     }

//     // Display winner
//     flow.innerHTML = "";

//     const winner = document.createElement("h1");

//     winner.innerText = winnerMessage;

//     winner.classList.add("winner");

//     flow.appendChild(winner);

//     console.log(winnerMessage);
// }



function showWinner(message) {
    flow.innerHTML = "";
    const winner = document.createElement("h1");
    winner.innerText = message;
    winner.classList.add("winner");
    flow.appendChild(winner);
}

function showCard(card) {
    const playedCard = document.createElement("div");
    playedCard.classList.add("played-card");
    playedCard.innerText = card;
    flow.appendChild(playedCard);
    requestAnimationFrame(() => {
        playedCard.classList.add("show");
    });
    setTimeout(() => {
        playedCard.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }, 500);
}


function showCarplaying(card, currentplayers) {
    return new Promise(resolve => {
        const runningcard = document.createElement("div");
        runningcard.classList.add("playing-card");
        runningcard.innerText = "?";
        document.body.appendChild(runningcard);
        if (currentplayers === "Player A") {
            runningcard.style.left = "15%";
        }
        else {
            runningcard.style.left = "75%";
        }
        runningcard.style.top = "150px";
        setTimeout(() => {
            runningcard.style.left = "48%";
            runningcard.style.top = "150px";
        }, 10);
        setTimeout(() => {
            runningcard.classList.add("rotate");
        }, 500);
        setTimeout(() => {
            runningcard.innerText = card;
        }, 1000);
        setTimeout(() => {
            showCard(card);
            runningcard.remove();
            resolve();
        }, 1500);
    });
}

