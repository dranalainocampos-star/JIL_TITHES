

let firstCard = 11;
let secondcard = 0;
let sum = firstCard + secondcard;
let hasBlackJack = false;
let isAlive = true;
let message = "";

if ( sum < 21) {
  console.log ("Do you want to draw a new card?");
} else if (sum === 21){
  console.log("Wohoo! Youve got a BlackJack");
  hasBlackJack = true;
}else {
  message = "Youre our of the game!";
  isAlive = false;
}

console.log(message)



