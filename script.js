// script.js

let workTime = 25 * 60; // 25 minutes in seconds
let breakTime = 5 * 60; // 5 minutes in seconds
let isWorkSession = true;
let timeLeft = workTime;
let timerInterval = null;

const timerDisplay = document.getElementById("timer");
const statusDisplay = document.getElementById("status");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

// Format seconds into MM:SS
function formatTime(seconds) {
    let mins = Math.floor(seconds / 60);
    let secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

// Update timer display
function updateDisplay() {
    timerDisplay.textContent = formatTime(timeLeft);

    // Add warning animation for last 10 seconds
    if (timeLeft <= 10) {
        timerDisplay.classList.add("warning");
    } else {
        timerDisplay.classList.remove("warning");
    }
}

// Start countdown
function startTimer() {
    if (timerInterval) return; // prevent multiple intervals
    timerInterval = setInterval(() => {
        timeLeft--;
        updateDisplay();

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;

            // Switch session
            if (isWorkSession) {
                isWorkSession = false;
                timeLeft = breakTime;
                statusDisplay.textContent = "Break Time ☕";
            } else {
                isWorkSession = true;
                timeLeft = workTime;
                statusDisplay.textContent = "Work Time 🍅";
            }
            updateDisplay();
            startTimer(); // auto start next session
        }
    }, 1000);
}

// Pause countdown
function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

// Reset timer
function resetTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    isWorkSession = true;
    timeLeft = workTime;
    statusDisplay.textContent = "Work Time 🍅";
    updateDisplay();
}

// Event listeners
startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

// Initial display
updateDisplay();
