// Menu overlay: open, close, Escape key, and keep focus tidy for keyboard users.

const menu = document.getElementById('menu');
const openButton = document.getElementById('menu-open');
const closeButton = document.getElementById('menu-close');

function openMenu() {
  menu.hidden = false;
  openButton.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';   // stop the page scrolling behind the menu
  closeButton.focus();
}

function closeMenu() {
  menu.hidden = true;
  openButton.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
  openButton.focus();
}

openButton.addEventListener('click', openMenu);

// Anything marked data-close-menu (the dark background, the Contact link) closes it
menu.querySelectorAll('[data-close-menu]').forEach(function (el) {
  el.addEventListener('click', closeMenu);
});
closeButton.addEventListener('click', closeMenu);

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape' && !menu.hidden) closeMenu();

  // Keep Tab inside the open menu
  if (event.key === 'Tab' && !menu.hidden) {
    const focusable = menu.querySelectorAll('a[href], button');
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault(); last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault(); first.focus();
    }
  }
});

// If a project image file isn't in /assets yet, hide the broken icon
// and let the coloured placeholder show instead.
document.querySelectorAll('.card-media img').forEach(function (img) {
  function hideIfBroken() { if (img.naturalWidth === 0) img.remove(); }
  if (img.complete) hideIfBroken();
  else img.addEventListener('error', function () { img.remove(); });
});
