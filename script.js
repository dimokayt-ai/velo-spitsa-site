(function () {
  'use strict';

  // Мобильное меню
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('main-nav');

  if (burger && nav) {
    burger.addEventListener('click', function () {
      var isOpen = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!isOpen));
      burger.setAttribute('aria-label', isOpen ? 'Открыть меню' : 'Закрыть меню');
      nav.classList.toggle('open', !isOpen);
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        burger.setAttribute('aria-expanded', 'false');
        burger.setAttribute('aria-label', 'Открыть меню');
        nav.classList.remove('open');
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        burger.setAttribute('aria-expanded', 'false');
        burger.setAttribute('aria-label', 'Открыть меню');
        nav.classList.remove('open');
        burger.focus();
      }
    });
  }

  // FAQ-аккордеон
  var toggles = document.querySelectorAll('.faq-toggle');
  toggles.forEach(function (toggle) {
    toggle.addEventListener('click', function () {
      var item = toggle.closest('.faq-item');
      var isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      item.classList.toggle('open', !isOpen);
    });
  });

  // Форма записи: чисто фронтовое демо, никуда не отправляет
  var form = document.getElementById('booking-form');
  var success = document.getElementById('form-success');
  var againButton = document.getElementById('form-again');

  if (form && success) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      form.hidden = true;
      success.hidden = false;
    });

    if (againButton) {
      againButton.addEventListener('click', function () {
        success.hidden = true;
        form.hidden = false;
        form.reset();
        document.getElementById('field-name').focus();
      });
    }
  }
})();
