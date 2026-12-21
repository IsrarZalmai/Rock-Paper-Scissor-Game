const playGameBtn = document.getElementById("play-btn") 
const humanChoiceEl = document.getElementById("humanChoice-el");
const computerChoiceEl = document.getElementById("computerChoice-el");
const gameResultEl = document.getElementById("gameResult-el");
const gameOptions = ["rock", "paper", "scissor"];
let computerRandomChoice = "";
let userChoice = "";
const userScoreEl = document.getElementById("humanScore-el")
const computerScoreEl = document.getElementById("computerScore-el")
const gameOverEl = document.getElementById("game-over-el")
const gameFinalResultEl = document.getElementById("gameFinalResult")
const gameCountEl = document.getElementById("gameCount-el")
const beats = { rock: "scissor", paper: "rock", scissor: "paper"};
let userScore = 0
let computerScore = 0
let gameRound = 0
function playGame() {
    userChoice = prompt("What is your choice?");
    if (userChoice === null) {
        return
    }
    let userChoiceLowerCase = userChoice.trim().toLowerCase()
    if (!gameOptions.includes(userChoiceLowerCase)) {
        alert("Wrong input. Please write either (rock, paper, scissor)")
        return
    }
    humanChoiceEl.textContent = ""
    computerChoiceEl.textContent = ""
    gameResultEl.textContent = ""
    gameFinalResultEl.textContent = ""
    gameOverEl.textContent = ""
    playGameBtn.textContent = "Play"
    gameRound += 1
    if (gameRound < 6 ) {
        computerRandomChoice = Math.floor(Math.random() * 3);
        const computerChoice = gameOptions[computerRandomChoice]
        humanChoiceEl.textContent = "Your choice: " +  userChoiceLowerCase;
        computerChoiceEl.textContent = "Robot's choice: " +  computerChoice;
        if (userChoiceLowerCase === computerChoice) {
            gameResultEl.textContent = "Draw Game"
        }
        else if (beats[userChoiceLowerCase] === computerChoice ){
            gameResultEl.textContent = `${userChoice} beats ${computerChoice}. You Won`
            userScore += 1 
        }
        else if (beats[computerChoice] === userChoiceLowerCase ){
            gameResultEl.textContent = `${computerChoice} beats ${userChoiceLowerCase}. Robot Won`
            computerScore += 1 
        }
        gameCountEl.innerHTML = `Game: ${gameRound} / 5`
        userScoreEl.innerHTML = "Your score: " + userScore
        computerScoreEl.innerHTML = "Robot's score: " + computerScore
        if (gameRound === 5) {
            gameRound = 0
            playGameBtn.textContent = "Play Again"
            gameOverEl.innerHTML = "Game Over"
            if (userScore === computerScore) {
                gameFinalResultEl.innerHTML = "Game Drew."
            }
            else if (userScore > computerScore) {
                gameFinalResultEl.innerHTML = "You Won"
            }
            else {
                gameFinalResultEl.innerHTML = "Robot Won"
            }
            userScore = 0
            computerScore = 0
        }
    }
    
}
