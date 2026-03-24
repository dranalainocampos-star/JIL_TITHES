let startEl = document.getElementById("start-el");
let messageEl = document.getElementById("message-el");
let sumEl = document.getElementById("sum-el");
let cardsEl = document.querySelector("#cards-el");

let firstCard = 10;
let secondcard = 4;
let cards = [ firstCard , secondcard];
let sum = firstCard + secondcard;
let hasBlackJack = false;
let isAlive = true;
let message = "";
let card = 8;

function startGame() {

cardsEl.textContent =  cardsEl.textContent + "10" + " " + "4";

if ( sum < 21) {
  message = "Do you want to draw a new card?";
} else if (sum === 21){
  message = "Wohoo! Youve got a BlackJack";
  hasBlackJack = true;
}else {
  message = "Youre out of the game!";
  isAlive = false;
}
messageEl.textContent = message;
sumEl.textContent = sumEl.textContent + sum;
}

/* function newCard(){

    console.log("Drawing a new card from the deck!");
    cardsEl.textContent = "Cards: " + cards[0] + " " + cards[1] + 
    " " + card;
    sumEl.textContent = "sum: " + (sum + card);

    if (sum + card > 21) {
        message = "Youre out of the game!";
        messageEl.textContent = message;
    } */

    
/* } */

cards.push (card);
    console.log (cards);

