let choices = document.querySelectorAll(".choice")
let you = document.querySelector(".you-div")
let computer = document.querySelector(".computer-div")
let result = document.querySelector(".result");

function StartShake() {
    you.style = "animation: shake 1s linear 3";
    computer.style = "animation: shake 1s linear 3";

}
function StopShake() {
    you.style = "animation: none";
    computer.style = "animation: none";

}

let Win = new Audio("win.wav");
let lose = new Audio("loosing.wav")
let draw = new Audio("draw.wav")
let choose = new Audio("choose.wav")


choices.forEach((choice) => {
    choice.addEventListener('click', () => {
        choose.play();
        let userChoice = choice.getAttribute("id");
        let options = ["stone", "paper", "scissor"]
        let compindex = Math.floor(Math.random() * 3)
        let computerChoice = options[compindex];
        playGame(userChoice, computerChoice)
        StartShake();
    })
})

function playGame(userChoice, computerChoice) {
    result.innerHTML = "Wait"
    result.classList.add("wait")
    if (userChoice === "stone") {
        you.innerHTML = "🪨"
    } else if (userChoice === "paper") {
        you.innerHTML = "📃"
    } else {
        you.innerHTML = "✂️"
    }

    if (computerChoice === "stone") {
        computer.innerHTML = "🪨"
    } else if (computerChoice === "paper") {
        computer.innerHTML = "📃"
    } else {
        computer.innerHTML = "✂️"
    }

    setTimeout(() => {
        result.classList.remove("wait")
        StopShake();
        if (userChoice === computerChoice) {
            result.innerHTML = "Draw"
            result.classList.remove("lose")
            result.classList.remove("win")
            draw.play();
            result.classList.add("draw")
        }
        else if (userChoice === "stone" && computerChoice === "scissor" ||
            userChoice === "paper" && computerChoice === "stone" ||
            userChoice == "scissor" && computerChoice === "paper") {
            result.innerHTML = "You Won";
            result.classList.add("win")
            result.classList.remove("lose")
            result.classList.remove("draw")
            Win.play();
        }
        else {
            result.innerHTML = "Computer Won"
            result.classList.add("lose");
            result.classList.remove("win")
            result.classList.remove("draw")
            lose.play();
        }
    }, 2000)
}