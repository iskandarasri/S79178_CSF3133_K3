// ---------- STATE VARIABLES ----------
let wins = 0;
let losses = 0;
let draws = 0;
let results = [];        // stores "Win" / "Lose" / "Draw" 
let roundNumber = 0;
let gameStarted = false; 

// startGame(): validate name, set welcome text, record start time
function startGame() {
    const name = document.getElementById("playerName").value.trim();

    // Validation: empty name -> alert and stop
    if (name === "") {
        alert("Please enter your name.");
        return;
    }

    // Welcome message
    document.getElementById("welcome").innerHTML = "Welcome, " + name + "!";

    // Record start date/time using Date()
    document.getElementById("startTime").innerHTML =
        "Started: " + new Date();

    gameStarted = true;
}

// getComputerChoice(): random rock / paper / scissors
function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    // Math.random() gives 0–0.999…; *3 gives 0–2.999…; floor gives 0,1,2
    const index = Math.floor(Math.random() * 3);
    return choices[index];
}

// playRound(playerChoice): run one round of the game
function playRound(playerChoice) {
    // game must have started
    if (!gameStarted) {
        alert("Click Start Game first.");
        return;
    }

    const computerChoice = getComputerChoice();

    // Determine the winner using if...else
    let outcome; 
    if (playerChoice === computerChoice) {
        outcome = "Draw";
    } else if (
        (playerChoice === "rock"     && computerChoice === "scissors") ||
        (playerChoice === "scissors" && computerChoice === "paper")    ||
        (playerChoice === "paper"    && computerChoice === "rock")
    ) {
        outcome = "Win";
    } else {
        outcome = "Lose";
    }

    // Update images 
    document.getElementById("playerImg").src   = playerChoice   + ".png";
    document.getElementById("computerImg").src = computerChoice + ".png";

    // Show result text 
    const resultEl = document.getElementById("result");
    resultEl.innerHTML = "You chose " + playerChoice +
                         " — Computer chose " + computerChoice +
                         " — You " + outcome + "!";

    if (outcome === "Win") {
        resultEl.style.color = "green";
        wins++;
    } else if (outcome === "Lose") {
        resultEl.style.color = "red";
        losses++;
    } else {
        resultEl.style.color = "grey";
        draws++;
    }

    // Update scoreboard
    document.getElementById("wins").innerHTML   = wins;
    document.getElementById("losses").innerHTML = losses;
    document.getElementById("draws").innerHTML  = draws;

    // Store outcome in the results array
    results.push(outcome);
    roundNumber++;

    // Append a new row to the history table
    const row = "<tr>" +
                "<td>" + roundNumber   + "</td>" +
                "<td>" + playerChoice  + "</td>" +
                "<td>" + computerChoice+ "</td>" +
                "<td>" + outcome       + "</td>" +
                "</tr>";
    document.getElementById("historyBody").innerHTML += row;
}

// showSummary(): count wins with a for loop; Math.round() percentage
function showSummary() {
    if (results.length === 0) {
        alert("Play at least one round first.");
        return;
    }

    // Count wins using a for loop (as required by the spec)
    let winCount = 0;
    for (let i = 0; i < results.length; i++) {
        if (results[i] === "Win") {
            winCount++;
        }
    }

    const percentage = Math.round((winCount / results.length) * 100);

    alert("You played " + results.length +
          " rounds and won " + percentage + "%");
}

// resetGame(): clear all scores, results, table and messages
function resetGame() {
    wins = 0;
    losses = 0;
    draws = 0;
    roundNumber = 0;
    results = [];
    gameStarted = false;

    document.getElementById("wins").innerHTML   = 0;
    document.getElementById("losses").innerHTML = 0;
    document.getElementById("draws").innerHTML  = 0;

    document.getElementById("historyBody").innerHTML = "";
    document.getElementById("result").innerHTML      = "";
    document.getElementById("welcome").innerHTML     = "";
    document.getElementById("startTime").innerHTML   = "";
    document.getElementById("playerName").value      = "";

    // Reset images to the default
    document.getElementById("playerImg").src   = "rock.png";
    document.getElementById("computerImg").src = "rock.png";
}