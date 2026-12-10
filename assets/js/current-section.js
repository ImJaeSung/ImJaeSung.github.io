const header = document.querySelector('.site-header');
const sections = [...document.querySelectorAll('main > section')].map(section => ({
  element: section,
  title: section.querySelector('h1, h2').textContent.trim(),
}));

const label = document.createElement('span');
label.className = 'current-section';
label.hidden = true;
header.append(label);

function updateCurrentSection() {
  const headerBottom = header.getBoundingClientRect().bottom;
  const atPageEnd = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight;
  const current = atPageEnd
    ? sections[sections.length - 1]
    : sections.find(section => section.element.getBoundingClientRect().bottom > headerBottom);

  label.hidden = window.scrollY < header.offsetHeight || !current;
  if (current && label.textContent !== current.title) {
    label.textContent = current.title;
  }
}

window.addEventListener('scroll', updateCurrentSection, { passive: true });
window.addEventListener('resize', updateCurrentSection);
window.addEventListener('load', updateCurrentSection);
updateCurrentSection();
