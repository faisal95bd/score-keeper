player1Score = document.getElementById("player1-score");
player2Score = document.getElementById("player2-score");

player1Point1Btn = document.getElementById("player1-point-1");
player2Point1Btn = document.getElementById("player2-point-1");
player1Point2Btn = document.getElementById("player1-point-2");
player2Point2Btn = document.getElementById("player2-point-2");
player1Point3Btn = document.getElementById("player1-point-3");
player2Point3Btn = document.getElementById("player2-point-3");

let score1 = 0;
let score2 = 0;


player1Score.textContent = "Score: " + score1;
player2Score.textContent = "Score: " + score2;

player1Point1Btn.addEventListener("click", () => {
  score1 += 1;
  player1Score.textContent = "Score: " + score1;
});

player2Point1Btn.addEventListener("click", () => {
  score2 += 1;
  player2Score.textContent = "Score: " + score2;
});

player1Point2Btn.addEventListener("click", () => {
  score1 += 2;
  player1Score.textContent = "Score: " + score1;
});

player2Point2Btn.addEventListener("click", () => {
  score2 += 2;
  player2Score.textContent = "Score: " + score2;
});

player1Point3Btn.addEventListener("click", () => {
  score1 += 3;
  player1Score.textContent = "Score: " + score1;
});

player2Point3Btn.addEventListener("click", () => {
  score2 += 3;
  player2Score.textContent = "Score: " + score2;
});


