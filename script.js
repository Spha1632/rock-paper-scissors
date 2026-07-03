let humanScore = 0;
let computerScore = 0;

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

function getComputerChoice() {

    function getRandomInt(max) {
        return Math.floor(Math.random() * max);
    }

    const randmonInt = getRandomInt(3);

    switch (randmonInt) {
        case 0:
            return "rock";
            break;
        case 1:
            return "paper";
            break;
        case 2:
            return "scissors";
            break;
        default:
            break;
    }

}

function getHumanChoice() {

    let choice = prompt("Please choose your move (Rock, Paper, Scissors)").toLowerCase()

    return choice;
}

function playRound(humanChoice, computerChoice) {

    if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {

        return `
        You: ${humanChoice}
        Computer: ${computerChoice}
        Congrats! ${humanChoice} beats ${computerChoice}`;

    } else if (humanChoice === computerChoice) {

        return `
        You: ${humanChoice}
        Computer: ${computerChoice}
        It's a tie`;

    } else {

        return `
        You: ${humanChoice}
        Computer: ${computerChoice}
        You lose! ${computerChoice} beats ${humanChoice}`;

    }
}

console.log(playRound(humanSelection, computerSelection));

