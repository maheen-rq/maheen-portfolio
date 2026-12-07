// Case study page.
//
// 1. Highlights the item in the left list that matches the section
//    currently being read on the right.
// 2. Shows a coloured placeholder if a case-study image file is missing.
//
// The left list stays in place while you scroll because of CSS
// (position: sticky in style.css). It stops when the last section,
// Final designs, ends.

const links = Array.from(document.querySelectorAll('.process-index a'));
const steps = links.map(function (link) {
  return document.querySelector(link.getAttribute('href'));
});

let waiting = false;

function highlightCurrent() {
  waiting = false;

  // A section counts as "current" once its top passes 35% of the way down the window
  const line = window.innerHeight * 0.35;
  let current = 0;
  steps.forEach(function (step, i) {
    if (step.getBoundingClientRect().top <= line) current = i;
  });

  links.forEach(function (link, i) {
    const active = i === current;
    link.classList.toggle('is-active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

function onScroll() {
  if (!waiting) {
    waiting = true;
    requestAnimationFrame(highlightCurrent);
  }
}

window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll);
highlightCurrent();

// Missing image: remove the broken icon and let the placeholder show
document.querySelectorAll('.shot img').forEach(function (img) {
  function showPlaceholder() {
    img.closest('.shot').classList.add('is-empty');
    img.remove();
  }
  if (img.complete) {
    if (img.naturalWidth === 0) showPlaceholder();
  } else {
    img.addEventListener('error', showPlaceholder);
  }
});
