//Variables
let wins = 0;
let losses = 0;
let draws = 0;
let round = 0;

let results = [];
let gameStarted = false;

//function to start rhe game
function startGame(){
    
    let name = document.getElementById("playerName").value;
    if (name.trim() === ""){
        alert("Please enter your name.");
        return;
    }

    gameStarted = true;

    document.getElementById("welcome").innerHTML = "Welcome, " + name + "!";
    document.getElementById("startTime").innerHTML = "Game Started on: " + new Date();


}

//Function to get random computer choice
function getComputerChoice() {
    let choices = ["rock", "paper", "scissors"];

    let randommIndex = Math.floor(Math.random() * 3);

    return choices[randommIndex];
}

//function to play one round
function playRound(playerChoice){

    if (gameStarted == false){
        alert("Click Start Game first.");
        return;
    }

    let computerChoice = getComputerChoice();

    let result;

    //Decide the winner
    if (playerChoice === computerChoice){
        result = "Draw"
    }
    else if ((playerChoice === 'rock' && computerChoice === "scissors") ||(playerChoice === 'scissors' && computerChoice === "paper") || (playerChoice === 'paper' && computerChoice === "rock")) {
        result = "Win";
    }
    else{
        result = "Lose";
    }

    //change image sources
    document.getElementById("playerImg").src = playerChoice + ".png";
    document.getElementById("computerImg").src = computerChoice + ".png";

    let resultElement = document.getElementById("result");
    resultElement.innerHTML = 
        "You chose " + playerChoice + 
        ". Computer chose " + computerChoice + 
        ". You" + result + "!";

    if (result === "Win"){
        resultElement.style.color = "green";
        wins++;
    }
    else if (result == "Lose"){
        resultElement.style.color = "red";
        losses++;
    }
    else {
        resultElement.style.color = "grey";
        draws++;
    }

    //store result in array
    results.push(result);
    round++;

    //update scoreboard
    document.getElementById("wins").innerHTML = wins;
    document.getElementById("losses").innerHTML = losses;
    document.getElementById("draws").innerHTML = draws;

    //add new row to history table
    document.getElementById("history").innerHTML +=
        "<tr>" + 
        "<td>" + round + "</td>" +
        "<td>" + playerChoice + "</td>" +
        "<td>" + computerChoice + "</td>" +
        "<td>" + result + "</td>" +
        "</tr>";
}

//function to display game summary
function showSummary(){

    if(gameStarted === false){
        alert("Click Start Game first.");
        return;
    }

    let totalWins = 0;

    //count total wins using for loop
    for (let i = 0; i<results.length; i++) {
        if (results[i] === "Win"){
            totalWins++;
        }
    }

    let totalRounds = results.length;
    let percentage = 0;

    if (totalRounds > 0){
        percentage = Math.round((totalWins / totalRounds) * 100);
    }

    alert(
        "You played " + totalRounds + " rounds and won " + percentage + "%"
    );
}

//function to reset the game
function resetGame() {

    wins = 0;
    losses = 0;
    draws = 0;
    round = 0;

    results = [];
    gameStarted = false;

    //reset scoreboard
    document.getElementById("wins").innerHTML = 0;
    document.getElementById("losses").innerHTML = 0;
    document.getElementById("draws").innerHTML = 0;
    
    //clear history table
    document.getElementById("history").innerHTML = 
        "<tr>" +
        "<th>Round</th>" +
        "<th>You</th>" +
        "<th>Computer</th>" +
        "<th>Result</th>" +
        "</tr>";

    //clear results
    document.getElementById("result").innerHTML = "Waiting for game...";

    document.getElementById("result").style.color = "black";

    //reset images
    document.getElementById("playerImg").src = "rock.png";
    document.getElementById("computerImg").src = "rock.png";

    //clear welcome and start time
    document.getElementById("welcome").innerHTML = "";
    document.getElementById("startTime").innerHTML = "";

    document.getElementById("playerName").value = "";
}