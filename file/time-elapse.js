function timeElapse(date) {
  const current = new Date();
  let seconds = (Date.parse(current) - Date.parse(date)) / 1000;

  const days = Math.floor(seconds / (3600 * 24));
  seconds %= 3600 * 24;

  let hours = Math.floor(seconds / 3600);
  if (hours < 10) {
    hours = `0${hours}`;
  }

  seconds %= 3600;

  let minutes = Math.floor(seconds / 60);
  if (minutes < 10) {
    minutes = `0${minutes}`;
  }

  const result = `Days <span class="digit">${days}</span> Hours <span class="digit">${hours}</span> Minutes <span class="digit">${minutes}`;
  $('#clock').html(result);

  const text = 'THE WORLD JUST GOT LUCKIER SINCE ';
  $('#message-box').html(text);
}

window.timeElapse = timeElapse;
