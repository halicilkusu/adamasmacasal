
const turkishLetters = [
  "a", "b", "c", "ç", "d", "e", "f", "g", "ğ", "h",
  "ı", "i", "j", "k", "l", "m", "n", "o", "ö", "p",
  "r", "s", "ş", "t", "u", "ü", "v", "y", "z"
];


const canvas = document.getElementById("hangmanCanvas");
const ctx = canvas.getContext("2d");

const wordList = ["resüsitasyon", "entübasyon", "oksijenasyon", "hipertansiyon", "kardiyoloji","ventilasyon","stabilizasyon", "dekompresyon" ,"hiperglisemi", "elektrokardiyografi", "kalbimdesin", "pril","pilav" , "winston", "Monitörizasyon" , "kartopu" , "elifim" ,"seviyorum",  "fındık", "owls", "Bilinçsizlik", ];
let selectedWord = "";
let correctLetters = [];
let wrongLetters = [];
const maxWrong = 6;

const wordDiv = document.getElementById("word");
const wrongDiv = document.getElementById("wrongLetters");
const keyboardDiv = document.getElementById("keyboard");
const messageDiv = document.getElementById("message");
const restartBtn = document.getElementById("restart");

// Oyun başlat
function startGame() {
  selectedWord = wordList[Math.floor(Math.random() * wordList.length)];
  correctLetters = [];
  wrongLetters = [];
  messageDiv.textContent = "";
  restartBtn.style.display = "none";
  generateKeyboard();
  updateWordDisplay();
  wrongDiv.textContent = "Hatalı Harfler: ";
}

function generateKeyboard() {
  keyboardDiv.innerHTML = "";
  turkishLetters.forEach(letter => {
    const btn = document.createElement("button");
    btn.textContent = letter;
    btn.onclick = () => handleGuess(letter);
    keyboardDiv.appendChild(btn);
  });
}

  


function updateWordDisplay() {
  const display = selectedWord
    .split("")
    .map(letter => (correctLetters.includes(letter) ? letter : "_"))
    .join(" ");
  wordDiv.textContent = display;

  if (!display.includes("_")) {
    messageDiv.textContent = "🎉 Tebrikler! Kazandın.";
    endGame();
  }
}

function handleGuess(letter) {
  if (correctLetters.includes(letter) || wrongLetters.includes(letter)) return;

  if (selectedWord.includes(letter)) {
    correctLetters.push(letter);
  } else {
    wrongLetters.push(letter);
    drawHangman(wrongLetters.length + 1);

    wrongDiv.textContent = "Hatalı Harfler: " + wrongLetters.join(", ");
  }

  updateWordDisplay();

  if (wrongLetters.length >= maxWrong) {
    messageDiv.textContent = `😢 Kaybettin! Kelime: ${selectedWord}`;
    endGame();
  }
}

function endGame() {
  const buttons = keyboardDiv.querySelectorAll("button");
  buttons.forEach(btn => btn.disabled = true);
  restartBtn.style.display = "inline-block";
}

function restartGame() {
 startGame();
}


startGame();

function drawHangman(stage) {
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#000";

  switch (stage) {
    case 1: // Direk
      ctx.beginPath(); ctx.moveTo(10, 230); ctx.lineTo(190, 230); ctx.stroke(); // Zemin
      ctx.beginPath(); ctx.moveTo(50, 230); ctx.lineTo(50, 20); ctx.stroke();   // Dikey direk
      ctx.beginPath(); ctx.moveTo(50, 20); ctx.lineTo(130, 20); ctx.stroke();   // Üst kiriş
      ctx.beginPath(); ctx.moveTo(130, 20); ctx.lineTo(130, 40); ctx.stroke();  // İp
      break;

    case 2: // Kafa
      ctx.beginPath(); ctx.arc(130, 60, 20, 0, Math.PI * 2); ctx.stroke();
      break;

    case 3: // Gövde
      ctx.beginPath(); ctx.moveTo(130, 80); ctx.lineTo(130, 140); ctx.stroke();
      break;

    case 4: // Sol kol
      ctx.beginPath(); ctx.moveTo(130, 100); ctx.lineTo(110, 120); ctx.stroke();
      break;

    case 5: // Sağ kol
      ctx.beginPath(); ctx.moveTo(130, 100); ctx.lineTo(150, 120); ctx.stroke();
      break;

    case 6: // Sol bacak
      ctx.beginPath(); ctx.moveTo(130, 140); ctx.lineTo(110, 180); ctx.stroke();
      break;

    case 7: // Sağ bacak
      ctx.beginPath(); ctx.moveTo(130, 140); ctx.lineTo(150, 180); ctx.stroke();
      break;
  }
}
