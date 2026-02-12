let timer;
let count = 0;
let minutes = 25;
let seconds = 0;
let isWork = true;

function updateDisplay() {
  document.querySelector('.min').innerHTML = String(minutes).padStart(2, '0');
  document.querySelector('.sec').innerHTML = String(seconds).padStart(2, '0');
}

function startTimer() {
  timer = setInterval(() => {
    if (seconds === 0) {
      if (minutes === 0) {
        clearInterval(timer);

        if (isWork) {
          isWork = false;
          minutes = 5;
          document.querySelector('.result').innerHTML = "It's Break Time!";
        } else {
            count++;
          document.querySelector('.result').innerHTML = `Round ${count} is Complet`;
          document.querySelector('.complet').innerHTML = count;
          setTimeout(() => {
            document.querySelector('.result').innerHTML = "Click Start to do it Again";
          }, 1000);
          return;
        }

        seconds = 0;
        startTimer();
        return;
      }
      minutes--;
      seconds = 59;
    } else {
      seconds--;
    }

    updateDisplay();
  }, 1000);
}

document.querySelector('.start').addEventListener('click', () => {
  clearInterval(timer);
  minutes = 25;
  seconds = 0;
  isWork = true;
  document.querySelector('.result').innerHTML = "It's Work Time!";
  updateDisplay();
  startTimer();
});

document.querySelector('.pause').addEventListener('click', () => {
  clearInterval(timer);
  document.querySelector('.result').innerHTML = "Timer Paused";
});

document.querySelector('.resume').addEventListener('click', () => {
    clearInterval(timer);
  startTimer();
});

document.querySelector('.reset').addEventListener('click', () => {
  clearInterval(timer);
  minutes = 25;
  seconds = 0;
  updateDisplay();
  document.querySelector('.result').innerHTML = "Click start to begin";
});
