// Tema claro / oscuro.
// Se carga en el <head> (sin defer) para aplicar el tema antes del primer
// pintado. El tema por defecto es el claro; el boton [data-theme-toggle]
// alterna entre claro y oscuro y recuerda la eleccion.
(function () {
  var KEY = 'theme';
  var root = document.documentElement;
  var isEnglish = (root.getAttribute('lang') || '').toLowerCase().indexOf('en') === 0;

  function current() {
    try {
      if (localStorage.getItem(KEY) === 'dark') return 'dark';
    } catch (error) {}
    return 'light';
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
