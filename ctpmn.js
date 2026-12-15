(function () {
  "use strict";

  /* 1. Tema Claro / Oscuro 100% coherente */
  var btnTheme = document.getElementById("btn-theme");
  var iconTheme = document.getElementById("theme-icon");
  var savedTheme = null;
  try { savedTheme = localStorage.getItem("ctpmn_theme_v3"); } catch (_e) {}

  function applyTheme(mode) {
    var isDark = mode === "dark";
    document.body.classList.toggle("theme-dark", isDark);
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    if (iconTheme) iconTheme.textContent = isDark ? "☀️" : "🌙";
    if (btnTheme) {
      btnTheme.setAttribute("aria-label", isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
      btnTheme.setAttribute("title", isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
    }
  }
  applyTheme(savedTheme === "dark" ? "dark" : "light");

  if (btnTheme) {
    btnTheme.addEventListener("click", function () {
      var next = document.body.classList.contains("theme-dark") ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem("ctpmn_theme_v3", next); } catch (_e) {}
    });
  }

  /* 2. Motor Multilingüe (Español, English, Français, Português) */
  var I18N = {
    es: {
      dre: "Dirección Regional de Enseñanza Heredia · Circuito 02",
      brandSub: "Fundado en 2012 · Heredia, Costa Rica",
      navGaleria: "Instalaciones",
      navAntecedentes: "Antecedentes",
      navOrg: "Organigrama Institucional",
      navIdentidad: "Identidad",
      navEspecialidades: "Especialidades",
      navNoticias: "Noticias y Circulares",
      navUbicacion: "Ubicación",
      heroEyebrow: "Educación Técnica Pública · Fundado en 2012 · Heredia",
      heroTitle: "Excelencia técnica, valores y <em>vocación de futuro</em>",
      heroSlogan: "«En el CTP Mercedes Norte promovemos educación de calidad para la convivencia, el trabajo y la vida.»",
      heroLead: "Institución pública del Ministerio de Educación Pública (Dirección Regional de Enseñanza Heredia · Circuito 02). Formamos técnicos medios éticos, bilingües e innovadores en un campus moderno y recién renovado con laboratorios, talleres, gimnasio techado, auditorio, rampas accesibles y zonas verdes.",
      ctaCall: "📞 Llamar al Colegio",
      ctaNews: "📢 Noticias y Circulares",
      ctaPhotos: "📸 Ver Campus y Gimnasio",
      ctaGo: "Ir a",
      heroPhotoCap: "Entrada y Campus · CTP Mercedes Norte, Heredia",
      lblShield: "Escudo Oficial",
      lblRosa: "Rosa de los Vientos",
      lblAniv: "Aniversario",
      stat1: "Fundado el 8 de febrero · Heredia",
      stat2: "Especialidades Técnico Medio",
      stat3: "Talleres Exploratorios + Nocturna",
      stat4: "Rampas, Gimnasio y Zonas Verdes",
      galEyebrow: "Recorrido Fotográfico Real · Toca cualquier foto para ampliar",
      galTitle: "Entrada, Gimnasio, Cancha, Aulas y Heredia",
      galSub: "Un campus bonito, recién pintado y abierto al futuro: entrada institucional, cancha techada con graderías, auditorio para graduaciones, talleres, laboratorios de cómputo, comedor, plaza verde, rampas y escaleras.",
      tagGym: "Gimnasio, Cancha y Graderías",
      cardGymT: "Cancha Techada y Gimnasio Multiuso",
      cardGymP: "Amplia cancha techada con graderías para educación física, torneos deportivos, convivencia estudiantil y ceremonias bajo techo todo el año.",
      tagHeredia: "Heredia · Ciudad de las Flores",
      cardHerediaT: "Orgullo Herediano: Mercedes Norte y El Fortín",
      cardHerediaP: "A 400 metros norte de la Iglesia Católica y el parque de Mercedes Norte, formamos parte viva del patrimonio cultural y educativo del Cantón Central de Heredia.",
      fAll: "Todas (12)",
      fGym: "Gimnasio y Auditorio",
      fCampus: "Entrada, Campus y Aulas",
      fLabs: "Talleres y Cómputo",
      fGreen: "Zonas Verdes y Comedor",
      antEyebrow: "Fundado el 8 de febrero de 2012 · Heredia",
      antTitle: "Antecedentes Institucionales",
      antSub: "Historia verificada de nuestro nacimiento, consolidación arquitectónica y crecimiento académico en Mercedes Norte, Heredia.",
      orgEyebrow: "Estructura Organizativa MEP · Colegio Técnico Profesional",
      orgTitle: "Organigrama Institucional",
      orgSub: "Organización formal del Colegio Técnico Profesional Mercedes Norte en la Dirección Regional de Enseñanza Heredia (Circuito 02).",
      idEyebrow: "Principios Institucionales",
      idTitle: "Misión, Visión, Objetivo General y Valores",
      idSub: "Fundamentos pedagógicos y éticos emanados de la Ley Fundamental de Educación de Costa Rica.",
      mTag: "Misión",
      mTitle: "Misión Oficial",
      vTag: "Visión",
      vTitle: "Visión Institucional",
      oTag: "Objetivo",
      oTitle: "Objetivo General",
      valTag: "8 Pilares Formativos",
      valTitle: "Valores Institucionales",
      valSub: "Convivencia respetuosa en las aulas, los talleres, el gimnasio, las prácticas empresariales y la comunidad herediana:",
      espEyebrow: "Oferta Académica y Técnica · MEP",
      espTitle: "Especialidades Técnico Medio, Talleres y Sección Nocturna",
      espSub: "Seis especialidades técnicas diurnas, Talleres Exploratorios en III Ciclo y Sección Técnica Nocturna para jóvenes y adultos.",
      newsEyebrow: "Comunicación Oficial · Transparencia MEP",
      newsTitle: "Noticias, Circulares y Normativa Institucional",
      newsSub: "Avisos oficiales del curso lectivo, circulares para familias, procedimiento de admisión a sétimo año y normativa interna vigente.",
      locEyebrow: "Contacto Directo y GPS",
      locTitle: "Ubicación GPS, Google Maps y Formulario",
      locSub: "400 metros norte de la Iglesia Católica de Mercedes Norte, Heredia, Costa Rica.",
      formTitle: "✉️ Formulario de Consulta",
      formSub: "Envía tus consultas sobre admisión, especialidades, sección nocturna o trámites directamente al correo oficial MEP.",
      lblName: "Nombre completo",
      lblEmail: "Correo electrónico",
      lblSubject: "Asunto",
      lblMsg: "Mensaje",
      btnSend: "Enviar consulta al correo oficial MEP"
    },
    en: {
      dre: "Heredia Regional Directorate of Education · Circuit 02",
      brandSub: "Founded in 2012 · Heredia, Costa Rica",
      navGaleria: "Campus",
      navAntecedentes: "History",
      navOrg: "Organization Chart",
      navIdentidad: "Identity",
      navEspecialidades: "Programs",
      navNoticias: "News & Circulars",
      navUbicacion: "Location",
      heroEyebrow: "Public Technical Education · Founded in 2012 · Heredia",
      heroTitle: "Technical excellence, values and <em>purpose for the future</em>",
      heroSlogan: "“At CTP Mercedes Norte we promote quality education for coexistence, work, and life.”",
      heroLead: "Public technical high school of Costa Rica's Ministry of Public Education (MEP · Heredia Regional Directorate, Circuit 02). Preparing ethical, bilingual, innovative technical graduates in a newly renovated campus with labs, workshops, covered gymnasium, auditorium, accessible ramps, and green spaces.",
      ctaCall: "📞 Call the School",
      ctaNews: "📢 News & Circulars",
      ctaPhotos: "📸 Explore Campus & Gym",
      ctaGo: "Open",
      heroPhotoCap: "Main Entrance & Campus · CTP Mercedes Norte, Heredia",
      lblShield: "Official Crest",
      lblRosa: "Compass Rose",
      lblAniv: "Anniversary",
      stat1: "Founded Feb 8, 2012 · Heredia",
      stat2: "Technical Degree Programs",
      stat3: "Exploratory Workshops + Evening",
      stat4: "Ramps, Covered Gym & Green Areas",
      galEyebrow: "Real Campus Photography · Click any photo to enlarge",
      galTitle: "Entrance, Gymnasium, Courts, Classrooms & Heredia",
      galSub: "A bright, freshly painted campus built for holistic learning: main entrance, covered sports court with bleachers, graduation auditorium, technical workshops, computer labs, dining hall, green plaza, ramps, and stairs.",
      tagGym: "Gymnasium & Bleachers",
      cardGymT: "Covered Multi-Sport Gymnasium",
      cardGymP: "Spacious covered court with bleachers for physical education, student tournaments, and institutional ceremonies year-round.",
      tagHeredia: "Heredia · City of Flowers",
      cardHerediaT: "Heredia Heritage: Mercedes Norte & El Fortín",
      cardHerediaP: "Located 400 meters north of the Mercedes Norte Catholic Church and park, proud part of Heredia's cultural and educational heritage.",
      fAll: "All (12)",
      fGym: "Gym & Auditorium",
      fCampus: "Entrance & Classrooms",
      fLabs: "Workshops & Labs",
      fGreen: "Green Spaces & Dining",
      antEyebrow: "Founded February 8, 2012 · Heredia",
      antTitle: "Institutional Background",
      antSub: "Verified history of our founding, campus construction, and academic growth in Mercedes Norte, Heredia.",
      orgEyebrow: "MEP Organizational Structure · Technical High School",
      orgTitle: "Institutional Organization Chart",
      orgSub: "Formal public hierarchy under the Ministry of Public Education (MEP), Heredia Regional Directorate (Circuit 02).",
      idEyebrow: "Institutional Principles",
      idTitle: "Mission, Vision, General Objective & Values",
      idSub: "Educational and ethical pillars grounded in Costa Rica's Fundamental Law of Education.",
      mTag: "Mission",
      mTitle: "Official Mission",
      vTag: "Vision",
      vTitle: "Institutional Vision",
      oTag: "Objective",
      oTitle: "General Objective",
      valTag: "8 Core Pillars",
      valTitle: "Institutional Values",
      valSub: "Respectful coexistence across classrooms, workshops, sports, corporate internships, and community life:",
      espEyebrow: "MEP Academic & Technical Catalog",
      espTitle: "Technical Specialties, Workshops & Evening Section",
      espSub: "Six daytime Technical High School specialties, Middle School exploratory workshops, and Evening Technical Section.",
      newsEyebrow: "Official Communication · MEP Transparency",
      newsTitle: "News, Circulars & Institutional Regulations",
      newsSub: "School-year announcements, family circulars, 7th-grade admission guidelines, and official 2026 regulations.",
      locEyebrow: "Direct Contact & GPS",
      locTitle: "GPS Location, Google Maps & Inquiry Form",
      locSub: "400 meters north of the Catholic Church of Mercedes Norte, Heredia, Costa Rica.",
      formTitle: "✉️ Contact Inquiry Form",
      formSub: "Send questions on admissions, specialties, evening classes, or records directly to the official MEP email.",
      lblName: "Full name",
      lblEmail: "Email address",
      lblSubject: "Subject",
      lblMsg: "Message",
      btnSend: "Send inquiry to official MEP email"
    },
    fr: {
      dre: "Direction Régionale d'Enseignement Heredia · Circuit 02",
      brandSub: "Fondé en 2012 · Heredia, Costa Rica",
      navGaleria: "Campus",
      navAntecedentes: "Antécédents",
      navOrg: "Organigramme",
      navIdentidad: "Identité",
      navEspecialidades: "Spécialités",
      navNoticias: "Actualités",
      navUbicacion: "Localisation",
      heroEyebrow: "Enseignement Technique Public · Fondé en 2012 · Heredia",
      heroTitle: "Excellence technique, valeurs et <em>vocation d'avenir</em>",
      heroSlogan: "« Au CTP Mercedes Norte, nous promouvons une éducation de qualité pour la convivencia, le travail et la vie. »",
      heroLead: "Établissement public du Ministère de l'Éducation Publique du Costa Rica (MEP · Direction Régionale Heredia, Circuit 02). Formation technique d'excellence dans un campus rénové.",
      ctaCall: "📞 Appeler l'école",
      ctaNews: "📢 Actualités et Circulaires",
      ctaPhotos: "📸 Voir le Campus",
      ctaGo: "Accéder à",
      heroPhotoCap: "Entrée principale · CTP Mercedes Norte, Heredia",
      lblShield: "Blason Officiel",
      lblRosa: "Rose des Vents",
      lblAniv: "Anniversaire",
      stat1: "Fondé le 8 février 2012",
      stat2: "Spécialités Techniques",
      stat3: "Ateliers + Section du Soir",
      stat4: "Rampes, Gymnase et Espaces Verts",
      galEyebrow: "Galerie Photographique Réelle · Cliquez pour agrandir",
      galTitle: "Entrée, Gymnase, Salles de Classe et Heredia",
      galSub: "Un campus lumineux et fraîchement rénové : gymnase couvert, auditorium, laboratoires informatiques, ateliers, cantine et espaces verts.",
      tagGym: "Gymnase et Gradins",
      cardGymT: "Gymnase Multisports Couvert",
      cardGymP: "Terrain couvert avec gradins pour le sport scolaire, les tournois et les cérémonies officielles.",
      tagHeredia: "Heredia · Ville des Fleurs",
      cardHerediaT: "Patrimoine d'Heredia : Mercedes Norte et El Fortín",
      cardHerediaP: "À 400 m au nord de l'église catholique de Mercedes Norte, au cœur du patrimoine éducatif d'Heredia.",
      fAll: "Toutes (12)",
      fGym: "Gymnase et Auditorium",
      fCampus: "Entrée et Salles",
      fLabs: "Ateliers et Informatique",
      fGreen: "Espaces Verts et Cantine",
      antEyebrow: "Fondé le 8 février 2012 · Heredia",
      antTitle: "Antécédents Institutionnels",
      antSub: "Histoire officielle de notre création et de notre développement à Mercedes Norte, Heredia.",
      orgEyebrow: "Structure MEP · Lycée Technique Professionnel",
      orgTitle: "Organigramme Institutionnel",
      orgSub: "Organisation officielle au sein du Ministère de l'Éducation Publique (MEP · Circuit 02).",
      idEyebrow: "Principes Institutionnels",
      idTitle: "Mission, Vision, Objectif et Valeurs",
      idSub: "Fondements pédagogiques et éthiques issus de la Loi Fondamentale de l'Éducation du Costa Rica.",
      mTag: "Mission", mTitle: "Mission Officielle",
      vTag: "Vision", vTitle: "Vision Institutionnelle",
      oTag: "Objectif", oTitle: "Objectif Général",
      valTag: "8 Piliers", valTitle: "Valeurs Institutionnelles",
      valSub: "Valeurs guidant la vie scolaire, technique et communautaire :",
      espEyebrow: "Offre Éducative MEP",
      espTitle: "Spécialités Techniques, Ateliers et Section du Soir",
      espSub: "Six spécialités techniques de jour, ateliers exploratoires et section technique nocturne.",
      newsEyebrow: "Communication Officielle MEP",
      newsTitle: "Actualités, Circulaires et Règlement",
      newsSub: "Avis officiels, circulaires aux familles, admission en 7e année et règlement interne 2026.",
      locEyebrow: "Contact et GPS",
      locTitle: "Localisation GPS, Google Maps et Formulaire",
      locSub: "400 mètres au nord de l'Église Catholique de Mercedes Norte, Heredia, Costa Rica.",
      formTitle: "✉️ Formulaire de Contact",
      formSub: "Envoyez vos questions directement à l'adresse officielle du MEP.",
      lblName: "Nom complet", lblEmail: "Courriel", lblSubject: "Objet", lblMsg: "Message",
      btnSend: "Envoyer au courriel officiel MEP"
    },
    pt: {
      dre: "Direção Regional de Ensino Heredia · Circuito 02",
      brandSub: "Fundado em 2012 · Heredia, Costa Rica",
      navGaleria: "Instalações",
      navAntecedentes: "Antecedentes",
      navOrg: "Organograma",
      navIdentidad: "Identidade",
      navEspecialidades: "Especialidades",
      navNoticias: "Notícias e Circulares",
      navUbicacion: "Localização",
      heroEyebrow: "Educação Técnica Pública · Fundado em 2012 · Heredia",
      heroTitle: "Excelência técnica, valores e <em>vocação de futuro</em>",
      heroSlogan: "«No CTP Mercedes Norte promovemos educação de qualidade para a convivência, o trabalho e a vida.»",
      heroLead: "Instituição pública do Ministério da Educação Pública da Costa Rica (MEP · Direção Regional de Ensino Heredia · Circuito 02). Formação técnica de excelência em campus renovado.",
      ctaCall: "📞 Ligar para o Colégio",
      ctaNews: "📢 Notícias e Circulares",
      ctaPhotos: "📸 Ver Campus e Ginásio",
      ctaGo: "Ir para",
      heroPhotoCap: "Entrada e Campus · CTP Mercedes Norte, Heredia",
      lblShield: "Brasão Oficial",
      lblRosa: "Rosa dos Ventos",
      lblAniv: "Aniversário",
      stat1: "Fundado em 8 de fevereiro de 2012",
      stat2: "Especialidades Técnicas",
      stat3: "Oficinas + Seção Noturna",
      stat4: "Rampas, Ginásio e Áreas Verdes",
      galEyebrow: "Galeria Fotográfica Real · Clique para ampliar",
      galTitle: "Entrada, Ginásio, Quadra, Salas e Heredia",
      galSub: "Um campus bonito e recém-pintado com ginásio coberto, arquibancadas, auditório, laboratórios de informática, oficinas, refeitório e áreas verdes.",
      tagGym: "Ginásio e Arquibancadas",
      cardGymT: "Ginásio Poliesportivo Coberto",
      cardGymP: "Quadra coberta com arquibancadas para educação física, torneios e eventos institucionais o ano inteiro.",
      tagHeredia: "Heredia · Cidade das Flores",
      cardHerediaT: "Orgulho Herediano: Mercedes Norte e El Fortín",
      cardHerediaP: "A 400 metros ao norte da Igreja Católica de Mercedes Norte, parte viva do patrimônio cultural e educativo de Heredia.",
      fAll: "Todas (12)",
      fGym: "Ginásio e Auditório",
      fCampus: "Entrada e Salas",
      fLabs: "Oficinas e Informática",
      fGreen: "Áreas Verdes e Refeitório",
      antEyebrow: "Fundado em 8 de fevereiro de 2012 · Heredia",
      antTitle: "Antecedentes Institucionais",
      antSub: "História oficial do nosso surgimento, sede própria e consolidação acadêmica em Heredia.",
      orgEyebrow: "Estrutura MEP · Colégio Técnico Profissional",
      orgTitle: "Organograma Institucional",
      orgSub: "Estrutura formal no Ministério da Educação Pública (MEP · Circuito 02).",
      idEyebrow: "Princípios Institucionais",
      idTitle: "Missão, Visão, Objetivo Geral e Valores",
      idSub: "Bases pedagógicas e éticas fundamentadas na Lei Fundamental de Educação da Costa Rica.",
      mTag: "Missão", mTitle: "Missão Oficial",
      vTag: "Visão", vTitle: "Visão Institucional",
      oTag: "Objetivo", oTitle: "Objetivo Geral",
      valTag: "8 Pilares", valTitle: "Valores Institucionais",
      valSub: "Valores que orientam nossa convivência escolar e profissional:",
      espEyebrow: "Oferta Educacional MEP",
      espTitle: "Especialidades Técnicas, Oficinas e Seção Noturna",
      espSub: "Seis especialidades técnicas diurnas, oficinas exploratórias e seção técnica noturna.",
      newsEyebrow: "Comunicação Oficial MEP",
      newsTitle: "Notícias, Circulares e Normativa",
      newsSub: "Avisos oficiais do ano letivo, circulares às famílias, admissão ao 7º ano e normativa interna 2026.",
      locEyebrow: "Contato e GPS",
      locTitle: "Localização GPS, Google Maps e Formulário",
      locSub: "400 metros ao norte da Igreja Católica de Mercedes Norte, Heredia, Costa Rica.",
      formTitle: "✉️ Formulário de Consulta",
      formSub: "Envie suas dúvidas diretamente para o e-mail oficial do MEP.",
      lblName: "Nome completo", lblEmail: "E-mail", lblSubject: "Assunto", lblMsg: "Mensagem",
      btnSend: "Enviar consulta ao e-mail oficial MEP"
    }
  };

  var langSel = document.getElementById("lang-select");
  function applyLang(code) {
    var dict = I18N[code] || I18N.es;
    document.documentElement.lang = code === "es" ? "es-CR" : code;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (dict[k] !== undefined) {
        if (k === "heroTitle") {
          el.innerHTML = dict[k];
        } else {
          el.textContent = dict[k];
        }
      }
    });
  }
  if (langSel) {
    var savedLang = "es";
    try { savedLang = localStorage.getItem("ctpmn_lang") || "es"; } catch (_e) {}
    if (I18N[savedLang]) {
      langSel.value = savedLang;
      applyLang(savedLang);
    }
    langSel.addEventListener("change", function () {
      var val = langSel.value;
      applyLang(val);
      try { localStorage.setItem("ctpmn_lang", val); } catch (_e) {}
    });
  }

  /* 3. Emblema dinámico automático de Aniversario (Fundado el 8 de febrero de 2012) */
  (function renderAniversarioDinamico() {
    var FUNDACION = 2012;
    var hoy = new Date();
    var anio = hoy.getFullYear();
    var mes = hoy.getMonth() + 1;
    var dia = hoy.getDate();
    var cumplidos = anio - FUNDACION;
    if (mes < 2 || (mes === 2 && dia < 8)) {
      cumplidos = Math.max(1, cumplidos - 1);
    }
    var selloSuperior = (mes === 2 && dia === 8) ? "¡FELIZ ANIVERSARIO!" : "FUNDADO EN 2012";
    var slotSvg = document.getElementById("aniversario-svg-slot");
    if (slotSvg) {
      slotSvg.innerHTML =
        '<svg width="98" height="98" viewBox="0 0 120 120" role="img" aria-label="CTP Mercedes Norte: ' + cumplidos + ' años, fundado en 2012">' +
        '  <defs>' +
        '    <linearGradient id="ctpmnGold" x1="0" y1="0" x2="1" y2="1">' +
        '      <stop offset="0%" stop-color="#fde68a"/>' +
        '      <stop offset="50%" stop-color="#d4a024"/>' +
        '      <stop offset="100%" stop-color="#9a6b11"/>' +
        '    </linearGradient>' +
        '  </defs>' +
        '  <circle cx="60" cy="56" r="46" fill="#141821" stroke="url(#ctpmnGold)" stroke-width="3.5"/>' +
        '  <circle cx="60" cy="56" r="40" fill="none" stroke="#fde68a" stroke-opacity="0.65" stroke-width="1.2" stroke-dasharray="3 2.5"/>' +
        '  <path d="M24,74 C16,58 19,36 33,24 M96,74 C104,58 101,36 87,24" fill="none" stroke="url(#ctpmnGold)" stroke-width="2.4" stroke-linecap="round"/>' +
        '  <text x="60" y="36" text-anchor="middle" fill="#fde68a" font-family="Inter,system-ui,sans-serif" font-size="6.1" font-weight="800" letter-spacing="0.4">' + selloSuperior + '</text>' +
        '  <text x="60" y="65" text-anchor="middle" fill="#ffffff" font-family="Georgia,serif" font-size="31" font-weight="900">' + cumplidos + '</text>' +
        '  <text x="60" y="77" text-anchor="middle" fill="#fde68a" font-family="Inter,system-ui,sans-serif" font-size="8.2" font-weight="900" letter-spacing="1.2">AÑOS</text>' +
        '  <rect x="16" y="88" width="88" height="19" rx="9.5" fill="#7D0F35" stroke="url(#ctpmnGold)" stroke-width="1.6"/>' +
        '  <text x="60" y="100.5" text-anchor="middle" fill="#ffffff" font-family="Inter,system-ui,sans-serif" font-size="8.5" font-weight="800">' + FUNDACION + ' – ' + anio + '</text>' +
        '</svg>';
    }
  })();

  /* 4. Filtros de Galería + Lightbox */
  var filterBtns = document.querySelectorAll(".gal-filter");
  var galItems = document.querySelectorAll(".gal-item");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var cat = btn.getAttribute("data-cat") || "all";
      filterBtns.forEach(function (b) { b.classList.toggle("active", b === btn); });
      galItems.forEach(function (card) {
        var c = card.getAttribute("data-cat") || "";
        card.style.display = (cat === "all" || c === cat) ? "" : "none";
      });
    });
  });

  var lb = document.getElementById("ctpmn-lightbox");
  var lbImg = document.getElementById("lb-img");
  var lbCap = document.getElementById("lb-cap");
  var lbClose = document.getElementById("lb-close");
  function closeLightbox() { if (lb) lb.classList.remove("open"); }
  document.querySelectorAll(".zoomable-photo").forEach(function (img) {
    img.addEventListener("click", function () {
      if (!lb || !lbImg || !lbCap) return;
      lbImg.src = img.getAttribute("src") || "";
      lbImg.alt = img.getAttribute("alt") || "";
      lbCap.textContent = img.getAttribute("data-caption") || img.getAttribute("alt") || "";
      lb.classList.add("open");
    });
  });
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lb) lb.addEventListener("click", function (ev) { if (ev.target === lb) closeLightbox(); });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") closeLightbox(); });

  /* 5. Formulario institucional hacia correo MEP */
  var form = document.getElementById("ctpmn-contact-form");
  var statusEl = document.getElementById("ctpmn-form-status");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var nom = (document.getElementById("f-nombre") || {}).value || "";
      var cor = (document.getElementById("f-correo") || {}).value || "";
      var asu = (document.getElementById("f-asunto") || {}).value || "Consulta Web CTP Mercedes Norte";
      var msg = (document.getElementById("f-mensaje") || {}).value || "";
      var body = "Nombre: " + nom.trim() + "\nCorreo de contacto: " + cor.trim() + "\n\nMensaje:\n" + msg.trim();
      var mailtoUrl = "mailto:ctp.mercedes.norte@mep.go.cr?subject=" + encodeURIComponent("[Web CTPMN] " + asu) + "&body=" + encodeURIComponent(body);
      if (statusEl) statusEl.textContent = "Listo: abriendo tu cliente de correo hacia ctp.mercedes.norte@mep.go.cr.";
      window.location.href = mailtoUrl;
    });
  }
})();
