// let btn = document.getElementById("btn");
// let dice = document.getElementById("dice");
// let diceNum = document.getElementById("number");
// btn.addEventListener("click", () => {
//     dice.classList.remove("rotate")

//     void dice.offsetWidth;

//     dice.classList.add("rotate")

//     let num = Math.floor(Math.random() * 6 + 1)
//     diceNum.textContent = num;
// })  

let dice = document.getElementById("dice");
let diceNum = document.getElementById("number");
let btn = document.getElementById("btn"); // missing line

btn.addEventListener("click", () => {
    // Clear old number while rolling
    diceNum.textContent = "";

    // Restart animation
    dice.classList.remove("rotate");
    void dice.offsetWidth; // reflow trick
    dice.classList.add("rotate");

    // Generate random number
    let num = Math.floor(Math.random() * 6) + 1;

    // Wait for animation to finish before showing number
    dice.addEventListener("animationend", function showNumber() {
        diceNum.textContent = num;
        dice.removeEventListener("animationend", showNumber);
    });
});
