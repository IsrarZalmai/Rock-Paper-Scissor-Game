let playGameBtn = document.getElementById("play-btn") 
let humanChoiceEl = document.getElementById("humanChoice-el");
let computerChoiceEl = document.getElementById("computerChoice-el");
let gameResultEl = document.getElementById("gameResult-el");
let game_options = ["rock", "paper", "scissor"];
let computer_random_choice = "";
let user_choice = "";
let user_scoreEl = document.getElementById("humanScore-el")
let computer_scoreEl = document.getElementById("computerScore-el")
let gameOverEl = document.getElementById("game-over-el")
let gameFinalResultEl = document.getElementById("gameFinalResult")
let gameCountEl = document.getElementById("gameCount-el")
let userScore = 0
let computerScore = 0
let gameRound = 0
function playGame() {
    humanChoiceEl.innerHTML = ""
    computerChoiceEl.innerHTML = ""
    gameResultEl.innerHTML = ""
    gameFinalResultEl.innerHTML = ""
    gameOverEl.innerHTML = ""
    gameRound += 1
    if (gameRound < 6 ) {
        user_choice = prompt("What is your choice");
        if (user_choice === null) {
            gameRound -= 1
        }
        let user_choice_lowerCase = user_choice.toLowerCase()
        computer_random_choice = Math.floor(Math.random() * 3);
        humanChoiceEl.innerHTML = "Your choice: " +  user_choice_lowerCase;
        computerChoiceEl.innerHTML = "Computer's choice: " +  game_options[computer_random_choice];
        if (user_choice_lowerCase === game_options[computer_random_choice]) {
        gameResultEl.innerHTML = "Draw Game"
        }
        else if (user_choice_lowerCase === "rock" && game_options[computer_random_choice] === "paper"){
            gameResultEl.innerHTML = "Paper beats Rock. Computer Won."
            computerScore += 1 
        }
        else if (user_choice_lowerCase === "rock" && game_options[computer_random_choice] === "scissor"){
            gameResultEl.innerHTML = "Rock bests Scissor. You Won."
            userScore += 1 
        }
        else if (user_choice_lowerCase === "scissor" && game_options[computer_random_choice] === "paper"){
            gameResultEl.innerHTML = "Scissor bests Paper. You Won."
            userScore += 1
        }
        else if (user_choice_lowerCase === "scissor" && game_options[computer_random_choice] === "rock"){
            gameResultEl.innerHTML = "Rock bests Scissor. Computer Won."
            computerScore += 1
        }
        else if (user_choice_lowerCase === "paper" && game_options[computer_random_choice] === "rock"){
            gameResultEl.innerHTML = "Papers bests Rock. You Won."
            userScore += 1
        }
        else if (user_choice_lowerCase === "paper" && game_options[computer_random_choice] === "scissor"){
            gameResultEl.innerHTML = "Papers bests Rock. Computer Won."
            computerScore += 1
        }
        else {
            alert("Wrong input. Please write either (rock, paper, scissor)")
            gameRound -= 1
            playGame()
        }
        gameCountEl.innerHTML = `Game: ${gameRound} / 5`
        user_scoreEl.innerHTML = "Your score: " + userScore
        computer_scoreEl.innerHTML = "Computer score: " + computerScore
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
                gameFinalResultEl.innerHTML = "Computer Won"
            }
            userScore = 0
            computerScore = 0
        }
    }
    
}
