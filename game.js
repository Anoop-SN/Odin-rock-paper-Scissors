// Score Tracking
let humanScore = 0;
let computerScore = 0;

// Computer Choice logic
function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

// Human Choice Logic
function getHumanChoice() {
    let choice = prompt("Enter your choice (rock, paper, or scissors):");
    return choice;
}

// Single round logic
function playRound(humanChoice, computerChoice) {
    const human = humanChoice.toLowerCase();
    const computer = computerChoice;

    if (human === computer) {
        console.log(`It's a tie! Both chose ${human}.`);
        return; 
    }

    if (
        (human === "rock" && computer === "scissors") ||
        (human === "paper" && computer === "rock") ||
        (human === "scissors" && computer === "paper")
    ) {
        // Increment score BEFORE returning
        humanScore++;
        console.log(`You win! ${human} beats ${computer}.`);
    } else {
        computerScore++;
        console.log(`You lose! ${computer} beats ${human}.`);
    }
}

// Score display logic
function score_display() {
    console.log(`Current Score -> Human: ${humanScore} | Computer: ${computerScore}`);
}

// 5 rounds logic
function playGame() {
    for (let i = 1; i <= 5; i++) {
        console.log(`--- Round ${i} ---`);
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        
        playRound(humanSelection, computerSelection);
        score_display();
    }

    // Final result after 5 rounds
    console.log("=== FINAL RESULT ===");
    if (humanScore > computerScore) {
        console.log("Victory! You won the match!");
    } else if (computerScore > humanScore) {
        console.log("Defeat! The machine has won.");
    } else {
        console.log("It's a draw match!");
    }
}

playGame();