
// =================================
// LIVE CLOCK & DATE - MALAYSIA TIME
// =================================

function updateClock() {
    const now = new Date();

    const timeOptions = {
        timeZone: "Asia/Kuala_Lumpur",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    };

    const dayOptions = {
        timeZone: "Asia/Kuala_Lumpur",
        weekday: "long"
    };

    const dateOptions = {
        timeZone: "Asia/Kuala_Lumpur",
        day: "2-digit",
        month: "long",
        year: "numeric"
    };

    const clockElement = document.getElementById("clock");
    const dayElement = document.getElementById("day");
    const dateElement = document.getElementById("date");

    if (clockElement) {
        clockElement.textContent =
            new Intl.DateTimeFormat("en-MY", timeOptions).format(now);
    }

    if (dayElement) {
        dayElement.textContent =
            new Intl.DateTimeFormat("en-MY", dayOptions).format(now);
    }

    if (dateElement) {
        dateElement.textContent =
            new Intl.DateTimeFormat("en-MY", dateOptions).format(now);
    }
}

// Update immediately when page loads
updateClock();

// Refresh every second
setInterval(updateClock, 1000);
