let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {

    function getRandomInt(max) {
        return Math.floor(Math.random() * max);
    }

    const randmonInt = getRandomInt(3);

    switch (randmonInt) {
        case 0:
            return "rock";
        case 1:
            return "paper";
        case 2:
            return "scissors";
        default:
            break;
    }

}

function playGame() {

    const moves = document.querySelector(".buttons");
    const computerSelection = getComputerChoice();

    moves.addEventListener("click", (e) => {
        let humanSelection = e.target.id;
        console.log(playRound(humanSelection, computerSelection))
    })

}

function playRound(humanChoice, computerChoice) {

    let choiceMade = `
            You chose: ${humanChoice}
            Computer chose: ${computerChoice}
        `;

    if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {

        humanScore = humanScore + 1;

        return `
        ${choiceMade}
        Congrats! ${humanChoice} beats ${computerChoice}
        
        Score: Player - ${humanScore} | Computer - ${computerScore}
        `;

    } else if (humanChoice === computerChoice) {

        return `
        ${choiceMade}
        It's a tie
        
        Score: Player - ${humanScore} | Computer - ${computerScore}
        `;

    } else {

        computerScore = computerScore + 1;

        return `
        ${choiceMade}
        You lose! ${computerChoice} beats ${humanChoice}
        
        Score: Player - ${humanScore} | Computer - ${computerScore}
        `;

    }
}

playGame();