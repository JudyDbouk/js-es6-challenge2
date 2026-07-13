const timer = document.getElementById("timer");

const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");

stopBtn.disabled = true;

let interval = null;
let startTime = 0;
let elapsedTime = 0;

const showTime = () => {
    const totalSeconds = Math.floor(elapsedTime / 1000);

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const hrs = String(hours).padStart(2, "0");
    const min = String(minutes).padStart(2, "0");
    const sec = String(seconds).padStart(2, "0");

    timer.textContent = `${hrs}:${min}:${sec}`;
};

const startTimer = () => {

    if(interval){
        return;
    }

    startBtn.disabled = true;
    stopBtn.disabled = false;

    startTime = Date.now() - elapsedTime;

    interval = setInterval(() => {
        elapsedTime = Date.now() - startTime;
        showTime();
    }, 100);

};

const stopTimer = () => {
    clearInterval(interval);
    interval = null;

    startBtn.disabled = false;
    stopBtn.disabled = true;
};

const resetTimer = () => {
    stopTimer();

    startTime = 0;
    elapsedTime = 0;

    showTime();
};

startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);