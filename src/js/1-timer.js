import flatpickr from 'flatpickr';
import 'flatpickr/dist/flatpickr.min.css';
import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

const refs = {
  input: document.querySelector('#datetime-picker'),
  startButton: document.querySelector('[data-start]'),
  days: document.querySelector('[data-days]'),
  hours: document.querySelector('[data-hours]'),
  minuts: document.querySelector('[data-minutes]'),
  seconds: document.querySelector('[data-seconds]'),
};

let userDate = null;

refs.startButton.disabled = true;

const timer = {
  intervalId: null,
  refs: {
    days: refs.days,
    hours: refs.hours,
    minuts: refs.minuts,
    seconds: refs.seconds,
  },

  start() {
    refs.startButton.disabled = true;
    refs.input.disabled = true;

    this.intervalId = setInterval(() => {
      const diff = userDate.getTime() - Date.now();
      if (diff <= 0) {
        this.stop();
        return;
      }
      const timeComponents = this.getTimeComponents(diff);
      this.updateTimer(timeComponents);
    }, 1000);
  },

  stop() {
    clearInterval(this.intervalId);
    refs.input.disabled = false;
    this.updateTimer({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  },

  updateTimer({ days, hours, minutes, seconds }) {
    this.refs.days.textContent = this.pad(days);
    this.refs.hours.textContent = this.pad(hours);
    this.refs.minuts.textContent = this.pad(minutes);
    this.refs.seconds.textContent = this.pad(seconds);
  },
  getTimeComponents(ms) {
    const second = 1000;
    const minute = second * 60;
    const hour = minute * 60;
    const day = hour * 24;

    const days = Math.floor(ms / day);
    const hours = Math.floor((ms % day) / hour);
    const minutes = Math.floor(((ms % day) % hour) / minute);
    const seconds = Math.floor((((ms % day) % hour) % minute) / second);

    return { days, hours, minutes, seconds };
  },

  pad(value) {
    return String(value).padStart(2, '0');
  },
};

const fpOptions = {
  enableTime: true,
  time_24hr: true,
  defaultDate: new Date(),
  minuteIncrement: 1,
  onClose(selectedDates) {
    const selectedDate = selectedDates[0];
    const currentTime = Date.now();

    if (selectedDate.getTime() <= currentTime) {
      iziToast.error({
        title: 'Error',
        message: 'Please choose a date in the future',
        position: 'topRight',
      });
      refs.startButton.disabled = true;
      userDate = null;
    } else {
      refs.startButton.disabled = false;
      userDate = selectedDate;
    }
  },
};
flatpickr(refs.input, fpOptions);
refs.startButton.addEventListener('click', () => {
  if (userDate) {
    timer.start();
  }
});
