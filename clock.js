
// Clock Functionality
let clock = document.getElementById('clock');

function updateClock() {
    var now = new Date();
    console.log(now);
    var hours = now.getHours();
    console.log(hours);
    var minutes = now.getMinutes();
    console.log(minutes);
    var seconds = now.getSeconds();
    console.log(seconds);
    let period;

    if (hours < 12) {
        period = 'AM';
    } else {
        period = 'PM';
    }
    
    if (hours === 0) {
        hours = 12
    } else if (hours > 12) {
        hours -= 12
    }

    hours = hours.toString().padStart(2, '0');
    minutes = minutes.toString().padStart(2, '0');
    seconds = seconds.toString().padStart(2, '0');

    clock.textContent = hours + ':' + minutes + ':' + seconds + ' ' + period;

}

updateClock();
setInterval(updateClock, 1000);

// Button Functionality

let startButton = document.getElementById('startbutton');
let stopButton = document.getElementById('stopbutton');
let resetButton = document.getElementById('resetbutton');

// Cat Functionality

let catButton = document.getElementById('cat-button')

catButton.addEventListener('click', playSound)

let sound = new Audio('cat-sound-effect.mp3');

function playSound() {
    sound.currentTime = 0;
    sound.play()
}
