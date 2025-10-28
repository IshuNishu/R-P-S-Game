let userScore = 0;
let compScore = 0;

// Element selections (Assumed these IDs exist in your HTML)
const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");
const modeBtn = document.querySelector("#mode"); // Assuming this exists for the theme toggle

// Function to generate the computer's choice
const genCompChoice = () => {
    // FIX: Changed "scissor" to "scissors" to match the logic below
    const options = ["rock", "paper", "scissors"]; 
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};

// Function for a draw game
const drawGame = () => {
    msg.innerText = "Game Was Draw! Play Again";
    msg.style.backgroundColor = "grey";
};

// Function to show the winner and update scores
const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        // Updated text for consistency
        userScorePara.innerText = userScore; 
        msg.innerText = `You Win! Your ${userChoice} beats ${compChoice}.`;
        msg.style.backgroundColor = "green";
    } else {
        compScore++;
        // Updated text for consistency
        compScorePara.innerText = compScore;
        msg.innerText = `You Lose! ${compChoice} beats your ${userChoice}.`;
        msg.style.backgroundColor = "red";
    }
};

// Function to run the game logic
const playGame = (userChoice) => {
    const compChoice = genCompChoice();

    if (userChoice === compChoice) {
        // Draw condition
        drawGame();
    } else {
        let userWin = true;

        // Determine if the user wins
        if (userChoice === "rock") {
            // Rock beats scissors, loses to paper
            userWin = compChoice === "scissors" ? true : false; 
        } else if (userChoice === "paper") {
            // Paper beats rock, loses to scissors
            userWin = compChoice === "rock" ? true : false;
        } else { // userChoice must be "scissors"
            // Scissors beats paper, loses to rock
            userWin = compChoice === "paper" ? true : false;
        }

        showWinner(userWin, userChoice, compChoice);
    }
};

// ----------------------------------------------------------------------
// Event Listeners
// ----------------------------------------------------------------------

// 1. Game Choices
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});

// 2. Theme Toggle
let currMode = "light";

modeBtn.addEventListener("click", () => {
    if (currMode === "light") {
        currMode = "dark";
        // Use document.body.classList.add('dark-mode') for better CSS handling
        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";
    } else {
        currMode = "light";
        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";
    }
    console.log("Current mode:", currMode);
});