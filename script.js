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

function updateDOM(humanScore, computerScore, humanChoice, computerChoice) {
    let playerScoreElement = document.querySelector(".player-score");
    let computerScoreElement = document.querySelector(".computer-score");
    let playerChoiceElement = document.querySelector(".player-choice");
    let computerChoiceElement = document.querySelector(".computer-choice");

    playerScoreElement.textContent = humanScore;
    computerScoreElement.textContent = computerScore;
    playerChoiceElement.textContent = humanChoice;
    computerChoiceElement.textContent = computerChoice;
}

function resetDOM(humanChoice, computerChoice) {

    const headingElement = document.querySelector("h2");
    const MESSAGE = "Choose your move"

    if (humanScore === 5) {
        setTimeout(() => {
            humanScore = 0;
            computerScore = 0;
            headingElement.innerHTML = MESSAGE;
            humanChoice.innerHTML = "";
            computerChoice.innerHTML = "";
        }, 3000);

        headingElement.innerHTML = "Congratulations You Win"

    } else if (computerScore === 5) {
        setTimeout(() => {
            humanScore = 0;
            computerScore = 0;
            headingElement.innerHTML = MESSAGE;
            humanChoice.innerHTML = "";
            computerChoice.innerHTML = "";
        }, 3000);

        headingElement.innerHTML = "Unfortunately You lose"
    }


}

function playGame() {

    const moves = document.querySelector(".buttons");

    moves.addEventListener("click", (e) => {
        const computerSelection = getComputerChoice();
        let humanSelection = e.target.id;
        console.log(playRound(humanSelection, computerSelection))
    })

}

function playRound(humanChoice, computerChoice) {

    if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {

        humanScore = humanScore + 1;

        resetDOM(humanChoice, computerChoice)
        updateDOM(humanScore, computerScore, humanChoice, computerChoice)

    } else if (humanChoice === computerChoice) {

        resetDOM(humanChoice, computerChoice)
        updateDOM(humanScore, computerScore, humanChoice, computerChoice)

    } else {

        computerScore = computerScore + 1;

        resetDOM(humanChoice, computerChoice)
        updateDOM(humanScore, computerScore, humanChoice, computerChoice)
        

    }
}

playGame();