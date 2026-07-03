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

