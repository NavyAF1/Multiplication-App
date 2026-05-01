let num1 = 0;
let num2 = 0;
let cor = 0;
let incor = 0;
let corAns = document.getElementById("solution");
let timer = 31;
let timerStarted = false;
let gameOver = false;
let maxNum = 12;

let time = timer - 1;

function generateRandomNumber(max) {
  return Math.floor(Math.random() * (max + 1));
}

function updateQuestion() {
  num1 = generateRandomNumber(maxNum);
  num2 = generateRandomNumber(maxNum);
  document.getElementById("question").innerHTML = `${num1} × ${num2}`;
}

document.getElementById(
  "counter"
).innerHTML = `Correct: ${cor} | Incorrect: ${incor}`;

document.addEventListener("keydown", ansSub);

let ans = document.getElementById("answer");
let maxInput = document.getElementById("maxInput");

function ansSub(e) {
  if (e.code == "Enter" && !gameOver) {
    if (!timerStarted) {
      // Capture the max value
      maxNum = parseInt(maxInput.value) || 12;
      
      // Hide setup container and show question
      document.getElementById("setup").style.display = "none";
      document.getElementById("question").style.display = "block";
      document.getElementById("answer").style.display = "block";
      document.getElementById("counter").style.display = "block";
      
      timerStarted = true;
      setInterval(timerStart, 1000);
      updateQuestion();
      return;
    }

    if (ans.value == num1 * num2) {
      cor++;
      corAns.innerHTML = `${num1} x ${num2} = ${ans.value} <span id="correctMark">&#x2714</span>`;
      document.getElementById(
        "counter"
      ).innerHTML = `Correct: ${cor} | Incorrect: ${incor}`;
      ans.value = "";
    } else {
      incor++;
      corAns.innerHTML = `${num1} x ${num2} = ${ans.value}<span id="incorrectMark">&#x2716</span>`;
      document.getElementById(
        "counter"
      ).innerHTML = `Correct: ${cor} | Incorrect: ${incor}`;
      ans.value = "";
      ans.blur();
    }
    // Generate new random numbers
    updateQuestion();
  }
}

function timerStart(e) {
  if (timer > 0) {
    timer--;
  }

  document.getElementById("timer").innerHTML = timer;

  if (timer == 0) {
    gameOver = true;
    document.getElementById("main").style.backgroundColor = "black";
    ans.style.backgroundColor = "black";
    ans.style.border = "1px solid black";
    ans.style.color = "black";
    corAns.innerHTML = "";
    ans.blur();

    document.getElementById(
      "score"
    ).innerHTML = `<div>In ${time}s, you got ${cor} questions right and ${incor} wrong</div><div style="margin-top: 30px; font-size: 30px;">Press F5 to refresh</div>`;

    document.getElementById("score").style.color = "white";
    document.getElementById("score").style.zIndex = "1000000";
    document.getElementById("score").style.position = "fixed";
    document.getElementById("score").style.fontFamily = "Segoe UI";
    document.getElementById("score").style.fontSize = "50px";
    document.getElementById("score").style.left = "50%";
    document.getElementById("score").style.top = "50%";
    document.getElementById("score").style.transform = "translate(-50%, -50%)";
    document.getElementById("score").style.textAlign = "center";
    
    ans.disabled = true;
    document.removeEventListener("keydown", ansSub);
  }
}
