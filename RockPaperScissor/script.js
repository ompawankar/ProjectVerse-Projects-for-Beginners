let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const lmsg = document.querySelector("#lmsg");
const uscore=document.querySelector("#uscore");
const cscore=document.querySelector("#cscore");
// FOR COMPUTER
const genCompChoice = () => {
    const opt = ["rock", "paper", "scissor"];
    const randIdx = Math.floor(Math.random() * 3); // math.random gives number between 0  to 1 in so we want number between 0 to 2 and array has size 3 so multiply by 3
    //rock, paper, scissor floor gives non decimal  no.
    return opt[randIdx];
};

const drawGame = () => {
    console.log("DRAW");
    lmsg.innerText = "DRAW!";
    msg.style.backgroundColor = "black";
};
const showWinner = (userwin,choiceId,compChoice) => {
    if (userwin) {
        userscore++;
        uscore.innerText=userscore;
        console.log("YOU WIN");
        lmsg.innerText = `YOU WIN! ${choiceId} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }
    else {
        compscore++;
         cscore.innerText=compscore;
       
        lmsg.innerText = `YOU LOSE! ${compChoice} beats ${choiceId} `;
        msg.style.backgroundColor = "red";
    }
};

const playGame = (choiceId) => {

    const compChoice = genCompChoice();
    console.log("Comp choice=", compChoice)
    if (choiceId === compChoice) {
        drawGame();
    }
    else {
        let userwin = true;
        if (choiceId === "rock") {
            userwin = compChoice === "paper" ? false : true;
        } else if (choiceId === "paper") {
            userwin = compChoice === "scissor" ? false : true;
        } else {
            userwin = compChoice === "rock" ? false : true;
        }
        showWinner(userwin,choiceId,compChoice);
    }
};




// FOR PLAYER
choices.forEach((choice) => {

    const choiceId = choice.getAttribute("id");
    choice.addEventListener("click", () => {
        console.log("choice was clicked and it was ", choiceId);
        playGame(choiceId);
    });
});
