const timer = document.getElementById("timer");

const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");

let seconds = 0;
let minutes = 0;
let interval = null;

const showTime = () => {
    let sec = seconds;
    let min = minutes;

    if(sec < 10){
        sec = "0" + sec;
    }

    if(min < 10){
        min = "0" + min;
    }

    timer.textContent = `${min}:${sec}`;
};

const startTimer = () => {
    if(interval){
        return;
    }

    interval = setInterval(() => {
        seconds++;

        if(seconds === 60){
            seconds = 0;
            minutes++;
        }

        showTime();
    }, 1000);
};

const stopTimer = () => {
    clearInterval(interval);
    interval = null;
};

const resetTimer = () => {
    stopTimer();

    seconds = 0;
    minutes = 0;

    showTime();
};

startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);