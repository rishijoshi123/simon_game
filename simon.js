var buttonColours = ["red", "blue", "green", "yellow"];

var gamePattern = [];
var userClickedPattern = [];

var started = false;
var acceptingInput = false; // false while the next colour is being shown
var endless = false;        // true after the player chooses "Keep Going"
var level = 0;
var MAX_LEVEL = 5;

var HIGH_SCORE_KEY = "simon-high-score";
var highScore = loadHighScore();

$("#max-level").text(MAX_LEVEL);
$("#high-score").text(highScore);

// ---------- Starting the game ----------

// Keyboard: any key starts the game (original behaviour)
$(document).on("keydown", function (event) {
  if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) {
    return;
  }
  // Let Enter/Space activate a focused button normally
  if ($(event.target).is("button") && (event.key === "Enter" || event.key === " ")) {
    return;
  }
  if (!started && $("#congrats-container").prop("hidden")) {
    startGame();
  }
});

// Touch / mouse: a real Start button, so phones and tablets can play
$("#start-btn").on("click", startGame);
$("#play-again-btn").on("click", function () {
  $("#congrats-container").prop("hidden", true);
  $("#game-container, #start-btn, #hint").show();
  startGame();
});
$("#keep-going-btn").on("click", function () {
  started = true;
  endless = true;
  $("#congrats-container").prop("hidden", true);
  $("#game-container, #start-btn, #hint").show();
  $("body").addClass("playing");
  setTimeout(nextSequence, 500);
});

function startGame() {
  if (started) {
    return;
  }
  started = true;
  endless = false;
  level = 0;
  gamePattern = [];
  updateScore(0);
  $("body").addClass("playing");
  setTimeout(nextSequence, 300);
}

// ---------- Playing ----------

$(".btn").on("click", function () {
  var userChosenColour = $(this).attr("id");

  playSound(userChosenColour);
  animatePress(userChosenColour);

  // Only record and check answers while a round is waiting for input
  if (!started || !acceptingInput) {
    return;
  }

  userClickedPattern.push(userChosenColour);
  checkAnswer(userClickedPattern.length - 1);
});

function checkAnswer(currentLevel) {

  if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {

    if (userClickedPattern.length === gamePattern.length) {
      acceptingInput = false;
      updateScore(level);

      // Check if the user has completed all levels
      if (level === MAX_LEVEL && !endless) {
        setTimeout(showCongratsPage, 1000);
      } else {
        setTimeout(nextSequence, 1000);
      }
    }

  } else {

    playSound("wrong");

    $("body").addClass("game-over");
    setTimeout(function () {
      $("body").removeClass("game-over");
    }, 200);

    $("#level-title").text("Game Over! Press Start to Restart");

    startOver();
  }
}

function nextSequence() {

  userClickedPattern = [];
  level++;
  $("#level-title").text("Level " + level);

  var randomNumber = Math.floor(Math.random() * 4);
  var randomChosenColour = buttonColours[randomNumber];
  gamePattern.push(randomChosenColour);

  // Flash the button with opacity (fading to display:none would shift the grid)
  $("#" + randomChosenColour).animate({ opacity: 0 }, 100).animate({ opacity: 1 }, 100, function () {
    acceptingInput = true;
  });
  playSound(randomChosenColour);
}

function playSound(name) {
  var audio = new Audio("sounds/" + name + ".mp3");
  var playing = audio.play();
  if (playing !== undefined) {
    playing.catch(function () {
      // Autoplay can be blocked until the first user interaction – ignore.
    });
  }
}

function animatePress(currentColor) {
  $("#" + currentColor).addClass("pressed");
  setTimeout(function () {
    $("#" + currentColor).removeClass("pressed");
  }, 100);
}

function startOver() {
  level = 0;
  gamePattern = [];
  started = false;
  acceptingInput = false;
  endless = false;
  $("body").removeClass("playing");
  $("#start-btn").text("Restart");
}

function showCongratsPage() {
  // Hide the board and show the congratulations panel
  started = false; // so "Play Again" can start a fresh game
  $("body").removeClass("playing");
  $("#game-container, #start-btn, #hint").hide();
  $("#level-title").text("You Win!");
  $("#congrats-container").prop("hidden", false);
  $("#keep-going-btn").trigger("focus");
}

// ---------- Score & high score (saved in localStorage) ----------

function updateScore(score) {
  $("#score").text(score);
  if (score > highScore) {
    highScore = score;
    $("#high-score").text(highScore);
    try {
      localStorage.setItem(HIGH_SCORE_KEY, String(highScore));
    } catch (e) {
      // localStorage can be unavailable (e.g. private mode) – keep the score in memory
    }
  }
}

function loadHighScore() {
  try {
    return parseInt(localStorage.getItem(HIGH_SCORE_KEY), 10) || 0;
  } catch (e) {
    return 0;
  }
}
