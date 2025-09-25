
let timer;
let remainingTime = 0;
let isRunning = false;

function updateDisplay(seconds) {
    const hrs = String(Math.floor(seconds / 3600)).padStart(2, '0');
    const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
    const secs = String(seconds % 60).padStart(2, '0');
    document.getElementById('timeDisplay').textContent = `${hrs}:${mins}:${secs}`;
}

function startTimer() {
    if (isRunning) return;
    const h = parseInt(document.getElementById('hours').value) || 0;
    const m = parseInt(document.getElementById('minutes').value) || 0;
    const s = parseInt(document.getElementById('seconds').value) || 0;
    if (remainingTime === 0) {
        remainingTime = h * 3600 + m * 60 + s;
    }
    if (remainingTime <= 0) return;
    isRunning = true;
    timer = setInterval(() => {
        if (remainingTime > 0) {
            remainingTime--;
            updateDisplay(remainingTime);
        } else {
            clearInterval(timer);
            isRunning = false;
            document.getElementById('alarmSound').play();
            if (Notification.permission === "granted") {
                new Notification("⏰ Time's up!");
            }
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timer);
    isRunning = false;
}

function resetTimer() {
    clearInterval(timer);
    isRunning = false;
    remainingTime = 0;
    updateDisplay(0);
}

function snoozeTimer() {
    clearInterval(timer);
    remainingTime = 5 * 60; // 5 minutes
    isRunning = false;
    startTimer();
}

function toggleTheme() {
    document.body.classList.toggle("light");
}

// Request notification permission on load
if (Notification.permission !== "granted") {
    Notification.requestPermission();
}
