// Base ingredients for 4 persons
const baseIngredients = [
  { name: "Arroz Bomba", amount: 400, unit: "g" },
  { name: "Fumet de Pescado (Caldo)", amount: 1.2, unit: "L" },
  { name: "Gamba Roja de Menorca", amount: 8, unit: "unidades" },
  { name: "Sepia de la Isla", amount: 1, unit: "unidad grande" },
  { name: "Cigalas del Mercat des Peix", amount: 4, unit: "unidades" },
  { name: "Tomàtiga de Ramellet", amount: 2, unit: "unidades ralladas" },
  { name: "Pimiento Rojo", amount: 0.5, unit: "unidad" },
  { name: "Dientes de Ajo", amount: 3, unit: "dientes" },
  { name: "Azafrán en Hebra", amount: 1, unit: "pizca" },
  { name: "Pimentón Dulce", amount: 1, unit: "cucharadita" },
  { name: "Aceite de Oliva Virgen Extra", amount: 80, unit: "ml" },
  { name: "Sal y Perejil", amount: 1, unit: "al gusto" }
];

let servings = 4;

// DOM Elements
const servingsCountEl = document.getElementById("servings-count");
const btnMinus = document.getElementById("btn-minus");
const btnPlus = document.getElementById("btn-plus");
const ingredientsListEl = document.getElementById("ingredients-list");

// Timer Elements
const timerMinutesEl = document.getElementById("timer-minutes");
const timerSecondsEl = document.getElementById("timer-seconds");
const btnTimerStart = document.getElementById("btn-timer-start");
const btnTimerPause = document.getElementById("btn-timer-pause");
const btnTimerReset = document.getElementById("btn-timer-reset");

let timerInterval = null;
let totalSeconds = 18 * 60; // 18 minutes default
let isTimerRunning = false;

// Render Ingredients
function renderIngredients() {
  ingredientsListEl.innerHTML = "";
  const factor = servings / 4;

  baseIngredients.forEach((ing, index) => {
    const li = document.createElement("li");
    li.className = "ingredient-item";

    let amountText = "";
    if (typeof ing.amount === "number") {
      const scaled = (ing.amount * factor).toFixed(ing.amount % 1 === 0 ? 0 : 1);
      amountText = `${scaled} ${ing.unit}`;
    } else {
      amountText = ing.unit;
    }

    li.innerHTML = `
      <input type="checkbox" id="ing-${index}">
      <label for="ing-${index}"><strong>${amountText}</strong> - ${ing.name}</label>
    `;

    // Toggle checked class
    const checkbox = li.querySelector("input");
    checkbox.addEventListener("change", (e) => {
      if (e.target.checked) {
        li.classList.add("checked");
      } else {
        li.classList.remove("checked");
      }
    });

    ingredientsListEl.appendChild(li);
  });
}

// Servings Event Listeners
btnMinus.addEventListener("click", () => {
  if (servings > 1) {
    servings--;
    servingsCountEl.textContent = servings;
    renderIngredients();
  }
});

btnPlus.addEventListener("click", () => {
  if (servings < 20) {
    servings++;
    servingsCountEl.textContent = servings;
    renderIngredients();
  }
});

// Step Completion Checkboxes
document.querySelectorAll(".step-card").forEach((card) => {
  const checkbox = card.querySelector('input[type="checkbox"]');
  checkbox.addEventListener("change", (e) => {
    if (e.target.checked) {
      card.classList.add("completed");
    } else {
      card.classList.remove("completed");
    }
  });
});

// Timer Logic
function updateTimerDisplay() {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  timerMinutesEl.textContent = String(mins).padStart(2, "0");
  timerSecondsEl.textContent = String(secs).padStart(2, "0");
}

function startTimer() {
  if (isTimerRunning) return;
  isTimerRunning = true;
  btnTimerStart.disabled = true;
  btnTimerPause.disabled = false;

  timerInterval = setInterval(() => {
    if (totalSeconds > 0) {
      totalSeconds--;
      updateTimerDisplay();
    } else {
      clearInterval(timerInterval);
      isTimerRunning = false;
      btnTimerStart.disabled = false;
      btnTimerPause.disabled = true;
      alert("¡Tiempo cumplido! El arroz está listo para reposar.");
    }
  }, 1000);
}

function pauseTimer() {
  if (!isTimerRunning) return;
  clearInterval(timerInterval);
  isTimerRunning = false;
  btnTimerStart.disabled = false;
  btnTimerPause.disabled = true;
}

function resetTimer() {
  clearInterval(timerInterval);
  isTimerRunning = false;
  totalSeconds = 18 * 60;
  updateTimerDisplay();
  btnTimerStart.disabled = false;
  btnTimerPause.disabled = true;
}

btnTimerStart.addEventListener("click", startTimer);
btnTimerPause.addEventListener("click", pauseTimer);
btnTimerReset.addEventListener("click", resetTimer);

// Initial Load
renderIngredients();
updateTimerDisplay();
