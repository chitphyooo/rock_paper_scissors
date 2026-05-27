 let score = JSON.parse(localStorage.getItem('score')) || {
      wins : 0,
      loses : 0,
      ties : 0
    }    
    
    function playGame(playerMove){
      computerChoice = pickComputerMove();
   
   let result = '';
   if (playerMove === 'Rock'){
   if (computerChoice === 'Rock') {
    result = 'Tie';
   } else if (computerChoice === 'Paper') {
    result = 'You Lose';
   } else if (computerChoice === 'Scissors') {
    result = 'You Win';
   }
  } else if (playerMove === 'Paper') {
    if (computerChoice === 'Rock') {
    result = 'You Win';
   } else if (computerChoice === 'Paper') {
    result = 'Tie';
   } else if (computerChoice === 'Scissors') {
    result = 'You Lose';
   }
  } else if (playerMove === 'Scissors'){
    if (computerChoice === 'Rock') {
    result = 'You Lose';
   } else if (computerChoice === 'Paper') {
    result = 'You Win';
   } else if (computerChoice === 'Scissors') {
    result = 'Tie';
   }
  }

  document.querySelector('.js-result').innerHTML = result;
  document.querySelector('.js-move').innerHTML = `You <img src="images/${playerMove}-emoji.png" class="move-icon" alt="">
    <img src="images/${computerChoice}-emoji.png" class="move-icon">
    Computer`;
   if(result === 'You Win') {
    score.wins += 1;
   } else if(result === 'You Lose'){
    score.loses += 1;
   } else if(result === 'Tie') {
    score.ties += 1;
   }

   scoreElement();

   localStorage.setItem('score',JSON.stringify(score));
   /*const convert = JSON.stringify(score);
   console.log(JSON.parse(convert));*/
    }

    function pickComputerMove() {
      const randomNumber = Math.random();
   
   let computerChoice = '';
   if (randomNumber >= 0 && randomNumber < 1 / 3) {
    computerChoice = 'Rock';
   } else if (randomNumber >= 1 /3 && randomNumber < 2 /3) {
    computerChoice = 'Paper';
   } else if (randomNumber >= 2 /3 && randomNumber <= 1) {
    computerChoice = 'Scissors';
   }
   return computerChoice;
    }
   function scoreElement() {
    document.querySelector('.js-score').innerHTML = 
    `Wins: ${score.wins}, Loses: ${score.loses}, Ties: ${score.ties}`;
   } 