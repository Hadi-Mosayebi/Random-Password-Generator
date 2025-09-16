const characters = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "~",
  "`",
  "!",
  "@",
  "#",
  "$",
  "%",
  "^",
  "&",
  "*",
  "(",
  ")",
  "_",
  "-",
  "+",
  "=",
  "{",
  "[",
  "}",
  "]",
  ",",
  "|",
  ":",
  ";",
  "<",
  ">",
  ".",
  "?",
  "/",
];

const passwordEl = document.getElementById("password");

function generate() {
  let password = "";

  for (let x = 0; x < 16; x += 1) {
    let i = Math.floor(Math.random() * characters.length);
    password += characters[i];
  }
  passwordEl.textContent = password;
}

const color = [
  "#39FF14",
  "#FF5F1F",
  "#FF6EC7",
  "#1F51FF",
  "#9D00FF",
  "#FFFF33",
  "#00FFF7",
  "#FF073A",
  "#BFFF00",
  "#FF4040",
  "#10b981",
];

const mainEl = document.querySelector(".main");
const h1GreenEl = document.querySelector(".h1-green");
const btnEl = document.querySelector(".btn");
const hrEl = document.querySelector(".hr");

function changeColor() {
  let theme = Math.floor(Math.random() * color.length);
  let randomColor = color[theme];
  mainEl.style.boxShadow = `0 0 40px ${randomColor}`;
  h1GreenEl.style.color = randomColor;
  btnEl.style.backgroundColor = randomColor;
  btnEl.style.boxShadow = `0 0 10px ${randomColor}`;
  hrEl.style.borderBottom = `2px solid ${randomColor}`;
  passwordEl.style.color = randomColor;
  passwordEl.style.boxShadow = `0 0 10px ${randomColor}`;
}
