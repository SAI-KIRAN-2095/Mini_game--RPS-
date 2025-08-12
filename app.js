let userScore = 0;
let compScore = 0;


const circle = document.querySelectorAll(".box");
const msg = document.querySelector("#msg");
let resetBtn = document.querySelector(".restart");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");
let turn0=true;
const resetGame = ()=> {
    turn0 = true;
    endableBoxes();
    console.log("HI")
    msgcontainer.classList.add("hide");
};

const gencomputerchoise = () => {
    const options = ["rock","paper","scisser"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};

const drawgame=() => {
     console.log("draw")
};
const showWinner = (userWin, userchoice, computerchoise ) =>{
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `you win! ${userchoice} beats ${computerchoise}`;
        msg.style.backgroundColor = "green";
    }else{
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You lost. ${computerchoise} beats your ${userchoice}`;
        msg.style.backgroundColor = "red";
    };
};

const PlayGame = (userchoice) => {
     
       const computerchoise = gencomputerchoise();
       
        if(userchoice == computerchoise){
           drawgame();
           console.log(alert("DRAW"))
        }else{
            let userWin = true;
            if(userchoice === "rock"){
                userWin = computerchoise === "paper"? false : true;
                
            }else if(userchoice == "paper"){
                userWin = computerchoise === "scissor"? false : true;
            }else{
               userWin =  computerchoise === "rock" ? false: true;
            }
            showWinner(userWin, userchoice, computerchoise);
        }; 
};

circle.forEach((box) => {
    box.addEventListener("click", () => {
     const userchoice = box.getAttribute("id")
      PlayGame(userchoice);
    });
});

