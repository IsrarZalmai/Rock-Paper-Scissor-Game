Rock Paper Scissor Game
A small browser-based Rock Paper Scissor game built with vanilla HTML, CSS, and JavaScript. You play five rounds against the computer: each round you type your move, the computer picks at random, and the scores update. After the fifth round, the winner is declared.

Built as an assignment for The Odin Project.

Features
5-round matches — play until five rounds have been played, then see a final result (You Won, Computer Won, or Game Drew.).
Live scoreboard — your score and the computer's score are shown after every round.
Round details — see your choice, the computer's choice, and the outcome of each round.
Play Again — the Play button changes to "Play Again" when a match ends, and scores reset for the next match.
Keyboard-friendly, no dependencies — one HTML file, one JS file, one CSS file. No build step or package install.
Tech stack
Piece	Role
index.html	Page markup and the game's output elements
index.js	Game logic: input, random choice, scoring, round tracking
style.css	Styling for the page
No frameworks, libraries, or build tools are used.

Project structure
.
├── index.html   # Page markup; loads style.css and index.js
├── index.js     # Game logic (playGame function and score state)
└── style.css    # Styling

Getting started
Clone the repository:

git clone https://github.com/IsrarZalmai/Rock-Paper-Scissor-Game.git
cd Rock-Paper-Scissor-Game

Open index.html in your browser. That's it.

Optionally, serve it locally instead:

python3 -m http.server 8000

Then visit http://localhost:8000.

How to play
Click Play.
A prompt asks "What is your choice". Type rock, paper, or scissor and press OK.
The computer randomly picks rock, paper, or scissor, and the round result is shown:
Rock beats Scissor
Scissor beats Paper
Paper beats Rock
The round counter, score, and round details update. Repeat until five rounds are done.
After round 5, the game shows Game Over and the final result, and the button changes to Play Again.
Game rules
Rock beats Scissor  |  Scissor beats Paper  |  Paper beats Rock

A round is a draw when both sides pick the same option. Input is treated case-insensitively, so Rock, ROCK, and rock all work. If you enter something else, an alert asks you to write either rock, paper, or scissor, and the round is replayed rather than counted.

How it works
index.js keeps the game state in module-level variables: gameRound, userScore, and computerScore.
playGame() increments the round counter, prompts for the player's choice, picks a random index from ["rock", "paper", "scissor"], compares the two, and writes the outcome to the page elements (#gameCount-el, #humanChoice-el, #computerChoice-el, #gameResult-el, #humanScore-el, #computerScore-el, #game-over-el, #gameFinalResult).
When the round counter hits 5, the game ends, the final result is shown, gameRound is reset to 0, the button text becomes "Play Again", and both scores are reset for the next match.
Known limitations / ideas for improvement
This is a beginner project, so there are a few rough edges worth noting:

Input via prompt() — the game relies on browser prompts rather than clickable buttons. Adding three move buttons would make it more pleasant to play.
Cancelling the prompt errors — pressing Cancel returns null, which is then passed to .toLowerCase() and throws a TypeError instead of aborting the round cleanly.
Score is not persistent — scores reset when a match ends and when the page reloads.
Round counter display — at the end of a match the counter shows Game: 0 / 5, because it resets along with the scores.
Typo in result strings — messages say "bests" or "Papers" and the paper-versus-scissor message reads "Papers bests Rock. Computer Won." instead of mentioning Scissor.
No test suite or linting — contributions should be tested manually in a browser.
Contributing
Issues and pull requests are welcome. Keep it dependency-free and simple; if you change the game flow, update the README's "How to play" section to match.

License
No license has been specified for this repository yet. Unless the author adds one, all rights are reserved.
