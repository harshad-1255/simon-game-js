let buttonColours = ["red", "blue", "green", "yellow"];
let gamePattern = [];
let userClickedPattern = [];
let start = false;
let level = 0;

//this funct is to play sounds
function playSound(name) {
  var audio = new Audio("sounds/" + name + ".mp3");
  audio.play();
}

// click a button
$(".btn").click(function(){
    if (start) {
        var userChosenColour = $(this).attr("id");
        userClickedPattern.push(userChosenColour);
        animatePress(userChosenColour);
        playSound(userChosenColour);
        checkAnswer(userClickedPattern.length - 1);
    }
});


// main function
function nextSeq(){
    level++;
    $("#level-title").text("Level " + level);
    const randomNum = Math.floor(Math.random() * 4);
    let randomChosenColour = buttonColours[randomNum];
    gamePattern.push(randomChosenColour);
    animatePress(randomChosenColour);
    playSound(randomChosenColour);
}

// Animation on user pressed key
function animatePress(currentColour){
    $("#" + currentColour).addClass("pressed");

    setTimeout(() => {
        $("#" + currentColour).removeClass("pressed");
    }, 100);
}

$(document).keypress(function(){
    if(!start){
        nextSeq();
        start = true;
    }
});

// check the pattern
function checkAnswer(currentLevel) {
  if (userClickedPattern[currentLevel] === gamePattern[currentLevel]) {
    console.log("success");

    if (userClickedPattern.length === gamePattern.length) {
      setTimeout(function () {
        nextSeq();
      }, 1000);

      userClickedPattern = [];
    }
  } else {
    console.log("wrong");
    gameover();
  }
}

//gameover
function gameover(){
    $("body").addClass("game-over");
    setTimeout(() => {
        $("body").removeClass("game-over");
    }, 200);
    $("#level-title").text("Game Over, Press Any Key to Restart");
    startOver();
}

//restart
function startOver(){
    level = 0;
    gamePattern = [];
    userClickedPattern = [];
    start = false;
    

}