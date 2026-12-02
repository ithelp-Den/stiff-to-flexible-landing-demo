function formatTime(totalSeconds) {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return {
        hours: hours.toString().padStart(2, '0'),
        minutes: minutes.toString().padStart(2, '0'),
        seconds: seconds.toString().padStart(2, '0')
    };
}

function updateTimer() {
    const CYCLE_DURATION_SECONDS = 30 * 60; // 30 хвилин у секундах (1800 с)

    // Отримуємо або створюємо початковий час у localStorage
    let startTime = localStorage.getItem('timer_start_timestamp');
    if (!startTime) {
        startTime = Date.now();
        localStorage.setItem('timer_start_timestamp', startTime);
    }

    // Вираховуємо, скільки секунд минуло з моменту першого старту
    const elapsedSeconds = Math.floor((Date.now() - parseInt(startTime, 10)) / 1000);

    // Отримуємо залишок секунд у поточному 30-хвилинному циклі
    const remainingSeconds = CYCLE_DURATION_SECONDS - (elapsedSeconds % CYCLE_DURATION_SECONDS);

    // Форматуємо час
    const formatted = formatTime(remainingSeconds);

    // Оновлюємо всі таймери на сторінці
    const timers = document.querySelectorAll('.timer');
    timers.forEach(timer => {
        const hoursEl = timer.querySelector('.hours');
        const minutesEl = timer.querySelector('.minutes');
        const secondsEl = timer.querySelector('.seconds');

        if (hoursEl) hoursEl.textContent = formatted.hours;
        if (minutesEl) minutesEl.textContent = formatted.minutes;
        if (secondsEl) secondsEl.textContent = formatted.seconds;
    });
}

// Початковий запуск та інтервал оновлення щосекунди
updateTimer();
setInterval(updateTimer, 1000);