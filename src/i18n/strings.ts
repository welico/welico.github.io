import type { LocaleCode } from './locales';

type Dict = Record<string, string>;

// English is the only complete dictionary right now (Owner decision 19: Claude translates
// directly, but that happens incrementally once page content stops changing — see
// Wireframes - Welico.md Open Items 6/7). Routing for all 9 locales is live today; other
// locales fall back to English via t() below until their entries are added here.
const en: Dict = {
  'nav.menu': 'Menu',
  'nav.products': 'Products',
  'nav.business': 'Business',
  'nav.developers': 'Developers',
  'nav.docs': 'Docs',
  'nav.company': 'Company',

  'home.eyebrow': 'Welico',
  'home.title': 'We build products people actually keep using.',
  'home.lead':
    "Focused tools, from note-taking to developer utilities. See what we're working on.",
  'home.cta.products': 'See our products',
  'home.cta.business': 'Partner with us',
  'home.featured.eyebrow': 'Featured',
  'home.featured.title': "What we're building",

  'products.eyebrow': 'Products',
  'products.title': "What we're building",
  'products.lead': "Products we've released and products we're still building.",
  'products.view': 'Visit product',
  'products.viewRepo': 'View repository',
  'products.seeAll': 'See all products',
  'status.launched': 'Released',
  'status.mvpReady': 'Early version',
  'status.building': 'In development',

  'business.eyebrow': 'Business',
  'business.title': "What we're building, and who we build it with",
  'business.p1':
    'Welico is a small product studio. We partner with teams who want focused, well-made tools rather than sprawling platforms.',
  'business.p2': 'Interested in partnering, integrating, or investing? Send us an email.',
  'business.cta': 'Get in touch — mail+hello@welico.com',

  'company.about.title': 'About Welico',
  'company.about.body':
    "Welico is a small product studio. We build focused products and ship things we'd want to use ourselves.",
  'company.team.title': 'Team',
  'team.founder': 'Founder',
  'company.contact.title': 'Contact',
  'company.contact.body': 'General questions go to the address below. For partnerships, see',

  'developers.eyebrow': 'Developers',
  'developers.title': 'API reference — coming soon',
  'developers.body':
    "We'll publish API docs here once our products are ready for external integration.",

  'blog.eyebrow': 'Blog',
  'blog.title': 'News and engineering notes',
  'blog.empty.title': 'Our first post is coming soon.',
  'blog.empty.body': 'Check back shortly, or follow product updates on the Products page.',

  'notfound.title': '404 — Page not found',
  'notfound.body': "The page you're looking for doesn't exist, or isn't available in this language yet.",
  'notfound.cta': 'Back to Home',

  'footer.products': 'Products',
  'footer.allProducts': 'All products',
  'footer.company': 'Company',
  'footer.resources': 'Resources',
  'footer.business': 'Business',
  'footer.partnerships': 'Partnerships',
  'footer.privacy': 'Privacy Policy',
  'footer.terms': 'Terms of Service',
  'footer.copyright': '© 2026 Welico LLC',

  'cookie.label': 'Cookie consent',
  'cookie.message': 'We use cookies from Google Analytics and Microsoft Clarity to understand how this site is used. Clarity records interactions such as clicks and scrolling.',
  'cookie.accept': 'Accept', 'cookie.reject': 'Reject',
  'cookie.settings': 'Cookie settings',

  'meta.team.description': 'The founder of Welico.',
  'meta.contact.description': 'Contact Welico with general questions or partnership requests.',
  'meta.blog.description': 'Welico news and engineering notes.',

  'a11y.skip': 'Skip to content',
  'a11y.primaryNav': 'Primary',

  'nav.language': 'Language',
  'nav.theme': 'Theme',
  'theme.system': 'System',
  'theme.light': 'Light',
  'theme.dark': 'Dark',
};

const dictionaries: Record<LocaleCode, Dict> = {
  en,
  ko: {
    'cookie.label': '쿠키 사용 동의',
    'cookie.message': '이 사이트의 이용 방식을 파악하기 위해 Google Analytics와 Microsoft Clarity의 쿠키를 사용합니다. Clarity는 클릭, 스크롤 등의 상호작용을 기록합니다.',
    'cookie.accept': '수락', 'cookie.reject': '거부',
    'cookie.settings': '쿠키 설정',
    'footer.privacy': '개인정보 처리방침',
    'footer.terms': '이용약관',
    'nav.menu': '메뉴', 'nav.language': '언어', 'nav.theme': '테마',
    'theme.system': '시스템', 'theme.light': '라이트', 'theme.dark': '다크',
  },
  es: {
    'cookie.label': 'Consentimiento de cookies',
    'cookie.message': 'Usamos cookies de Google Analytics y Microsoft Clarity para entender cómo se utiliza este sitio. Clarity registra interacciones como los clics y el desplazamiento por la página.',
    'cookie.accept': 'Aceptar', 'cookie.reject': 'Rechazar',
    'cookie.settings': 'Configuración de cookies',
    'footer.privacy': 'Política de privacidad',
    'footer.terms': 'Términos del servicio',
    'nav.menu': 'Menú', 'nav.language': 'Idioma', 'nav.theme': 'Tema',
    'theme.system': 'Sistema', 'theme.light': 'Claro', 'theme.dark': 'Oscuro',
  },
  zh: {
    'cookie.label': 'Cookie 使用同意',
    'cookie.message': '我们使用 Google Analytics 和 Microsoft Clarity 的 Cookie 来了解本网站的使用情况。Clarity 会记录点击和滚动等交互操作。',
    'cookie.accept': '接受', 'cookie.reject': '拒绝',
    'cookie.settings': 'Cookie 设置',
    'footer.privacy': '隐私政策',
    'footer.terms': '服务条款',
    'nav.menu': '菜单', 'nav.language': '语言', 'nav.theme': '主题',
    'theme.system': '系统', 'theme.light': '浅色', 'theme.dark': '深色',
  },
  ja: {
    'cookie.label': 'Cookie の使用への同意',
    'cookie.message': '当サイトの利用状況を把握するため、Google Analytics と Microsoft Clarity の Cookie を使用します。Clarity はクリックやスクロールなどの操作を記録します。',
    'cookie.accept': '同意する', 'cookie.reject': '拒否する',
    'cookie.settings': 'Cookie 設定',
    'footer.privacy': 'プライバシーポリシー',
    'footer.terms': '利用規約',
    'nav.menu': 'メニュー', 'nav.language': '言語', 'nav.theme': 'テーマ',
    'theme.system': 'システム', 'theme.light': 'ライト', 'theme.dark': 'ダーク',
  },
  de: {
    'cookie.label': 'Einwilligung in die Verwendung von Cookies',
    'cookie.message': 'Wir verwenden Cookies von Google Analytics und Microsoft Clarity, um zu verstehen, wie diese Website genutzt wird. Clarity zeichnet Interaktionen wie Klicks und Scrollen auf.',
    'cookie.accept': 'Akzeptieren', 'cookie.reject': 'Ablehnen',
    'cookie.settings': 'Cookie-Einstellungen',
    'footer.privacy': 'Datenschutzerklärung',
    'footer.terms': 'Nutzungsbedingungen',
    'nav.menu': 'Menü', 'nav.language': 'Sprache', 'nav.theme': 'Design',
    'theme.system': 'System', 'theme.light': 'Hell', 'theme.dark': 'Dunkel',
  },
  fr: {
    'cookie.label': 'Consentement aux cookies',
    'cookie.message': 'Nous utilisons des cookies de Google Analytics et de Microsoft Clarity pour comprendre comment ce site est utilisé. Clarity enregistre les interactions comme les clics et le défilement.',
    'cookie.accept': 'Accepter', 'cookie.reject': 'Refuser',
    'cookie.settings': 'Paramètres des cookies',
    'footer.privacy': 'Politique de confidentialité',
    'footer.terms': 'Conditions d’utilisation',
    'nav.menu': 'Menu', 'nav.language': 'Langue', 'nav.theme': 'Thème',
    'theme.system': 'Système', 'theme.light': 'Clair', 'theme.dark': 'Sombre',
  },
  ar: {
    'cookie.label': 'الموافقة على ملفات تعريف الارتباط',
    'cookie.message': 'نستخدم ملفات تعريف الارتباط من Google Analytics وMicrosoft Clarity لفهم كيفية استخدام هذا الموقع. يسجّل Clarity التفاعلات مثل النقر والتمرير.',
    'cookie.accept': 'قبول', 'cookie.reject': 'رفض',
    'cookie.settings': 'إعدادات ملفات تعريف الارتباط',
    'footer.privacy': 'سياسة الخصوصية',
    'footer.terms': 'شروط الخدمة',
    'nav.menu': 'القائمة', 'nav.language': 'اللغة', 'nav.theme': 'المظهر',
    'theme.system': 'النظام', 'theme.light': 'فاتح', 'theme.dark': 'داكن',
  },
  hi: {
    'cookie.label': 'कुकी के लिए सहमति',
    'cookie.message': 'हम यह समझने के लिए Google Analytics और Microsoft Clarity की कुकी का इस्तेमाल करते हैं कि इस साइट का उपयोग कैसे किया जाता है। Clarity क्लिक और स्क्रॉल जैसी गतिविधियाँ रिकॉर्ड करता है।',
    'cookie.accept': 'स्वीकार करें', 'cookie.reject': 'अस्वीकार करें',
    'cookie.settings': 'कुकी सेटिंग',
    'footer.privacy': 'गोपनीयता नीति',
    'footer.terms': 'सेवा की शर्तें',
    'nav.menu': 'मेन्यू', 'nav.language': 'भाषा', 'nav.theme': 'थीम',
    'theme.system': 'सिस्टम', 'theme.light': 'हल्का', 'theme.dark': 'गहरा',
  },
};

export function t(lang: LocaleCode, key: string): string {
  return dictionaries[lang]?.[key] ?? en[key] ?? key;
}
