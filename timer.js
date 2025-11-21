class CountdownTimer {
  constructor({ selector, targetDate }) {
    this.ref = document.querySelector(selector);
    this.targetDate = targetDate;

    this.daysRef = this.ref.querySelector('[data-value="days"]');
    this.hoursRef = this.ref.querySelector('[data-value="hours"]');
    this.minsRef = this.ref.querySelector('[data-value="mins"]');
    this.secsRef = this.ref.querySelector('[data-value="secs"]');

    this.start();
  }

  start() {
    this.intervalId = setInterval(() => {
      const now = Date.now();
      const time = this.targetDate - now;

      if (time <= 0) {
        clearInterval(this.intervalId);
        this.updateClock(0, 0, 0, 0);
        return;
      }

      const days = Math.floor(time / (1000 * 60 * 60 * 24));
      const hours = Math.floor((time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const mins = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((time % (1000 * 60)) / 1000);

      this.updateClock(days, hours, mins, secs);
    }, 1000);
  }

  updateClock(days, hours, mins, secs) {
    this.daysRef.textContent = days;
    this.hoursRef.textContent = this.addLeadingZero(hours);
    this.minsRef.textContent = this.addLeadingZero(mins);
    this.secsRef.textContent = this.addLeadingZero(secs);
  }

  addLeadingZero(value) {
    return String(value).padStart(2, "0");
  }
}

new CountdownTimer({
  selector: '#timer-1',
  targetDate: new Date('Jan 1, 2026 00:00:00'),

});
