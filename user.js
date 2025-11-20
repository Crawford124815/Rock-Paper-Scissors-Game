let wins = 0;
let losses = 0;
let ties = 0;

function getRockPaperScissorsResult(playerMove) {
  const randomNumber = Math.random();
  let computerMove = ''
  let result = ''


  if (randomNumber >= 0 && randomNumber < 1/3) {
     computerMove = 'Rock'; 
  } else if (randomNumber >= 1/3 && randomNumber < 2/3) {
     computerMove = 'Paper';
  } else {
     computerMove = 'Scissors';
  }

  if (computerMove === playerMove) {
    result = 'Tie';
    ties++;
  } else if (
    (playerMove === 'Rock' && computerMove === 'Scissors') ||
    (playerMove === 'Paper' && computerMove === 'Rock') ||
    (playerMove === 'Scissors' && computerMove === 'Paper')
  ) {
    result = 'You Wins';
    wins++;
  } else {
    result = 'Computer Win';
    losses++;
  }

  document.getElementById('winsCount').textContent = wins;
  document.getElementById('lossesCount').textContent = losses;
  document.getElementById('tiesCount').textContent = ties;

  document.getElementById('gameResultMessage').textContent =
  `Computer chose ${computerMove}. You chose ${playerMove}. ${result}`;

  console.log(result)
}


