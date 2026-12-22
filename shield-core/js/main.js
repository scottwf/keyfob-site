// The site works fully without JavaScript. This only fills in the footer year.
document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
