const header = document.querySelector('header.site')!;
const menu = header.querySelector<HTMLButtonElement>('.menu-toggle')!;
const nav = document.getElementById('main-nav')!;
const controls = header.querySelector<HTMLElement>('.controls')!;
const compact = matchMedia('(max-width: 480px)');
const pickers = controls.querySelectorAll('details');

function closePicker(picker: HTMLDetailsElement, restore = false) {
  picker.open = false;
  if (restore) picker.querySelector('summary')!.focus();
}

function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
  pickers.forEach(picker => closePicker(picker));
}

function placeControls() {
  closeMenu();
  if (compact.matches) nav.append(controls);
  else nav.after(controls);
}
compact.addEventListener('change', placeControls);
matchMedia('(max-width: 900px)').addEventListener('change', closeMenu);
placeControls();

menu.addEventListener('click', () => {
  if (menu.getAttribute('aria-expanded') === 'true') closeMenu();
  else menu.setAttribute('aria-expanded', 'true');
});

for (const picker of pickers) {
  const trigger = picker.querySelector('summary')!;
  const options = Array.from(picker.querySelectorAll<HTMLElement>('a, button'));
  const expanded = () => trigger.setAttribute('aria-expanded', String(picker.open));
  expanded();
  picker.addEventListener('toggle', expanded);
  picker.addEventListener('keydown', e => {
    const index = options.indexOf(document.activeElement as HTMLElement);
    let next: number;
    switch (e.key) {
      case 'ArrowDown': next = (index + 1) % options.length; break;
      case 'ArrowUp': next = index <= 0 ? options.length - 1 : index - 1; break;
      case 'Home': next = 0; break;
      case 'End': next = options.length - 1; break;
      default: return;
    }
    e.preventDefault();
    picker.open = true;
    options[next].focus();
  });
}

document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const open = controls.querySelector<HTMLDetailsElement>('details[open]');
  if (open) closePicker(open, true);
  else if (menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});

for (const event of ['focusin', 'click']) {
  document.addEventListener(event, e => {
    const target = e.target as Node;
    for (const picker of pickers) {
      if (picker.open && !picker.contains(target)) closePicker(picker);
    }
    if (!nav.contains(target) && !menu.contains(target)) {
      menu.setAttribute('aria-expanded', 'false');
    }
  });
}

const themes = controls.querySelector<HTMLDetailsElement>('.themes')!;
const trigger = themes.querySelector('summary')!;
const buttons = themes.querySelectorAll('button');
const root = document.documentElement;

function showTheme() {
  for (const button of buttons) {
    const active = button.dataset.mode === (root.dataset.theme || 'system');
    button.setAttribute('aria-pressed', String(active));
    if (active) {
      trigger.replaceChildren(...Array.from(button.children, child => child.cloneNode(true)));
      trigger.setAttribute('aria-label', trigger.dataset.label + ': ' + button.textContent!.trim());
    }
  }
}
showTheme();
for (const button of buttons) {
  button.addEventListener('click', () => {
    const mode = button.dataset.mode!;
    if (mode === 'system') delete root.dataset.theme;
    else root.dataset.theme = mode;
    try { localStorage.setItem('welico-theme', mode); } catch { /* Keep the session theme. */ }
    showTheme();
    closePicker(themes, true);
  });
}

const reduced = matchMedia('(prefers-reduced-motion: reduce)');

function revealSections() {
  if (reduced.matches) return;
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      target.classList.add('revealed');
    }
  });
  document.querySelectorAll('.featured, .card, [data-reveal]').forEach(el => observer.observe(el));
  reduced.addEventListener('change', () => observer.disconnect(), { once: true });
}

revealSections();
