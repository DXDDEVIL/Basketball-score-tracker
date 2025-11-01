let score = 0;

function onePlus() {
  score++;
  document.getElementById("scoreDisplay").innerText = score;
}

function twoPlus() {
  score += 2;
  document.getElementById("scoreDisplay").innerText = score;
}

function threePlus() {
  score += 3;
  document.getElementById("scoreDisplay").innerText = score;
}

// Guest Score Board Function

function onePlusg() {
  score++;
  document.getElementById("guestScore").innerText = score;
}

function twoPlusg() {
  score += 2;
  document.getElementById("guestScore").innerText = score;
}

function threePlusg() {
  score += 3;
  document.getElementById("guestScore").textContent = score;
}

function reset() {
  let score = 0;
  let gu = document.getElementById("guestScore");
  let sd = document.getElementById("scoreDisplay");

  gu.textContent = score;
  sd.textContent = score;
}
