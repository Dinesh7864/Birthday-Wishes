function padTime(value) {
  return value < 10 ? `0${value}` : `${value}`;
}

function timeElapse(date) {
  const current = new Date();
  let seconds = Math.floor((Date.parse(current) - Date.parse(date)) / 1000);

  const days = Math.floor(seconds / (3600 * 24));
  seconds %= 3600 * 24;

  const hours = Math.floor(seconds / 3600);
  seconds %= 3600;

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  const result = `Days <span class="digit">${days}</span> Hours <span class="digit">${padTime(hours)}</span> Minutes <span class="digit">${padTime(minutes)}</span> Seconds <span class="digit">${padTime(remainingSeconds)}</span>`;
  $('#clock').html(result);

  const text = 'THE WORLD JUST GOT LUCKIER SINCE';
  $('#message-box').text(text);
}

window.timeElapse = timeElapse;
