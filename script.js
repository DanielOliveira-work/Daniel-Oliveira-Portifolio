// Tradução simples PT/EN baseada em data-i18n

const translations = {
  pt: {
    "about.summit.eyebrow": "Rio de Janeiro · 2026",
    "about.summit.title": "Minha experiência no Web Summit",
    "about.summit.story": "Em 2026, participei do Web Summit, no Rio de Janeiro. Foi uma oportunidade de aprender muito sobre tecnologia e também apresentar o Notion.",
    "about.summit.notion.caption": "Apresentando o Notion",
    "about.summit.notion.alt": "Daniel ao lado de uma tela com o Notion no Web Summit.",
    "about.summit.painel.caption": "Web Summit Rio 2026",
    "about.summit.painel.alt": "Painel iluminado com a marca Web Summit.",
    "about.summit.daniel.caption": "Aprendizado e conexões",
    "about.summit.daniel.alt": "Selfie de Daniel com um painel do Web Summit ao fundo.",

    "tagline": "Arquitetando o <span class=\"tagline-accent\">amanhã</span>",
    "a11y.language": "Selecionar idioma",
    "a11y.theme": "Alternar tema",
    "a11y.nav": "Menu principal",
    "a11y.about": "Ver sobre mim",
    "nav.home": "← Início",
    "nav.projects": "← Projetos",
    "gallery.title": "PROJETOS EM DESTAQUE",
    "gallery.webdev": "DESIGN UI/UX / DESENVOLVIMENTO WEB",
    "gallery.design": "DESIGN WEB",
    "gallery.commerce": "E-COMMERCE / DESIGN",
    "nexo.pill": "App · Controle Financeiro e Anotações",
    "nexo.stack": "Desenvolvimento Web",
    "nexo.type": "App de Controle Financeiro e Anotações",
    "nexo.description": "O Nexo é um projeto de controle financeiro e anotações feito para simplificar a gestão do dia a dia, focando em usabilidade e organização prática das suas informações essenciais.",
    "contact.whatsapp": "WhatsApp",
    "schedule.form.submitWhatsapp": "Falar no WhatsApp",
    "schedule.form.retry": "Abrir conversa no WhatsApp",
    "schedule.form.status.success": "Conversa aberta! Envie a mensagem no WhatsApp para concluir o contato.",
    "schedule.form.status.error": "Não foi possível abrir a conversa. Use o link abaixo para continuar no WhatsApp.",
    "whatsapp.message": "Olá, me chamo {name}. Gostaria de falar sobre um projeto.",
    "whatsapp.direct": "Olá! Gostaria de falar sobre um projeto.",
    "slider.goto": "Ir para o slide",

    'hero.badge': 'PORTFOLIO 2026',
    'hero.step': '01<span class="divider"></span>03',
    'lang.pt': 'PT',
    'lang.en': 'EN',
    'hero.nav.about': 'Sobre',
    'hero.nav.gallery': 'Projetos',
    'hero.nav.contacts': 'Contato',
    'hero.eyebrow': 'Experiência Full-stack — feita sob medida',
    'hero.name': 'Daniel Oliveira,',
    'hero.role': 'desenvolvedor full-stack',
    'hero.description': 'Desenvolvedor full-stack com experiência em gestão de projetos. Desenvolvo soluções completas com rapidez, do back-end ao front-end, entregando resultados alinhados ao seu negócio.',
    'hero.cta.primary': 'Agendar chamada de projeto',
    'hero.cta.secondary': 'Ver mais',
    'hero.tech_stack': 'Tecnologias de Especialidade',

    'about.title': 'Sobre mim',
    'about.item1': 'Transformo processos manuais em sistemas que funcionam sozinhos. Atuo na interseção entre tecnologia e negócio: entendo a dor do cliente em linguagem de negócio, desenho a solução técnica e coloco a mão no código para fazer acontecer — do diagnóstico à produção.',
    'about.item2': '<strong>Desenvolvimento &amp; IA:</strong> desenvolvo agentes de IA conversacional integrados ao WhatsApp (voz e texto) para triagem e qualificação de leads, com memória de contexto, leitura de documentos, assinatura digital e handoff humano — em produção, operando 24/7. Construí automação que eliminou ~5 dias de trabalho manual por semestre em processo acadêmico (engenharia reversa de schema Oracle + C#/.NET) e implemento integrações entre plataformas de gestão, ERPs e CRMs (monday.com, Make, APIs REST).',
    'about.item3': '<strong>Gestão de Projetos (Ponto Focal / Scrum Master):</strong> lidero múltiplos projetos simultâneos como ponte entre cliente, time técnico e executivos — do kickoff à entrega. Coordenei migração de banco de dados envolvendo 7 serviços e +300 tarefas, com documentação estruturada e rastreabilidade completa de decisões.',
    'about.item4': '<strong>Customer Success:</strong> gerencio o relacionamento e a adoção de plataformas em uma carteira de +23 clientes (20 deles no Top 400 da Alest), realizando treinamentos de monday.com (Work Management e CRM), workshops, demos técnicas e consultoria recorrente (diagnóstico de uso, automações, dashboards e governança).',
    'about.item5': '<strong>Como trabalho:</strong> documentação primeiro; aprendizado acelerado por IA (assumi um sistema legado Oracle/C# sem experiência prévia na stack e entreguei); comunicação como ferramenta técnica — traduzo arquitetura para diretoria e requisito de negócio para dev.',
    'about.item6': 'Estudante de Análise e Desenvolvimento de Sistemas, evoluindo diariamente em Python, arquitetura de agentes de IA e cloud (AWS Developer Associate em andamento).',

    'projects.title': 'Projetos',
    'projects.card1.pill': 'Blog · Fotografia',
    'projects.card1.title': 'Blog de Fotografia',
    'projects.card1.desc': 'Blog de fotografia com galeria de imagens para destacar trabalhos visuais.',
    'projects.card1.details': 'Implementado com HTML, CSS e JavaScript, focado em vitrine de fotos.',

    'projects.card2.pill': 'Dashboard · Data',
    'projects.card2.title': 'Dashboard Interativo',
    'projects.card2.desc': 'Visualização de dados fictícios com gráficos responsivos.',
    'projects.card2.details': 'Stack prevista: React, Tailwind. Próximo passo: definir componentes.',

    'projects.card3.pill': 'Design · System',
    'projects.card3.title': 'Biblioteca de Componentes UI',
    'projects.card3.desc': 'Biblioteca de componentes reutilizáveis com design neon.',
    'projects.card3.details': 'Stack prevista: Web Components. Próximo passo: catalogar padrões.',

    'projects.cta': 'Ver estudo',
    'proj.stack': 'Stack',
    'proj.type': 'Tipo',
    'proj.year': 'Ano',
    'proj.link': 'Link',
    'proj.about': 'Sobre o projeto',
    'proj.live': 'Ver projeto ao vivo →',
    'projects.card4.pill': 'E-commerce · Moda',
    'projects.card4.title': 'Brechó Jujuzinha',
    'projects.card4.desc': 'Loja online de brechó com catálogo de produtos e experiência de compra moderna.',
    'projects.card4.details': 'Desenvolvido com Next.js e Tailwind CSS, com foco em UX e performance.',
    'projects.card4.cta': 'Ver projeto',
    'projects.prev': 'Projeto anterior',
    'projects.next': 'Próximo projeto',

    'contact.title': 'Contato',
    'contact.github': 'GitHub',
    'contact.linkedin': 'LinkedIn',

    'footer.copy': '2026 Daniel Oliveira',

    'schedule.breadcrumb': '← Voltar para o portfólio',
    'schedule.title': 'Agende uma reunião',
    'schedule.subtitle': 'Reserve um horário para conversarmos sobre seu próximo projeto.',
    'schedule.text.title': 'Marque uma consulta gratuita',
    'schedule.text.body': 'Marque uma consulta gratuita para combinarmos um projeto demo. Tudo começa com uma ideia. Talvez você queira abrir um negócio. Talvez você queira transformar um passatempo em algo mais sério. Ou talvez você tenha um projeto criativo para divulgar ao mundo. Seja o que for, o modo de contar sua história on-line faz toda a diferença.',
    'schedule.form.title': 'Dados para contato',
    'schedule.form.firstName': 'Nome*',
    'schedule.form.status.validation': 'Preencha o nome para continuar.'
  },
  en: {
    "about.summit.eyebrow": "Rio de Janeiro · 2026",
    "about.summit.title": "My Web Summit experience",
    "about.summit.story": "In 2026, I attended Web Summit in Rio de Janeiro. It was an opportunity to learn a lot about technology and also present Notion.",
    "about.summit.notion.caption": "Presenting Notion",
    "about.summit.notion.alt": "Daniel beside a screen showing Notion at Web Summit.",
    "about.summit.painel.caption": "Web Summit Rio 2026",
    "about.summit.painel.alt": "Illuminated display with the Web Summit logo.",
    "about.summit.daniel.caption": "Learning and connections",
    "about.summit.daniel.alt": "Selfie of Daniel with a Web Summit display in the background.",

    "tagline": "Architecting <span class=\"tagline-accent\">tomorrow</span>",
    "a11y.language": "Select language",
    "a11y.theme": "Toggle theme",
    "a11y.nav": "Main navigation",
    "a11y.about": "Read about me",
    "nav.home": "← Home",
    "nav.projects": "← Projects",
    "gallery.title": "FEATURED WORK",
    "gallery.webdev": "UI/UX DESIGN / WEB DEVELOPMENT",
    "gallery.design": "WEB DESIGN",
    "gallery.commerce": "E-COMMERCE / DESIGN",
    "nexo.pill": "App · Finance Management and Notes",
    "nexo.stack": "Web Development",
    "nexo.type": "Finance Management and Notes App",
    "nexo.description": "Nexo is a finance management and notes project designed to simplify everyday tasks, focusing on usability and practical organization of essential information.",
    "contact.whatsapp": "WhatsApp",
    "schedule.form.submitWhatsapp": "Chat on WhatsApp",
    "schedule.form.retry": "Open WhatsApp conversation",
    "schedule.form.status.success": "Conversation opened! Send the message in WhatsApp to complete your contact.",
    "schedule.form.status.error": "The conversation could not be opened. Use the link below to continue in WhatsApp.",
    "whatsapp.message": "Hello, my name is {name}. I would like to discuss a project.",
    "whatsapp.direct": "Hello! I would like to discuss a project.",
    "slider.goto": "Go to slide",

    'hero.badge': 'PORTFOLIO 2026',
    'hero.step': '01<span class="divider"></span>03',
    'lang.pt': 'PT',
    'lang.en': 'EN',
    'hero.nav.about': 'About',
    'hero.nav.gallery': 'Projects',
    'hero.nav.contacts': 'Contact',
    'hero.eyebrow': 'Full-stack Experience — crafted',
    'hero.name': 'Daniel Oliveira,',
    'hero.role': 'full-stack developer',
    'hero.description': 'Full-stack developer with experience in project management. I build complete solutions fast, from back-end to front-end, delivering results aligned with your business.',
    'hero.cta.primary': 'Book a project call',
    'hero.cta.secondary': 'See more',
    'hero.tech_stack': 'Core Stack',

    'about.title': 'About me',
    'about.item1': 'I transform manual processes into automated systems. I act at the intersection of technology and business: I understand the customer\'s pain in business language, design the technical solution, and write the code to make it happen — from diagnosis to production.',
    'about.item2': '<strong>Development & AI:</strong> I develop conversational AI agents integrated with WhatsApp (voice and text) for lead screening and qualification, with context memory, document reading, digital signature, and human handoff — in production, operating 24/7. I built an automation that eliminated ~5 days of manual work per semester in an academic process (reverse engineering of Oracle schema + C#/.NET) and implemented integrations between management platforms, ERPs, and CRMs (monday.com, Make, REST APIs).',
    'about.item3': '<strong>Project Management (Focal Point / Scrum Master):</strong> I lead multiple simultaneous projects acting as a bridge between the client, technical team, and executives — from kickoff to delivery. Coordinated database migration involving 7 services and 300+ tasks, with structured documentation and full traceability of decisions.',
    'about.item4': '<strong>Customer Success:</strong> I manage the relationship and platform adoption in a portfolio of 23+ clients (20 of them in Alest\'s Top 400), conducting monday.com training (Work Management and CRM), workshops, technical demos, and ongoing consulting (usage diagnosis, automations, dashboards, and governance).',
    'about.item5': '<strong>How I work:</strong> documentation first; AI-accelerated learning (I took over a legacy Oracle/C# system with no prior experience in the stack and delivered it); communication as a technical tool — I translate architecture for directors and business requirements for devs.',
    'about.item6': 'Systems Analysis and Development student, evolving daily in Python, AI agent architecture, and cloud (AWS Developer Associate in progress).',

    'projects.title': 'Projects',
    'projects.card1.pill': 'Blog · Photography',
    'projects.card1.title': 'Photography Blog',
    'projects.card1.desc': 'Photography blog with an image gallery to showcase visual work.',
    'projects.card1.details': 'Built with HTML, CSS and JavaScript, focused on a photo showcase layout.',

    'projects.card2.pill': 'Dashboard · Data',
    'projects.card2.title': 'Interactive Dashboard',
    'projects.card2.desc': 'Data visualization with responsive charts.',
    'projects.card2.details': 'Planned stack: React, Tailwind. Next step: define components.',

    'projects.card3.pill': 'Design · System',
    'projects.card3.title': 'UI Components Library',
    'projects.card3.desc': 'Reusable components library with neon design.',
    'projects.card3.details': 'Planned stack: Web Components. Next step: catalog patterns.',

    'projects.cta': 'View case study',
    'proj.stack': 'Stack',
    'proj.type': 'Type',
    'proj.year': 'Year',
    'proj.link': 'Link',
    'proj.about': 'About the project',
    'proj.live': 'View live project →',
    'projects.card4.pill': 'E-commerce · Fashion',
    'projects.card4.title': 'Brechó Jujuzinha',
    'projects.card4.desc': 'Online thrift store with a product catalog and modern shopping experience.',
    'projects.card4.details': 'Built with Next.js and Tailwind CSS, focused on UX and performance.',
    'projects.card4.cta': 'View project',
    'projects.prev': 'Previous project',
    'projects.next': 'Next project',

    'contact.title': 'Contact',
    'contact.github': 'GitHub',
    'contact.linkedin': 'LinkedIn',

    'footer.copy': '2026 Daniel Oliveira',

    'schedule.breadcrumb': '← Back to portfolio',
    'schedule.title': 'Schedule a meeting',
    'schedule.subtitle': 'Book a time for us to talk about your next project.',
    'schedule.text.title': 'Book a free consultation',
    'schedule.text.body': 'Book a free consultation so we can plan a demo project. It all starts with an idea. Maybe you want to start a business. Maybe you want to turn a hobby into something more serious. Or maybe you have a creative project to share with the world. Whatever it is, the way you tell your story online makes all the difference.',
    'schedule.form.title': 'Contact details',
    'schedule.form.firstName': 'First name*',
    'schedule.form.status.validation': 'Please fill in your name to continue.'
  }
};

let currentLang = preferences.get('lang', 'pt') === 'en' ? 'en' : 'pt';

function applyTranslations(lang) {
  const dict = translations[lang];
  if (!dict) return;
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  document.querySelectorAll('.lang-option').forEach(button => {
    const active = button.dataset.lang === lang;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  document.querySelectorAll('a[href^="https://wa.me/"]:not([data-whatsapp-fallback])').forEach(link => {
    link.href = 'https://wa.me/5511965746815?text=' + encodeURIComponent(dict['whatsapp.direct']);
  });
  const retry = document.querySelector('[data-whatsapp-fallback]');
  if (retry && !retry.hidden) {
    const name = document.querySelector('.form-grid').elements.firstName.value.trim();
    retry.href = 'https://wa.me/5511965746815?text=' + encodeURIComponent(dict['whatsapp.message'].replace('{name}', name));
  }
  document.querySelectorAll('[data-status-key]').forEach(el => { el.textContent = dict[el.dataset.statusKey]; });
  document.querySelectorAll('.slider-dot').forEach((dot, index) => dot.setAttribute('aria-label', `${dict['slider.goto']} ${index + 1}`));
  const titles = {
    'index.html': ['Portfólio', 'Portfolio'], 'sobre.html': ['Sobre', 'About'],
    'projetos.html': ['Projetos', 'Projects'], 'schedule.html': ['Contato', 'Contact'],
    'projeto-fotografia.html': ['Blog de Fotografia', 'Photography Blog'],
    'projeto-brecho.html': ['Brechó Jujuzinha', 'Brechó Jujuzinha'], 'projeto-nexo.html': ['Nexo App', 'Nexo App']
  };
  const page = location.pathname.split('/').pop() || 'index.html';
  if (titles[page]) document.title = `${titles[page][lang === 'pt' ? 0 : 1]} | Daniel Oliveira`;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const attr = el.getAttribute('data-i18n-attr');
    const isHtml = el.getAttribute('data-i18n-html') === 'true';
    const value = dict[key];

    if (!value) return;

    if (attr) {
      el.setAttribute(attr, value);
    } else if (isHtml) {
      el.innerHTML = value;
    } else {
      el.textContent = value;
    }
  });
}

function setupScheduleForm() {
  const form = document.querySelector('.form-grid');
  if (!form) return;
  form.hidden = false;
  const status = form.querySelector('[data-form-status]');
  const button = form.querySelector('[type="submit"]');
  const fallback = form.querySelector('[data-whatsapp-fallback]');
  let opening = false;
  function feedback(key, error) {
    status.dataset.statusKey = key;
    status.textContent = translations[currentLang][key];
    status.className = 'form-status ' + (error ? 'is-error' : 'is-success');
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (opening || !form.reportValidity()) return;
    const name = form.elements.firstName.value.trim();
    if (!name) {
      feedback('schedule.form.status.validation', true);
      form.elements.firstName.focus();
      return;
    }
    const message = translations[currentLang]['whatsapp.message'].replace('{name}', name);
    const url = 'https://wa.me/5511965746815?text=' + encodeURIComponent(message);
    opening = true;
    button.disabled = true;
    fallback.href = url;
    fallback.hidden = false;
    // Open a blank tab first so a blocked popup can be detected reliably.
    // Sever opener before navigating to the external service.
    try {
      const popup = window.open('about:blank', '_blank');
      if (!popup) throw new Error('Popup blocked');
      popup.opener = null;
      popup.location.replace(url);
      feedback('schedule.form.status.success', false);
    } catch {
      feedback('schedule.form.status.error', true);
    }
    status.focus();
    window.setTimeout(() => { opening = false; button.disabled = false; }, 1500);
  });
}

function setupLangSwitch() {
  document.querySelectorAll('.lang-option').forEach(button => {
    button.addEventListener('click', () => {
      currentLang = button.dataset.lang === 'en' ? 'en' : 'pt';
      preferences.set('lang', currentLang);
      applyTranslations(currentLang);
    });
  });
}

function setupSmoothScroll() {
  document.querySelectorAll('[data-scroll]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-scroll');
      const el = document.querySelector(target);
      if (el) {
        el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      }
    });
  });
}

function setupSlider() {
  const slider = document.querySelector('[data-slider]');
  if (!slider) return;

  const track = slider.querySelector('.slider-track');
  const slides = Array.from(slider.querySelectorAll('[data-slide]'));
  const prevBtn = slider.querySelector('[data-slider-prev]');
  const nextBtn = slider.querySelector('[data-slider-next]');
  const dotsContainer = slider.querySelector('[data-slider-dots]');

  if (!track || !slides.length) return;

  let currentIndex = 0;

  function goToSlide(index) {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;
    currentIndex = index;

    const targetSlide = slides[currentIndex];
    const offset = targetSlide.offsetLeft;
    track.style.transform = `translateX(-${offset}px)`;

    if (dotsContainer) {
      Array.from(dotsContainer.children).forEach((dot, i) => {
        dot.classList.toggle('is-active', i === currentIndex);
      });
    }
  }

  function createDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    slides.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'slider-dot';
      dot.setAttribute('aria-label', `${translations[currentLang]['slider.goto']} ${index + 1}`);
      dot.addEventListener('click', () => goToSlide(index));
      dotsContainer.appendChild(dot);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goToSlide(currentIndex - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goToSlide(currentIndex + 1);
    });
  }

  // Drag / swipe support
  let dragStartX = 0;
  let isDragging = false;

  function onDragStart(x) {
    dragStartX = x;
    isDragging = true;
    track.style.transition = 'none';
  }

  function onDragEnd(x) {
    if (!isDragging) return;
    isDragging = false;
    track.style.transition = '';
    const diff = dragStartX - x;
    if (Math.abs(diff) > 50) {
      goToSlide(diff > 0 ? currentIndex + 1 : currentIndex - 1);
    } else {
      goToSlide(currentIndex);
    }
  }

  // Mouse
  track.addEventListener('mousedown', (e) => onDragStart(e.clientX));
  window.addEventListener('mouseup', (e) => onDragEnd(e.clientX));
  track.addEventListener('dragstart', (e) => e.preventDefault());

  // Touch
  track.addEventListener('touchstart', (e) => onDragStart(e.touches[0].clientX), { passive: true });
  track.addEventListener('touchend', (e) => onDragEnd(e.changedTouches[0].clientX));

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => goToSlide(currentIndex), 100);
  });

  createDots();
  goToSlide(0);
}

function setupThemeToggle() {
  applyTheme(preferences.get('theme', 'dark'));
  document.getElementById('themeToggle')?.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(theme);
    preferences.set('theme', theme);
  });
}

function setupScrollReveal() {
  if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
    observer.observe(el);
  });
}

function initializePage() {
  applyTranslations(currentLang);
  setupLangSwitch();
  setupSmoothScroll();
  setupScheduleForm();
  setupSlider();
  setupThemeToggle();
  setupScrollReveal();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializePage, { once: true });
} else {
  initializePage();
}

// A back/forward cached page can retain an older language selection.
function restoreLanguage() {
  currentLang = preferences.get('lang', 'pt') === 'en' ? 'en' : 'pt';
  applyTranslations(currentLang);
}
window.addEventListener('pageshow', restoreLanguage);
window.addEventListener('storage', event => {
  if (event.key === 'lang') restoreLanguage();
});
