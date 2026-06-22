let player = {
    name: "Fatima",
    chips: 500
}

let cards = []
let sum = 0
let hasBlackJack = false
let isAlive = false
let message = ""

let wins = 0
let losses = 0

let messageEl = document.getElementById("message-el")
let sumEl = document.getElementById("sum-el")
let cardsEl = document.getElementById("cards-el")
let playerEl = document.getElementById("player-el")

let winsEl = document.getElementById("wins")
let lossesEl = document.getElementById("losses")

playerEl.textContent =
`${player.name}: $${player.chips}`

function getRandomCard(){

    let randomNumber =
    Math.floor(Math.random()*13)+1

    if(randomNumber > 10){
        return 10
    }

    else if(randomNumber === 1){
        return 11
    }

    return randomNumber
}

function startGame(){

    isAlive = true
    hasBlackJack = false

    let firstCard = getRandomCard()
    let secondCard = getRandomCard()

    cards = [firstCard, secondCard]
    sum = firstCard + secondCard

    renderGame()
}

function renderGame(){

    cardsEl.textContent = "Cards: "

    for(let i=0;i<cards.length;i++){
        cardsEl.textContent += cards[i] + " "
    }

    sumEl.textContent = "Sum: " + sum

    if(sum < 21){

        message = "Do you want a new card?"

    }

    else if(sum === 21){

        message = "🎉 Blackjack! You Win!"

        hasBlackJack = true

        wins++
        winsEl.textContent = wins

        player.chips += 50

        updatePlayer()
    }

    else{

        message = "❌ You Lost!"

        isAlive = false

        losses++
        lossesEl.textContent = losses

        player.chips -= 25

        updatePlayer()
    }

    messageEl.textContent = message
}

function newCard(){

    if(isAlive && !hasBlackJack){

        let card = getRandomCard()

        cards.push(card)

        sum += card

        renderGame()
    }
}

function restartGame(){

    cards = []
    sum = 0
    isAlive = false
    hasBlackJack = false

    cardsEl.textContent = "Cards:"
    sumEl.textContent = "Sum:"
    messageEl.textContent =
    "Want to play a round?"
}

function updatePlayer(){
    playerEl.textContent =
    `${player.name}: $${player.chips}`
}