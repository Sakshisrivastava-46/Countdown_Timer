// select all needed Elements
const counterFormArea = document.querySelector(".form-area"),
    counterForm = document.querySelector("#counter-form"),
    counterDate = document.querySelector("#counter-date"),
    counterEl = document.querySelector("#counter"),
    counterTitleEl = document.querySelector("#counter-title"),
    timeElements = document.querySelectorAll('span'),
    counterCloseBtn = document.querySelector("#counter-close"),
    counterResetBtn = document.querySelector("#counter-reset"),
    circularProgress = document.querySelector(".circular-progress"),
    progressValue = document.querySelector(".progress-value");


// bound previous dates
let today = new Date().toISOString().split('T')[0];
counterDate.setAttribute('min', today);



let countdownValue = Date;
let countdownActive;
let totalMs;
let title = '',
    date = '',
    time = '';

const second = 1000,
    minute = second * 60,
    hour = minute * 60,
    day = hour * 24;



function updateDom() {

    countdownActive = setInterval(() => {
        let now = new Date().getTime();
        let distance = countdownValue - now;//diffMs

        // converting remaining time in days, hours, minutes & seconds
        const days = Math.floor(distance / day),
            hours = Math.floor((distance % day) / hour),
            minutes = Math.floor((distance % hour) / minute),
            seconds = Math.floor((distance % minute) / second);

        if (distance < 0) {
            distance = 0;
            console.log(`distance=${distance} seconds=${seconds}`);
            counterEl.hidden = false;
            counterFormArea.hidden = true;
            clearInterval(countdownActive);
            circularProgress.style.background = `conic-gradient(rgba(255, 0, 0, 0.51) 360deg,#ededed 0deg)`;
            // circularProgress.style.background = `conic-gradient(#fcfcfc2f 360deg,#ededed 0deg)`;
            counterTitleEl.textContent = `${title} Over`;
            progressValue.style.color = `#fcfcfc52`;
            counterTitleEl.classList.add("finished");

        } else {
            // miliseconds -> % 
            let progress = Math.ceil(((totalMs - distance) / totalMs) * 100);
            if (progress > 100) progress = 100;
            // % -> degree 
            let degree = Math.ceil(360 - (progress * 3.6));

            // setting countdown ring
            circularProgress.style.background = `conic-gradient(#21f685 ${degree}deg,#fcfcfc2f 0deg)`;


            // seting days, hours, minutes,  seconds & counter title in html
            timeElements[0].textContent = days;
            timeElements[1].textContent = hours;
            timeElements[2].textContent = minutes;
            timeElements[3].textContent = seconds;
            counterTitleEl.textContent = title;

            // hidding form and showing countdown display
            counterFormArea.hidden = true;
            counterEl.hidden = false;
        }
    }, 1000);
}

function updateCounter(e) {
    e.preventDefault();

    title = e.srcElement[0].value;
    date = e.srcElement[1].value;
    time = e.srcElement[2].value;

    if (date === "") {
        alert("Enter a valid date!");
    } else {
        countdownValue = new Date(`${date}T${time}:00`).getTime();//targetMs
        totalMs = countdownValue - Date.now();

        updateDom();
    }
}

function reset() {
    counterEl.hidden = true;

    progressValue.style.color = `#e6ece9`;
    counterTitleEl.classList.remove("finished");

    clearInterval(countdownActive);

    title = '';
    date = '';
    time = '';

    counterFormArea.hidden = false;
}



counterForm.addEventListener('submit', updateCounter);
counterResetBtn.addEventListener('click', reset);
counterCloseBtn.addEventListener('click', reset);

