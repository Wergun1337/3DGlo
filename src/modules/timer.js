const timer = (deadline) => {
    const timerHours = document.getElementById('timer-hours');
    const timerMinutes = document.getElementById('timer-minutes');
    const timerSeconds = document.getElementById('timer-seconds');

    const getTimeRemaining = () => {
        const dateStop = new Date(deadline).getTime();
        const dateNow = Date.now();

        const timeRemaining = Math.max(0, Math.floor((dateStop - dateNow) / 1000));

        const hours = Math.floor(timeRemaining / 3600);
        const minutes = Math.floor(timeRemaining / 60) % 60;
        const seconds = timeRemaining % 60;

        return {
            timeRemaining,
            hours,
            minutes,
            seconds
        };
    };

    const updateClock = () => {
        console.log('Timer updated');

        const getTime = getTimeRemaining();

        timerHours.textContent = String(getTime.hours).padStart(2, '0');
        timerMinutes.textContent = String(getTime.minutes).padStart(2, '0');
        timerSeconds.textContent = String(getTime.seconds).padStart(2, '0');

        return getTime.timeRemaining;
    };

    if (updateClock() > 0) {
        const intervalId = setInterval(() => {
            if (updateClock() <= 0) {
                clearInterval(intervalId);
            }
        }, 1000);
    }
};

export default timer;
