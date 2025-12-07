const prompt = require("prompt-sync")()
const name = prompt("What is your name? ")
console.log("Hello "+name+" how are you?")

const shouldWePlay = prompt("Do you want to play? ")
if(shouldWePlay.toLowerCase() === "yes"){
    console.log("Yayyy Let's Start the Gameeeee!!!!")
    //Game Logic
    const leftOrRight = prompt("Do you want to go left or right?")
    if(leftOrRight.toLowerCase()==="right"){
        const yesorNo = prompt("You have reached a big riverside. Do you want to cross the river? ")
        if(yesorNo.toLowerCase()=="yes"){
            console.log("An Alligator Attacked you.You Lost...");
        }else{
            console.log("You're safe, You Won!!");
        }
    }else{
        console.log("You fell in a well and died. You lost.....")
    } 
}else if(shouldWePlay.toLowerCase() === "no"){
    console.log("Game Over :(")
}else{
    console.log("Invalid Input");
}