(() => {
  const win = $(window);
  let clientWidth = win.width();
  let clientHeight = win.height();

  win.on('resize', () => {
    const newWidth = win.width();
    const newHeight = win.height();

    if (newWidth !== clientWidth && newHeight !== clientHeight) {
      location.replace(location.href);
    }

    clientWidth = newWidth;
    clientHeight = newHeight;
  });
})();
