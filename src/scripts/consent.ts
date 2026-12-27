const key = 'welico-consent';
const banner = document.getElementById('cookie-banner')!;
const settings = document.getElementById('cookie-settings')!;
const analytics = window as Window & { clarity?: (command: string, value: boolean) => void };
let loaded = false;
let returnFocus = false;

function loadAnalytics() {
  if (loaded) return;
  loaded = true;

  const dataLayer: IArguments[] = [];
  function gtag(..._args: unknown[]) {
    dataLayer.push(arguments);
  }
  const queue: unknown[][] = [];
  const clarity = Object.assign((...args: unknown[]) => queue.push(args), { q: queue });
  Object.assign(window, { dataLayer, gtag, clarity });

  gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  gtag('js', new Date());
  gtag('config', 'G-JXRCRKZDR3');
  clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });

  for (const src of [
    'https://www.googletagmanager.com/gtag/js?id=G-JXRCRKZDR3',
    'https://www.clarity.ms/tag/xs47ruee95',
  ]) {
    const script = document.createElement('script');
    script.async = true;
    script.src = src;
    document.head.append(script);
  }
}

function clearCookies() {
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.trim().split('=')[0];
    if (!/^(_ga(_.*)?|_gid|_clck|_clsk)$/.test(name)) continue;
    const expired = name + '=; Max-Age=0; Path=/';
    document.cookie = expired;
    document.cookie = expired + '; Domain=' + location.hostname;
    document.cookie = expired + '; Domain=.welico.com';
  }
}

function apply(choice: string | null, saved: boolean) {
  banner.hidden = choice === 'granted' || choice === 'denied';
  if (banner.hidden && returnFocus) settings.focus();
  returnFocus = false;

  if (saved && choice === 'granted') {
    loadAnalytics();
  } else if (loaded || choice === 'denied') {
    try {
      if (loaded) analytics.clarity?.('consent', false);
    } catch { /* A blocked provider must not prevent withdrawal. */ }
    try { clearCookies(); } catch { /* The browser may block cookie access. */ }
    if (loaded) location.reload();
  }
}

function sync() {
  let choice = null;
  try {
    choice = localStorage.getItem(key);
    if (choice === 'granted') localStorage.setItem(key, choice);
  } catch {
    choice = null;
  }
  apply(choice, true);
}

new ResizeObserver(() => {
  document.documentElement.style.scrollPaddingBlockEnd = banner.offsetHeight + 'px';
}).observe(banner);

settings.hidden = false;
settings.addEventListener('click', () => {
  returnFocus = true;
  banner.hidden = false;
  banner.focus();
});

for (const button of banner.querySelectorAll('button')) {
  button.addEventListener('click', () => {
    const choice = button.value;
    try {
      localStorage.setItem(key, choice);
    } catch {
      // A page-only choice must never enable analytics or retain a stale grant.
      try { localStorage.removeItem(key); } catch { /* Storage is blocked. */ }
      apply(choice, false);
      return;
    }
    apply(choice, true);
  });
}

window.addEventListener('storage', event => {
  if (event.key === key || event.key === null) sync();
});
window.addEventListener('pageshow', event => {
  if (event.persisted) sync();
});
sync();
