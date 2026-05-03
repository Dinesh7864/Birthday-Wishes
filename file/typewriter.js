(($) => {
  $.fn.typewriter = function typewriter() {
    this.each(function initTypewriter() {
      const ele = $(this);
      const str = ele.html();
      let progress = 0;

      ele.html('');

      const timer = setInterval(() => {
        const current = str.substr(progress, 1);

        if (current === '<') {
          progress = str.indexOf('>', progress) + 1;
        } else {
          progress += 1;
        }

        ele.html(`${str.substring(0, progress)}${progress & 1 ? '_' : ''}`);

        if (progress >= str.length) {
          clearInterval(timer);
        }
      }, 75);
    });

    return this;
  };
})(jQuery);
