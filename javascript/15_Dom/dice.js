let player1dice1Result = document.querySelector(".player1 > .dice1 > h1")
let player1dice1 = document.querySelector(".player1 > .dice1 > button")
let player1Total = document.querySelector(".player1 > .Total")


let player1dice1Value = null
let player1dice2Value = null
let player1TotalValue = null
console.log(player1dice1Result, player1dice1);

player1dice1.addEventListener("click",()=>{
    player1dice1Value = Math.ceil(Math.random()*6)
    
    player1dice1Result.innerHTML=player1dice1Value

    player1dice2.disabled = false
    player1dice1.disabled = true
    console.log(player1dice1Value);
})



let player1dice2Result = document.querySelector(".player1 > .dice2 > h1")
let player1dice2 = document.querySelector(".player1 > .dice2 > button")

console.log(player1dice2Result, player1dice2);

player1dice2.addEventListener("click",()=>{
    player1dice2Value = Math.ceil(Math.random()*6)
    
    player1dice2Result.innerHTML=player1dice2Value

    // console.log(player1dice2Value);


    player1TotalValue = player1dice1Value + player1dice2Value
    console.log(player1TotalValue);

    player1Total.innerHTML = `<h1>Total : ${player1TotalValue} </h1>`
})




