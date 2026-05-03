function padTime(value) {
  return value < 10 ? `0${value}` : `${value}`;
}

function timeElapse(date) {
  const nowMs = Date.now();
  const startMs = new Date(date).getTime();
  let totalSeconds = Math.max(0, Math.floor((nowMs - startMs) / 1000));

  const days = Math.floor(totalSeconds / 86400);
  totalSeconds %= 86400;

  const hours = Math.floor(totalSeconds / 3600);
  totalSeconds %= 3600;

  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  const result = `Days <span class="digit">${days}</span> Hours <span class="digit">${padTime(hours)}</span> Minutes <span class="digit">${padTime(minutes)}</span> Seconds <span class="digit">${padTime(seconds)}</span>`;
  $('#clock').html(result);
  $('#message-box').text('THE WORLD JUST GOT LUCKIER SINCE');
}

window.timeElapse = timeElapse;
