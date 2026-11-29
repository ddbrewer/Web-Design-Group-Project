// Display the current time and update it every second.
function updateClock() {
    const clock = document.getElementById("clock");
    const now = new Date();

    clock.textContent = now.toLocaleTimeString();
}

updateClock();
setInterval(updateClock, 1000);
