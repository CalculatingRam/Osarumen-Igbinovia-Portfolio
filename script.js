// Flags placeholder links (email, GitHub, demo, repo) so they're easy to spot
// in dev tools until real details are filled in. Safe to remove once done.
document.querySelectorAll('[data-placeholder]').forEach((el) => {
  el.addEventListener('click', (e) => {
    if (el.getAttribute('href') === '#') {
      e.preventDefault();
      console.warn(
        `Placeholder link "${el.dataset.placeholder}" needs a real URL — edit it in index.html.`
      );
    }
  });
});
