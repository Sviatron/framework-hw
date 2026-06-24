import Chart from "chart.js/auto";
import { error, success } from "@pnotify/core";
import "@pnotify/core/dist/PNotify.css";
import "@pnotify/core/dist/BrightTheme.css";

const keys = ["w", "a", "s", "d", "q", "e"];
let currentKeyIndex = 0;
const title = document.querySelector("#title");
const status = document.querySelector("#status");
const keyElement = document.querySelector("#key");
const restart = document.querySelector("#restart");

const setRandomKey = function () {
  currentKeyIndex = Math.floor(Math.random() * keys.length);
  keyElement.textContent = keys[currentKeyIndex];
};

function startGame() {
  status.textContent =
    "Game started! Press any key that pops up on the screen! ";
  setRandomKey();
}
restart.addEventListener("click", () => startGame());

document.addEventListener("keydown", (e) => {
  let currentKey = keys[currentKeyIndex];
  if (!keyElement.textContent) return;
  if (e.key === currentKey) {
    success({
      text: "Correct!",
    });
    setRandomKey();
  } else {
    error({
      text: "Oops! Try again!",
    });
  }
});

const chartData = {
  labels: [
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "11",
    "12",
    "13",
    "14",
    "15",
    "16",
    "17",
    "18",
    "19",
    "20",
    "21",
    "22",
    "23",
    "24",
    "25",
    "26",
    "27",
    "28",
    "29",
    "30",
  ],
  datasets: [
    {
      label: "Продажі за останній місяць",
      data: [
        150, 220, 180, 200, 250, 300, 280, 350, 400, 380, 420, 450, 500, 550,
        600, 650, 700, 750, 800, 850, 900, 950, 1000, 1050, 1100, 1150, 1200,
        1250, 1300, 1350,
      ],
      backgroundColor: "#2196f3",
      borderColor: "#2196f3",
      borderWidth: 1,
    },
  ],
};
const config = {
  type: "line",
  data: chartData,
  options: {},
};
const salesChart = new Chart(document.getElementById("sales-chart"), config);
