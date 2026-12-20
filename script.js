// 1. grab the glass from the page
const glass = document.querySelector(".magnifying-glass");
const fishies = document.querySelectorAll(".object");
const stage = document.querySelector(".stage");

// 2. remember where the glass is (x and y)
let x = 0;
let y = 0;

// 3. when a key is pressed...
document.onkeydown = function (event) {
    // a. ignore keys that aren't arrows
    if (!event.key.includes("Arrow")) return;

    // b. update: change x and y
    if (event.key === "ArrowUp") y -= 10;
    if (event.key === "ArrowDown") y += 10;
    if (event.key === "ArrowLeft") x -= 10;
    if (event.key === "ArrowRight") x += 10;

    // c. limit: don't let them leave the desk
    if (x < 10) x = 10;
    if (x > 610) x = 610;
    if (y < 10) y = 10;
    if (y > 310) y = 310;

    // d. move: put the glass at the new position
    glass.style.left = x - 10 + "px";
    glass.style.top = y - 10 + "px";

    stage.className = "stage";

    for (const fish of fishies) {
         if (x === fish.offsetLeft && y === fish.offsetTop) {
            fish.classList.add("big");
            stage.classList.add("open-" + fish.id);
        } else {
            fish.classList.remove("big");
        }
    }
   
};