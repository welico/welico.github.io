import type { LocaleCode } from './locales';

type Dict = Record<string, string>;

// English is the source. The other 8 locales must define every key except ENGLISH_ONLY_KEYS
// (Blog and 404 exist in English only); strings.test.ts enforces it, because t() would otherwise
// fall back to English silently. Rules: Translation Quality Guide - Welico.
export const ENGLISH_ONLY_KEYS = [
  'blog.title', 'blog.empty.title', 'blog.empty.body',
  'notfound.title', 'notfound.body', 'notfound.cta',
  'meta.blog.description',
];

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

export const dictionaries: Record<LocaleCode, Dict> = {
  en,
  ko: {
    'nav.products': '제품',
    'nav.business': '비즈니스',
    'nav.developers': '개발자',
    'nav.docs': 'Docs',
    'nav.company': '회사',

    'home.eyebrow': 'Welico',
    'home.title': '계속 쓰게 되는 제품을 만듭니다.',
    'home.lead': '노트 작성부터 개발 도구까지, 쓰임새가 분명한 도구를 만듭니다. 지금 만들고 있는 것을 확인해 보세요.',
    'home.cta.products': '제품 보기',
    'home.cta.business': '제휴 문의',
    'home.featured.eyebrow': '주요 제품',
    'home.featured.title': '지금 만들고 있는 제품',

    'products.eyebrow': '제품',
    'products.title': '지금 만들고 있는 제품',
    'products.lead': '출시한 제품과 만들고 있는 제품을 소개합니다.',
    'products.view': '제품 방문',
    'products.viewRepo': '저장소 보기',
    'products.seeAll': '모든 제품 보기',

    'status.launched': '출시',
    'status.mvpReady': '초기 버전',
    'status.building': '개발 중',

    'business.eyebrow': '비즈니스',
    'business.title': '무엇을 만들고, 누구와 함께 만드는지',
    'business.p1': 'Welico는 작은 제품 스튜디오입니다. 방대한 플랫폼보다 목적이 분명하고 잘 만든 도구를 원하는 팀과 협력합니다.',
    'business.p2': '제휴, 연동, 투자에 관심이 있으시면 메일을 보내 주세요.',
    'business.cta': '문의하기 — mail+hello@welico.com',

    'company.about.title': 'Welico 소개',
    'company.about.body': 'Welico는 작은 제품 스튜디오입니다. 목적이 분명하고 직접 쓰고 싶은 제품을 만들어 내놓습니다.',
    'company.team.title': '팀',

    'team.founder': '창업자',

    'company.contact.title': '문의',
    'company.contact.body': '일반 문의는 아래 주소로 보내 주세요. 제휴 문의:',

    'developers.eyebrow': '개발자',
    'developers.title': 'API 레퍼런스 — 준비 중',
    'developers.body': '제품이 외부 연동을 지원할 준비가 되면 이곳에 API 문서를 공개하겠습니다.',

    'blog.eyebrow': '블로그',

    'footer.products': '제품',
    'footer.allProducts': '전체 제품',
    'footer.company': '회사',
    'footer.resources': '리소스',
    'footer.business': '비즈니스',
    'footer.partnerships': '파트너십',
    'footer.copyright': '© 2026 Welico LLC',

    'meta.team.description': 'Welico 창업자를 소개합니다.',
    'meta.contact.description': '일반 문의와 제휴 요청은 Welico에 연락해 주세요.',

    'a11y.skip': '본문으로 건너뛰기',
    'a11y.primaryNav': '주요',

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
    'nav.products': 'Productos',
    'nav.business': 'Negocios',
    'nav.developers': 'Desarrolladores',
    'nav.docs': 'Docs',
    'nav.company': 'Empresa',

    'home.eyebrow': 'Welico',
    'home.title': 'Creamos productos que la gente sigue usando de verdad.',
    'home.lead':
      'Herramientas con un propósito claro, desde la toma de notas hasta utilidades para desarrolladores. Mira en qué estamos trabajando.',
    'home.cta.products': 'Ver productos',
    'home.cta.business': 'Colabora con nosotros',
    'home.featured.eyebrow': 'Destacados',
    'home.featured.title': 'Lo que estamos creando',

    'products.eyebrow': 'Productos',
    'products.title': 'Lo que estamos creando',
    'products.lead': 'Productos que ya hemos publicado y productos que seguimos desarrollando.',
    'products.view': 'Ir al producto',
    'products.viewRepo': 'Ver repositorio',
    'products.seeAll': 'Ver todos los productos',

    'status.launched': 'Publicado',
    'status.mvpReady': 'Versión inicial',
    'status.building': 'En desarrollo',

    'business.eyebrow': 'Negocios',
    'business.title': 'Qué creamos y con quién lo creamos',
    'business.p1':
      'Welico es un pequeño estudio de producto. Colaboramos con equipos que prefieren herramientas enfocadas y bien hechas a plataformas enormes.',
    'business.p2': '¿Te interesa colaborar, integrar o invertir? Envíanos un correo.',
    'business.cta': 'Escríbenos — mail+hello@welico.com',

    'company.about.title': 'Acerca de Welico',
    'company.about.body':
      'Welico es un pequeño estudio de producto. Creamos productos enfocados y publicamos cosas que nosotros mismos querríamos usar.',
    'company.team.title': 'Equipo',

    'team.founder': 'Fundador',

    'company.contact.title': 'Contacto',
    'company.contact.body':
      'Para consultas generales, usa la dirección de abajo. Para colaboraciones, consulta la sección',

    'developers.eyebrow': 'Desarrolladores',
    'developers.title': 'Referencia de la API — próximamente',
    'developers.body':
      'Publicaremos aquí la documentación de la API cuando nuestros productos estén listos para integraciones externas.',

    'blog.eyebrow': 'Blog',

    'footer.products': 'Productos',
    'footer.allProducts': 'Todos los productos',
    'footer.company': 'Empresa',
    'footer.resources': 'Recursos',
    'footer.business': 'Negocios',
    'footer.partnerships': 'Colaboraciones',
    'footer.copyright': '© 2026 Welico LLC',

    'meta.team.description': 'El fundador de Welico.',
    'meta.contact.description': 'Contacta con Welico para consultas generales o propuestas de colaboración.',

    'a11y.skip': 'Saltar al contenido',
    'a11y.primaryNav': 'Principal',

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
    'nav.products': '产品',
    'nav.business': '商务',
    'nav.developers': '开发者',
    'nav.docs': 'Docs',
    'nav.company': '公司',

    'home.eyebrow': 'Welico',
    // \u2060 (word joiner) keeps each word on one line; Home.astro removes it from <title>.
    'home.title': '我\u2060们打\u2060造人\u2060们真\u2060正会持\u2060续使\u2060用的\u2060产\u2060品。',
    'home.lead': '从笔记记录到开发者实用工具，我们专注打造用途明确的工具。看看我们正在做什么。',
    'home.cta.products': '查看产品',
    'home.cta.business': '合作洽谈',
    'home.featured.eyebrow': '精选',
    'home.featured.title': '我们正在打造的产品',

    'products.eyebrow': '产品',
    'products.title': '我们正在打造的产品',
    'products.lead': '我们已发布的产品和仍在开发中的产品。',
    'products.view': '访问产品',
    'products.viewRepo': '查看代码仓库',
    'products.seeAll': '查看全部产品',

    'status.launched': '已发布',
    'status.mvpReady': '早期版本',
    'status.building': '开发中',

    'business.eyebrow': '商务',
    'business.title': '我们在做什么，与谁一起做',
    'business.p1': 'Welico 是一家小型产品工作室。我们与希望获得用途明确、制作精良的工具而非庞杂平台的团队合作。',
    'business.p2': '有兴趣合作、集成或投资？欢迎给我们发邮件。',
    'business.cta': '联系我们 — mail+hello@welico.com',

    'company.about.title': '关于 Welico',
    'company.about.body': 'Welico 是一家小型产品工作室。我们打造用途明确的产品，并推出自己也想使用的产品。',
    'company.team.title': '团队',

    'team.founder': '创始人',

    'company.contact.title': '联系方式',
    'company.contact.body': '一般咨询请发送至下方邮箱。合作事宜请见：',

    'developers.eyebrow': '开发者',
    'developers.title': 'API 参考文档 — 即将推出',
    'developers.body': '当我们的产品可以支持外部集成时，我们会在这里发布 API 文档。',

    'blog.eyebrow': '博客',

    'footer.products': '产品',
    'footer.allProducts': '全部产品',
    'footer.company': '公司',
    'footer.resources': '资源',
    'footer.business': '商务',
    'footer.partnerships': '合作',
    'footer.copyright': '© 2026 Welico LLC',

    'meta.team.description': 'Welico 的创始人。',
    'meta.contact.description': '如有一般咨询或合作请求，请联系 Welico。',

    'a11y.skip': '跳至正文',
    'a11y.primaryNav': '主要',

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
    'nav.products': '製品',
    'nav.business': 'ビジネス',
    'nav.developers': '開発者',
    'nav.docs': 'Docs',
    'nav.company': '会社',

    'home.eyebrow': 'Welico',
    'home.title': '本当に使い続けてもらえる製品を作ります。',
    'home.lead': 'ノート作成から開発者向けユーティリティまで、目的を絞ったツールを作っています。現在の取り組みをご覧ください。',
    'home.cta.products': '製品一覧',
    'home.cta.business': '提携のご相談',
    'home.featured.eyebrow': '注目',
    'home.featured.title': '開発している製品',

    'products.eyebrow': '製品',
    'products.title': '開発している製品',
    'products.lead': 'リリース済みの製品と、開発中の製品をご紹介します。',
    'products.view': '製品サイト',
    'products.viewRepo': 'リポジトリ',
    'products.seeAll': 'すべての製品',

    'status.launched': 'リリース済み',
    'status.mvpReady': '初期バージョン',
    'status.building': '開発中',

    'business.eyebrow': 'ビジネス',
    'business.title': '何を作り、誰と作るのか',
    'business.p1': 'Welico は小さなプロダクトスタジオです。肥大化したプラットフォームではなく、目的を絞ったよくできたツールを求めるチームと協力しています。',
    'business.p2': '提携、連携、投資にご関心のある方は、メールをお送りください。',
    'business.cta': 'お問い合わせ — mail+hello@welico.com',

    'company.about.title': 'Welico について',
    'company.about.body': 'Welico は小さなプロダクトスタジオです。目的を絞った製品を作り、自分たちが使いたいと思えるものを届けます。',
    'company.team.title': 'チーム',

    'team.founder': '創業者',

    'company.contact.title': 'お問い合わせ',
    'company.contact.body': '一般的なお問い合わせは下記のアドレスへお送りください。提携についてはこちら：',

    'developers.eyebrow': '開発者',
    'developers.title': 'API リファレンス — 近日公開',
    'developers.body': '製品が外部連携に対応できるようになりましたら、こちらで API ドキュメントを公開します。',

    'blog.eyebrow': 'ブログ',

    'footer.products': '製品',
    'footer.allProducts': 'すべての製品',
    'footer.company': '会社',
    'footer.resources': 'リソース',
    'footer.business': 'ビジネス',
    'footer.partnerships': 'パートナーシップ',
    'footer.copyright': '© 2026 Welico LLC',

    'meta.team.description': 'Welico の創業者を紹介します。',
    'meta.contact.description': '一般的なお問い合わせや提携のご依頼は、Welico までご連絡ください。',

    'a11y.skip': '本文へスキップ',
    'a11y.primaryNav': 'メイン',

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
    'nav.products': 'Produkte',
    'nav.business': 'Business',
    'nav.developers': 'Entwickler',
    'nav.docs': 'Docs',
    'nav.company': 'Unternehmen',

    'home.eyebrow': 'Welico',
    'home.title': 'Wir bauen Produkte, die Menschen wirklich dauerhaft nutzen.',
    'home.lead':
      'Fokussierte Tools – von Notizen bis zu Entwickler-Utilities. Sehen Sie, woran wir arbeiten.',
    'home.cta.products': 'Unsere Produkte',
    'home.cta.business': 'Partner werden',
    'home.featured.eyebrow': 'Im Fokus',
    'home.featured.title': 'Woran wir bauen',

    'products.eyebrow': 'Produkte',
    'products.title': 'Woran wir bauen',
    'products.lead': 'Bereits veröffentlichte Produkte und Produkte, an denen wir noch arbeiten.',
    'products.view': 'Zum Produkt',
    'products.viewRepo': 'Zum Repository',
    'products.seeAll': 'Alle Produkte ansehen',

    'status.launched': 'Veröffentlicht',
    'status.mvpReady': 'Frühe Version',
    'status.building': 'In Entwicklung',

    'business.eyebrow': 'Business',
    'business.title': 'Was wir bauen – und mit wem',
    'business.p1':
      'Welico ist ein kleines Produktstudio. Wir arbeiten mit Teams zusammen, die fokussierte, gut gemachte Tools statt ausufernder Plattformen wollen.',
    'business.p2':
      'Interesse an einer Partnerschaft, Integration oder Investition? Schreiben Sie uns eine E-Mail.',
    'business.cta': 'Kontakt — mail+hello@welico.com',

    'company.about.title': 'Über Welico',
    'company.about.body':
      'Welico ist ein kleines Produktstudio. Wir entwickeln fokussierte Produkte und veröffentlichen, was wir selbst gern nutzen würden.',
    'company.team.title': 'Team',

    'team.founder': 'Gründer',

    'company.contact.title': 'Kontakt',
    'company.contact.body':
      'Allgemeine Fragen richten Sie bitte an die unten stehende Adresse. Zu Partnerschaften siehe:',

    'developers.eyebrow': 'Entwickler',
    'developers.title': 'API-Referenz – demnächst',
    'developers.body':
      'Sobald unsere Produkte für externe Integrationen bereit sind, veröffentlichen wir hier die API-Dokumentation.',

    'blog.eyebrow': 'Blog',

    'footer.products': 'Produkte',
    'footer.allProducts': 'Alle Produkte',
    'footer.company': 'Unternehmen',
    'footer.resources': 'Ressourcen',
    'footer.business': 'Business',
    'footer.partnerships': 'Partnerschaften',
    'footer.copyright': '© 2026 Welico LLC',

    'meta.team.description': 'Der Gründer von Welico.',
    'meta.contact.description': 'Kontaktieren Sie Welico bei allgemeinen Fragen oder Partnerschaftsanfragen.',

    'a11y.skip': 'Zum Inhalt springen',
    'a11y.primaryNav': 'Hauptmenü',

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
    'nav.products': 'Produits',
    'nav.business': 'Business',
    'nav.developers': 'Développeurs',
    'nav.docs': 'Docs',
    'nav.company': 'Entreprise',

    'home.eyebrow': 'Welico',
    'home.title': 'Nous créons des produits que l’on continue vraiment à utiliser.',
    'home.lead':
      'Des outils ciblés, de la prise de notes aux utilitaires pour développeurs. Découvrez ce sur quoi nous travaillons.',
    'home.cta.products': 'Voir nos produits',
    'home.cta.business': 'Devenir partenaire',
    'home.featured.eyebrow': 'À la une',
    'home.featured.title': 'Ce que nous construisons',

    'products.eyebrow': 'Produits',
    'products.title': 'Ce que nous construisons',
    'products.lead': 'Les produits que nous avons publiés et ceux que nous développons encore.',
    'products.view': 'Voir le produit',
    'products.viewRepo': 'Voir le dépôt',
    'products.seeAll': 'Voir tous les produits',

    'status.launched': 'Disponible',
    'status.mvpReady': 'Version préliminaire',
    'status.building': 'En développement',

    'business.eyebrow': 'Business',
    'business.title': 'Ce que nous construisons, et avec qui',
    'business.p1':
      'Welico est un petit studio de création de produits. Nous collaborons avec des équipes qui préfèrent des outils ciblés et bien conçus à des plateformes tentaculaires.',
    'business.p2':
      'Un partenariat, une intégration ou un investissement vous intéresse\u202F? Envoyez-nous un e-mail.',
    'business.cta': 'Nous contacter — mail+hello@welico.com',

    'company.about.title': 'À propos de Welico',
    'company.about.body':
      'Welico est un petit studio de création de produits. Nous créons des produits ciblés et publions ce que nous aurions envie d’utiliser nous-mêmes.',
    'company.team.title': 'Équipe',

    'team.founder': 'Fondateur',

    'company.contact.title': 'Contact',
    'company.contact.body':
      'Pour les questions générales, utilisez l’adresse ci-dessous. Pour les partenariats, consultez la page',

    'developers.eyebrow': 'Développeurs',
    'developers.title': 'Référence de l’API — bientôt disponible',
    'developers.body':
      'Nous publierons ici la documentation de l’API dès que nos produits seront prêts pour les intégrations externes.',

    'blog.eyebrow': 'Blog',

    'footer.products': 'Produits',
    'footer.allProducts': 'Tous les produits',
    'footer.company': 'Entreprise',
    'footer.resources': 'Ressources',
    'footer.business': 'Business',
    'footer.partnerships': 'Partenariats',
    'footer.copyright': '© 2026 Welico LLC',

    'meta.team.description': 'Le fondateur de Welico.',
    'meta.contact.description': 'Contactez Welico pour toute question générale ou demande de partenariat.',

    'a11y.skip': 'Aller au contenu',
    'a11y.primaryNav': 'Principale',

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
    'nav.products': 'المنتجات',
    'nav.business': 'الأعمال',
    'nav.developers': 'المطورون',
    'nav.docs': 'Docs',
    'nav.company': 'الشركة',

    'home.eyebrow': 'Welico',
    'home.title': 'نبني منتجات يستمر الناس في استخدامها فعليًا.',
    'home.lead': 'أدوات محددة الغرض، من تدوين الملاحظات إلى أدوات المطورين. اطّلع على ما نعمل عليه.',
    'home.cta.products': 'شاهد منتجاتنا',
    'home.cta.business': 'كن شريكًا لنا',
    'home.featured.eyebrow': 'مُميّز',
    'home.featured.title': 'ما الذي نبنيه',

    'products.eyebrow': 'المنتجات',
    'products.title': 'ما الذي نبنيه',
    'products.lead': 'منتجات أطلقناها ومنتجات ما زلنا نبنيها.',
    'products.view': 'زيارة المنتج',
    'products.viewRepo': 'عرض المستودع',
    'products.seeAll': 'عرض جميع المنتجات',

    'status.launched': 'تم الإطلاق',
    'status.mvpReady': 'إصدار أولي',
    'status.building': 'قيد التطوير',

    'business.eyebrow': 'الأعمال',
    'business.title': 'ما الذي نبنيه، ومع من نبنيه',
    'business.p1':
      'Welico استوديو منتجات صغير. نتعاون مع الفرق التي تريد أدوات محددة الغرض ومتقنة الصنع بدلًا من المنصات المتشعبة.',
    'business.p2': 'هل تهتم بالشراكة أو التكامل أو الاستثمار؟ أرسل إلينا بريدًا إلكترونيًا.',
    'business.cta': 'تواصل معنا — mail+hello@welico.com',

    'company.about.title': 'حول Welico',
    'company.about.body':
      'Welico استوديو منتجات صغير. نبني منتجات محددة الغرض ونطلق ما نودّ أن نستخدمه بأنفسنا.',
    'company.team.title': 'الفريق',

    'team.founder': 'المؤسس',

    'company.contact.title': 'اتصل بنا',
    'company.contact.body': 'تُرسل الأسئلة العامة إلى العنوان أدناه. للشراكات، راجع:',

    'developers.eyebrow': 'المطورون',
    'developers.title': 'مرجع API — قريبًا',
    'developers.body': 'سننشر وثائق API هنا عندما تصبح منتجاتنا جاهزة للتكامل الخارجي.',

    'blog.eyebrow': 'المدونة',

    'footer.products': 'المنتجات',
    'footer.allProducts': 'جميع المنتجات',
    'footer.company': 'الشركة',
    'footer.resources': 'الموارد',
    'footer.business': 'الأعمال',
    'footer.partnerships': 'الشراكات',
    'footer.copyright': '© 2026 Welico LLC',

    'meta.team.description': 'مؤسس Welico.',
    'meta.contact.description': 'تواصل مع Welico بشأن الأسئلة العامة أو طلبات الشراكة.',

    'a11y.skip': 'تخطَّ إلى المحتوى',
    'a11y.primaryNav': 'الرئيسية',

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
    'nav.products': 'उत्पाद',
    'nav.business': 'बिज़नेस',
    'nav.developers': 'डेवलपर',
    'nav.docs': 'Docs',
    'nav.company': 'कंपनी',

    'home.eyebrow': 'Welico',
    'home.title': 'हम ऐसे उत्पाद बनाते हैं जिन्हें लोग सचमुच इस्तेमाल करते रहते हैं।',
    'home.lead':
      'नोट लेने से लेकर डेवलपर यूटिलिटी तक, स्पष्ट उद्देश्य वाले टूल। देखें कि हम किस पर काम कर रहे हैं।',
    'home.cta.products': 'हमारे उत्पाद देखें',
    'home.cta.business': 'हमारे साथ साझेदारी करें',
    'home.featured.eyebrow': 'विशेष',
    'home.featured.title': 'हम क्या बना रहे हैं',

    'products.eyebrow': 'उत्पाद',
    'products.title': 'हम क्या बना रहे हैं',
    'products.lead': 'वे उत्पाद जो हम रिलीज़ कर चुके हैं और वे जो अभी बन रहे हैं।',
    'products.view': 'उत्पाद की वेबसाइट पर जाएँ',
    'products.viewRepo': 'रिपॉज़िटरी देखें',
    'products.seeAll': 'सभी उत्पाद देखें',

    'status.launched': 'रिलीज़ हो चुका',
    'status.mvpReady': 'शुरुआती संस्करण',
    'status.building': 'विकासाधीन',

    'business.eyebrow': 'बिज़नेस',
    'business.title': 'हम क्या बना रहे हैं और किसके साथ',
    'business.p1':
      'Welico एक छोटा प्रोडक्ट स्टूडियो है। हम उन टीमों के साथ साझेदारी करते हैं जो भारी-भरकम प्लेटफ़ॉर्म के बजाय स्पष्ट उद्देश्य वाले और अच्छी तरह बने टूल चाहती हैं।',
    'business.p2': 'साझेदारी, इंटीग्रेशन या निवेश में रुचि है? हमें ईमेल भेजें।',
    'business.cta': 'संपर्क करें — mail+hello@welico.com',

    'company.about.title': 'Welico के बारे में',
    'company.about.body':
      'Welico एक छोटा प्रोडक्ट स्टूडियो है। हम स्पष्ट उद्देश्य वाले उत्पाद बनाते हैं और वही चीज़ें जारी करते हैं जिन्हें हम खुद इस्तेमाल करना चाहेंगे।',
    'company.team.title': 'टीम',

    'team.founder': 'संस्थापक',

    'company.contact.title': 'संपर्क',
    'company.contact.body': 'सामान्य प्रश्न नीचे दिए पते पर भेजें। साझेदारी के लिए देखें:',

    'developers.eyebrow': 'डेवलपर',
    'developers.title': 'API रेफ़रेंस — जल्द आ रहा है',
    'developers.body':
      'जब हमारे उत्पाद बाहरी इंटीग्रेशन के लिए तैयार होंगे, तब हम API दस्तावेज़ यहाँ प्रकाशित करेंगे।',

    'blog.eyebrow': 'ब्लॉग',

    'footer.products': 'उत्पाद',
    'footer.allProducts': 'सभी उत्पाद',
    'footer.company': 'कंपनी',
    'footer.resources': 'संसाधन',
    'footer.business': 'बिज़नेस',
    'footer.partnerships': 'साझेदारी',
    'footer.copyright': '© 2026 Welico LLC',

    'meta.team.description': 'Welico के संस्थापक।',
    'meta.contact.description': 'सामान्य प्रश्नों या साझेदारी के अनुरोधों के लिए Welico से संपर्क करें।',

    'a11y.skip': 'सीधे सामग्री पर जाएँ',
    'a11y.primaryNav': 'मुख्य',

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
