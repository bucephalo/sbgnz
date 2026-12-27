// Tema claro / oscuro.
// Se carga en el <head> (sin defer) para aplicar el tema antes del primer
// pintado. El botón [data-theme-toggle] alterna entre claro y oscuro.
(function () {
  var KEY = 'theme';
  var root = document.documentElement;
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  var isEnglish = (root.getAttribute('lang') || '').toLowerCase().indexOf('en') === 0;

  function current() {
    try {
      var value = localStorage.getItem(KEY);
      if (value === 'light' || value === 'dark') return value;
    } catch (error) {}
    // Sin preferencia guardada, arranca con el ajuste del sistema.
    return mq && mq.matches ? 'dark' : 'light';
  }

  function apply() {
    var theme = current();
    root.setAttribute('data-theme', theme);

    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0b1120' : '#ffffff');

    var button = document.querySelector('[data-theme-toggle]');
    if (button) {
      var next = theme === 'dark' ? 'light' : 'dark';
      var labels = isEnglish
        ? { dark: 'Switch to dark theme', light: 'Switch to light theme' }
        : { dark: 'Cambiar a tema oscuro', light: 'Cambiar a tema claro' };
      button.setAttribute('aria-label', labels[next]);
      button.setAttribute('title', labels[next]);
    }
  }

  apply();

  function init() {
    var button = document.querySelector('[data-theme-toggle]');
    if (button) {
      button.addEventListener('click', function () {
        var next = current() === 'dark' ? 'light' : 'dark';
        try {
          localStorage.setItem(KEY, next);
        } catch (error) {}
        apply();
      });
    }
    apply();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
