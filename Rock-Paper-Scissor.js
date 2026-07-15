const prompt = require("prompt-sync")();

console.log("This is the Rock , Paper , Scissor Game");
let computer = Math.floor(Math.random() * 3) + 1

console.log("\n1)Rock \n2)Paper \n3)Scissor")
let user = Number(prompt("What you want to choose from:"))

const choices = ["Rock", "Paper", "Scissor"];

console.log(`Computer chose ${choices[computer - 1]}`);
console.log(`You chose ${choices[user - 1]}`);

if (user == computer) {
    console.log("This game is draw");    
}

else if(user == 1 && computer == 3){
    console.log("Congratulations! You won the game");
}

else if (user == 2 && computer == 1) {
    console.log("Congratulations! You won the game"); 
}

else if (user == 3 && computer == 2) {
    console.log("Congratulations! You won the game"); 
}

else{ 
    console.log("You lost the game");
    
}