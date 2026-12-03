// =====================================================
//  Treasure Cave - script.js
//  Super simple adventure game.
//
//  The idea in 3 lines:
//  1. "currentScene" remembers where the player is.
//  2. showScene() checks currentScene with if / else if
//     and puts the right story + buttons on the screen.
//  3. makeChoice() checks the scene AND which button was
//     clicked, then decides the next scene.
// =====================================================


// ---------- 1. VARIABLES ----------

let currentScene = "start"; // String: where the player is right now
let coins = 0;              // Number: points the player collected
let hasKey = false;         // Boolean: true if the player found the golden key

// Grab the HTML elements we need (by their id)
const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");
const sceneIcon = document.getElementById("sceneIcon");
const sceneTitle = document.getElementById("sceneTitle");
const storyText = document.getElementById("storyText");
const endingLabel = document.getElementById("endingLabel");
const choicesBox = document.getElementById("choices");
const choice1 = document.getElementById("choice1");
const choice2 = document.getElementById("choice2");
const restartBtn = document.getElementById("restartBtn");


// ---------- 2. START AND RESTART ----------

// Runs when the player clicks "Start adventure"
function startGame() {
  coins = 0;
  hasKey = false;
  startScreen.style.display = "none"; // hide the first screen
  gameScreen.style.display = "block"; // show the game screen
  showScene("start");
}

// Runs when the player clicks "Restart adventure" at an ending
function restartGame() {
  coins = 0;      // put the variables back to their starting values
  hasKey = false;
  showScene("start");
}


// ---------- 3. SHOW A SCENE ----------

// Puts the story for one scene on the screen.
// The if / else if chain below has one block for each scene.
function showScene(scene) {
  currentScene = scene;

  let icon = "";
  let title = "";
  let text = "";
  let button1 = "";
  let button2 = "";
  let isEnding = false;
  let ending = "";

  if (scene === "start") {
    icon = "⛰️";
    title = "The Cave Entrance";
    text = "You stand in front of a dark cave. Next to it, a rocky hill leads up into the clouds. Which way do you go?";
    button1 = "Enter the dark tunnel";
    button2 = "Climb the rocky hill";

  } else if (scene === "hill") {
    icon = "🌉";
    title = "The Rocky Hill";
    text = "At the top, you find a shiny golden key lying in a bird's nest. You grab it! In front of you, an old rope bridge swings in the wind.";
    button1 = "Cross the rope bridge";
    button2 = "Climb down to the cave tunnel";

  } else if (scene === "bridge") {
    icon = "🐲";
    title = "The Rope Bridge";
    text = "In the middle of the bridge sits a tiny baby dragon. It looks hungry and sad, and it is staring at the sandwich in your bag.";
    button1 = "Share your sandwich with it";
    button2 = "Run past it to the cave";

  } else if (scene === "tunnel") {
    icon = "🔥";
    title = "The Dragon's Tunnel";
    text = "A huge dragon is sleeping on a mountain of gold. Behind it, you can see a treasure chest with a big lock.";
    button1 = "Sneak quietly to the chest";
    button2 = "Throw a pebble to distract the dragon";

  } else if (scene === "win") {
    icon = "🏆";
    title = "You Found the Treasure!";
    text = "Your golden key fits the lock! The chest is full of gold, and the dragon keeps snoring. You tiptoe out as the richest explorer in the world.";
    isEnding = true;
    ending = "Victory ending";

  } else if (scene === "lose") {
    icon = "💥";
    title = "The Dragon Woke Up!";
    text = "Oh no! The dragon opens one big eye... and chases you all the way out of the cave. You escape, but with no treasure. Better luck next time!";
    isEnding = true;
    ending = "Game over ending";

  } else if (scene === "secret") {
    icon = "🌈";
    title = "A New Best Friend";
    text = "The baby dragon gobbles up your sandwich and gives a happy roar. It lifts you onto its back and flies you to a hidden island, where a secret treasure has been waiting for you!";
    isEnding = true;
    ending = "Secret ending";
  }

  // Show the story on the page
  sceneIcon.textContent = icon;
  sceneTitle.textContent = title;
  storyText.textContent = text;
  document.getElementById("coinsText").textContent = coins;

  // Show the key status. if / else to turn true/false into words.
  if (hasKey) {
    document.getElementById("keyText").textContent = "Yes";
  } else {
    document.getElementById("keyText").textContent = "No";
  }

  // Is this an ending? Then hide the choice buttons and show Restart.
  if (isEnding) {
    choicesBox.style.display = "none";
    endingLabel.textContent = ending + " (coins: " + coins + ")";
    endingLabel.style.display = "block";
    restartBtn.style.display = "block";
  } else {
    choice1.textContent = button1;
    choice2.textContent = button2;
    choicesBox.style.display = "flex";
    endingLabel.style.display = "none";
    restartBtn.style.display = "none";
  }
}


// ---------- 4. MAKE A CHOICE ----------

// Runs when a choice button is clicked.
// choiceNumber is 1 (first button) or 2 (second button).
// We check the scene first, then the button, to pick the next scene.
function makeChoice(choiceNumber) {

  if (currentScene === "start") {
    if (choiceNumber === 1) {
      showScene("tunnel");
    } else {
      showScene("hill");
    }

  } else if (currentScene === "hill") {
    // The player grabbed the key on the hill, so we save that.
    hasKey = true;
    coins = coins + 10;
    if (choiceNumber === 1) {
      showScene("bridge");
    } else {
      showScene("tunnel");
    }

  } else if (currentScene === "bridge") {
    if (choiceNumber === 1) {
      coins = coins + 50;
      showScene("secret"); // kindness = secret ending
    } else {
      showScene("tunnel");
    }

  } else if (currentScene === "tunnel") {
    if (choiceNumber === 1) {
      // Does the player have the key? This if / else decides win or lose.
      if (hasKey) {
        coins = coins + 100;
        showScene("win");
      } else {
        showScene("lose"); // chest is locked, dragon wakes up
      }
    } else {
      showScene("lose"); // the pebble wakes the dragon
    }
  }
}


// ---------- 5. CLICK EVENTS ----------

// One tiny function per button. Each one just calls makeChoice().
function clickChoice1() {
  makeChoice(1);
}

function clickChoice2() {
  makeChoice(2);
}

// Connect the buttons to their functions
document.getElementById("startBtn").addEventListener("click", startGame);
choice1.addEventListener("click", clickChoice1);
choice2.addEventListener("click", clickChoice2);
restartBtn.addEventListener("click", restartGame);
