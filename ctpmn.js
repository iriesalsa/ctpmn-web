(function () {
  "use strict";

  /* 1. Tema Oscuro por defecto + Modo Claro 100 % coherente */
  var btnTheme = document.getElementById("btn-theme");
  var iconTheme = document.getElementById("theme-icon");
  var savedTheme = null;
  try { savedTheme = localStorage.getItem("ctpmn_theme_v4"); } catch (_e) {}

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
  applyTheme(savedTheme === "light" ? "light" : "dark");

  if (btnTheme) {
    btnTheme.addEventListener("click", function () {
      var next = document.body.classList.contains("theme-dark") ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem("ctpmn_theme_v4", next); } catch (_e) {}
    });
  }

  /* 2. Navegación Multi-Pestaña (Cero scroll infinito: cada sección es una vista dedicada) */
  var TAB_ORDER = ["inicio", "galeria", "historia", "logros", "organigrama", "nosotros", "especialidades", "normativa", "contacto"];
  var views = document.querySelectorAll(".tab-view");
  var navLinks = document.querySelectorAll("nav.nav-links a[data-tab]");

  function activateTab(tabId, updateHash) {
    if (typeof closeLangMenu === "function") closeLangMenu();
    var target = TAB_ORDER.indexOf(tabId) !== -1 ? tabId : "inicio";
    views.forEach(function (v) {
      v.classList.toggle("active-view", v.getAttribute("data-view") === target);
    });
    navLinks.forEach(function (a) {
      var active = a.getAttribute("data-tab") === target;
      a.classList.toggle("tab-active", active);
      a.setAttribute("aria-current", active ? "page" : "false");
    });
    if (updateHash && window.history && window.history.replaceState) {
      window.history.replaceState(null, "", "#" + target);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll("a[data-tab], a.brand-lockup").forEach(function (a) {
    a.addEventListener("click", function (ev) {
      var t = a.getAttribute("data-tab") || "inicio";
      ev.preventDefault();
      activateTab(t, true);
    });
  });

  window.addEventListener("hashchange", function () {
    var h = (window.location.hash || "").replace("#", "");
    if (TAB_ORDER.indexOf(h) !== -1) activateTab(h, false);
  });

  var initialHash = (window.location.hash || "").replace("#", "");
  activateTab(TAB_ORDER.indexOf(initialHash) !== -1 ? initialHash : "inicio", false);

  /* 3. Motor Multilingüe Integral (8 Idiomas Formales: ES, EN, FR, PT, DE, IT, 中文, 廣東話) */
  var LANG_LABELS = {
    es: "Español", en: "English", fr: "Français", pt: "Português",
    de: "Deutsch", it: "Italiano", zh: "中文 (普通话)", yue: "廣東話"
  };

  var I18N = {
    es: {
      dre: "Dirección Regional de Enseñanza Heredia · Circuito 02",
      brandSub: "Fundado en 2012 · Heredia, Costa Rica",
      navInicio: "Inicio", navGaleria: "Instalaciones", navAntecedentes: "Antecedentes",
      navLogros: "Logros", navOrg: "Organigrama Institucional", navIdentidad: "Identidad", navEspecialidades: "Especialidades",
      navNoticias: "Noticias y Circulares", navUbicacion: "Ubicación",
      heroEyebrow: "Educación Técnica Pública · Fundado en 2012 · Heredia",
      heroTitle: "Excelencia técnica, valores y <em>vocación de futuro</em>",
      heroSlogan: "«En el CTP Mercedes Norte promovemos educación de calidad para la convivencia, el trabajo y la vida.»",
      heroLead: "Institución pública del Ministerio de Educación Pública (Dirección Regional de Enseñanza Heredia · Circuito 02). Formamos técnicos medios éticos, bilingües e innovadores en un campus moderno y armónico con laboratorios, talleres especializados, gimnasio techado, auditorio, rampas accesibles y zonas verdes.",
      ctaCall: "📞 Llamar al Colegio", ctaAwards: "🏆 Logros y Premios", ctaNews: "📢 Noticias y Circulares", ctaPhotos: "📸 Ver Campus y Gimnasio", ctaGo: "Ir a",
      btnMaps: "🗺️ Google Maps", btnWaze: "🚗 Waze", aboutBtn: "Acerca de", btnViewAwards: "🏆 Ver Logros y Premios",
      secPill: "10 Anillos · TLS 1.3 · DDoS Edge",
      awEyebrow: "Excelencia Comprobada · Estudiantes y Docentes", awTitle: "Logros, Premios y Reconocimientos",
      awSub: "Distinciones verificadas alcanzadas por el estudiantado y el equipo docente asesor del Colegio Técnico Profesional Mercedes Norte en innovación, ingeniería, deporte y emprendimiento.",
      aw1Tag: "🏆 ExpoTÉCNICA Nacional · MEP", aw1Title: "Podio Nacional en Desafío STEAM (3.er Lugar — WiCare)",
      aw1Body: "El proyecto «Sistema de Monitoreo Inteligente WiCare» alcanzó el tercer lugar a nivel nacional en la categoría Desafío STEAM de la ExpoTÉCNICA Nacional del MEP, reflejando la preparación técnica de nuestros estudiantes y la guía de sus docentes asesores.",
      aw2Tag: "🥇 Junior Achievement · Campeones «La Compañía»", aw2Title: "Ganadores de «La Compañía» y Proyección Internacional (BookMart / FIE)",
      aw2Body: "El CTP Mercedes Norte se consagró ganador del programa «La Compañía» de Junior Achievement Costa Rica este año, sumándose a hitos previos como la microempresa estudiantil BookMart (marcapáginas inteligente con cronómetro digital de lectura) y su clasificación al Foro Internacional de Emprendedores (FIE).",
      aw3Tag: "⚙️ Retos Tecnológicos · Siemens", aw3Title: "Finalistas en Siemens Young Innovation Search",
      aw3Body: "Equipos estudiantiles junto con sus docentes tutores han destacado y clasificado a instancias finales nacionales y regionales en retos de Siemens (Siemens Young Innovation Search), diseñando soluciones de automatización industrial con tecnología Siemens LOGO!.",
      aw4Tag: "🏎️ Innovación STEM · Intel, F1 in Schools y ExpoJOVEN", aw4Title: "Participación en Retos Intel, Fórmula 1 en las Escuelas y Ferias Técnicas",
      aw4Body: "Nuestras siete especialidades impulsan proyectos de ingeniería, diseño y emprendimiento en desafíos STEM como Fórmula 1 en las Escuelas (F1 in Schools), iniciativas vinculadas a Intel Costa Rica y ferias regionales y nacionales ExpoTÉCNICA y ExpoJOVEN.",
      aw5Tag: "🥇 Olimpiadas Nacionales · 1.er Lugar «Reto Contable»", aw5Title: "Campeones Nacionales en Olimpiadas «Reto Contable»",
      aw5Body: "Estudiantes y docentes de la especialidad de Contabilidad del CTP Mercedes Norte conquistaron el primer lugar nacional en las Olimpiadas Nacionales «Reto Contable», consolidando el liderazgo académico de nuestra institución en Heredia y en todo el país.",
      aw6Tag: "🎓 Excelencia Académica · Bachillerato y Universidades", aw6Title: "Alto Rendimiento en Bachillerato Nacional y Admisión Universitaria", aw6Body: "El CTP Mercedes Norte mantiene una destacada posición en rendimiento académico y promoción de Bachillerato Nacional, impulsando el ingreso exitoso de nuestros graduados a las universidades públicas y privadas del país (UCR, TEC, UNA y UTN).",
      normCardTag: "Normativa Institucional · ctpmn.org", normCardTitle: "Normativa Interna 2026",
      normCardBody: "Reglamento propio del CTP Mercedes Norte: disposiciones de sana convivencia, uso del uniforme oficial color vino, deberes y derechos en aulas, talleres y campus.",
      btnNormPdf: "📄 Descargar Normativa Interna (PDF)",
      reacTag: "Normativa Nacional MEP · Sección Independiente", reacTitle: "REAC · Reglamento de Evaluación de los Aprendizajes y la Conducta",
      reacBody: "Marco reglamentario nacional del Ministerio de Educación Pública (MEP) establecido mediante el Decreto Ejecutivo N.° 45509-MEP (2026), que regula la evaluación de los aprendizajes, componentes de calificación, pruebas de ampliación, promoción sin arrastre y valoración de faltas y conducta estudiantil (Arts. 143–161), separado de la normativa interna institucional.",
      btnReacInfo: "⚖️ Consultar REAC en Comité de Evaluación",
      admDocTag: "Documentación Oficial · ctpmn.org", admDocTitle: "Admisión Sétimo 2026–2027 y Trámites",
      admDocBody: "Procedimiento oficial modificado de ingreso a sétimo año, requisitos documentales, comunicados del curso lectivo 2026–2027 y contacto directo con Secretaría.",
      btnAdmPdf: "📋 Descargar Admisión 7.° (PDF)",
      circBoardTag: "Circulares Oficiales · DREH · Circuito 02", circBoardTitle: "Tablero de Circulares Oficiales Recientes",
      circBoardSub: "Registro centralizado de las últimas circulares oficiales de la Dirección Institucional (solicita copia autenticada directamente en Secretaría o por correo MEP).",
      circColCode: "Oficio / Código", circColDesc: "Descripción Oficial", circColDate: "Fecha",
      btnReqCirc: "✉️ Solicitar copia en Secretaría",
      awCreditTag: "Reconocimiento a nuestra Comunidad Educativa", awCreditTitle: "Mérito compartido: Estudiantado Protagonista y Docentes Tutores",
      awCreditBody: "Cada premio y clasificación en competencias nacionales e internacionales pertenece a los estudiantes que innovan en nuestros laboratorios y a los docentes asesores y coordinadores técnicos que acompañan cada proyecto con vocación, disciplina y excelencia.",
      coopeTag: "Cooperativa Estudiantil de Servicios Múltiples", coopeIntro: "Cooperativa estudiantil oficial del CTP Mercedes Norte, integrada y gestionada democráticamente por el estudiantado bajo los principios del cooperativismo escolar costarricense (MEP · INFOCOOP).",
      coopeCta: "🤝 Consultar e Inscribirse", coopeMisT: "Misión de Coopeconvivir R.L.", coopeMisP: "Responder a las necesidades de cada estudiante como asociado, ofreciendo servicios de calidad con rapidez, transparencia y eficiencia dentro del centro educativo.",
      coopeVisT: "Visión de Coopeconvivir R.L.", coopeVisP: "Consolidarse como una entidad estudiantil confiable y emprendedora que impulse el bienestar de sus asociados y el progreso de todo el CTP Mercedes Norte.",
      coopeS1T: "🍽️ Soda y Alimentación Estudiantil", coopeS1P: "Administración de servicios de soda escolar, venta ordenada de tiquetes y seguimiento claro de saldos estudiantiles para la jornada lectiva.",
      coopeS2T: "📐 Papelería, Útiles e Implementos Técnicos", coopeS2P: "Suministro oportuno de materiales didácticos, papelería, artículos institucionales e implementos de taller a precios solidarios para las familias.",
      coopeS3T: "💡 Ahorro, Finanzas y Liderazgo Juvenil", coopeS3P: "Formación práctica en educación financiera, ahorro responsable, emprendimiento juvenil y administración real de una empresa cooperativa.",
      coopeS4T: "🌱 Reinversión Solidaria en el Colegio", coopeS4P: "Los excedentes obtenidos se reinvierten en apoyos estudiantiles, actividades educativas, bienestar comunitario y mejoras del campus.",
      coopeMemT: "¿Qué implica ser asociado de Coopeconvivir R.L.?", coopeMemP: "Ser asociado significa participar activamente con voz y voto en la Asamblea General bajo el principio democrático de «un asociado, un voto», aportar un capital social simbólico y reembolsable al egresar, disfrutar de beneficios preferenciales en servicios estudiantiles y asumir valores de solidaridad, ayuda mutua y rendición de cuentas.",
      locAddrLbl: "Dirección:", locAddrVal: "400 metros norte de la Iglesia Católica de Mercedes Norte, Heredia (Dirección Regional de Enseñanza Heredia · Circuito 02).",
      locPhoneLbl: "Teléfonos:", locEmailLbl: "Correo oficial MEP:",
      optAdm: "Admisión y Matrícula (7.° / 10.°)", optEsp: "Información de Especialidades Técnicas", optNoc: "Tercer y Cuarto Ciclo (Diversificada Técnica)",
      optCoope: "Coopeconvivir R.L. (Asociados y Servicios)", optNorm: "Normativa y Trámites de Secretaría", optGen: "Consulta General",
      phName: "Ej. María Rodríguez Castro", phEmail: "correo@ejemplo.com", phMsg: "Escribe tu consulta para el CTP Mercedes Norte...",
      svgFounded: "FUNDADO EN 2012", svgYears: "AÑOS", svgHappy: "¡FELIZ ANIVERSARIO!",
      mailReady: "Listo: abriendo tu cliente de correo hacia ctp.mercedes.norte@mep.go.cr.",
      heroPhotoCap: "Entrada y Campus · CTP Mercedes Norte, Heredia",
      lblShield: "Escudo Oficial", lblRosa: "Logo Institucional", lblAniv: "Aniversario",
      stat1: "Fundado el 8 de febrero · Heredia", stat2: "Especialidades Técnico Medio",
      stat3: "Tercer Ciclo y Diversificada Técnica", stat4: "Rampas, Gimnasio y Zonas Verdes",
      galEyebrow: "Recorrido Fotográfico Real · Toca cualquier foto para ampliar",
      galTitle: "Entrada, Gimnasio, Cancha, Aulas y Heredia",
      galSub: "Una planta física contemporánea, funcional y diseñada para el aprendizaje técnico integral: entrada institucional, cancha techada con graderías, auditorio para graduaciones, talleres, laboratorios de cómputo, comedor, plaza verde, rampas y escaleras.",
      tagGym: "Gimnasio, Cancha y Graderías", cardGymT: "Cancha Techada y Gimnasio Multiuso",
      cardGymP: "Amplia cancha techada con graderías para educación física, torneos deportivos, convivencia estudiantil y ceremonias bajo techo todo el año.",
      tagHeredia: "Heredia · Ciudad de las Flores", cardHerediaT: "Orgullo Herediano: Mercedes Norte y El Fortín",
      cardHerediaP: "A 400 metros norte de la Iglesia Católica y el parque de Mercedes Norte, formamos parte viva del patrimonio cultural y educativo del Cantón Central de Heredia.",
      cardHerediaTrad: "🎭 Tradición y Próceres Heredianos: Tierra de los expresidentes Alfredo González Flores y Cleto González Víquez, cuna de mascaradas tradicionales (Barva y Heredia) y música festiva de cimarrona.",
      fAll: "Todas (14)", fGym: "Gimnasio y Auditorio", fCampus: "Entrada, Campus y Aulas", fLabs: "Talleres y Cómputo", fGreen: "Zonas Verdes y Comedor",
      antEyebrow: "Fundado el 8 de febrero de 2012 · Heredia", antTitle: "Antecedentes Institucionales",
      antSub: "Historia verificada de nuestro nacimiento, consolidación arquitectónica y crecimiento académico en Mercedes Norte, Heredia.",
      orgEyebrow: "Estructura Organizativa MEP · Colegio Técnico Profesional", orgTitle: "Organigrama Institucional",
      orgSub: "Organización formal del Colegio Técnico Profesional Mercedes Norte en la Dirección Regional de Enseñanza Heredia (Circuito 02).",
      idEyebrow: "Principios Institucionales", idTitle: "Misión, Visión, Objetivo General y Valores",
      idSub: "Fundamentos pedagógicos y éticos emanados de la Ley Fundamental de Educación de Costa Rica.",
      mTag: "Misión", mTitle: "Misión Oficial",
      mBody: "Somos una Institución Educativa que abarca el III Ciclo y la Educación Diversificada Técnica que, mediante una pedagogía holística, creativa y crítica; busca promover la construcción de un aprendizaje significativo que permita la formación integral de sus estudiantes como futuros profesionales, sobresalientes por sus valores humanos, sus ideas innovadoras y sus aptitudes emprendedoras, todo esto en un marco de sana convivencia en una sociedad cambiante.",
      vTag: "Visión", vTitle: "Visión Institucional",
      vBody: "Ofrecer un servicio educativo de calidad a los jóvenes de la provincia de Heredia, mediante una formación integral, que potencie la realización vocacional de cada persona, para así responder asertivamente a una sociedad en permanente cambio, que demanda gestores de innovación y promotores de una cultura de paz para el mejoramiento de la calidad de vida.",
      oTag: "Objetivo", oTitle: "Objetivo General",
      oBody: "Cumplir con los fines de la Educación Costarricense emanados por la Ley Fundamental de Educación, mediante una formación integral que permita desarrollar ciudadanos que sobresalgan por sus valores, sus ideas innovadoras y sus aptitudes emprendedoras, competentes para enfrentarse al ámbito laboral y la continuación de sus estudios superiores.",
      valTag: "8 Pilares Formativos", valTitle: "Valores Institucionales",
      valSub: "Convivencia respetuosa en las aulas, los talleres, el gimnasio, las prácticas empresariales y la comunidad herediana:",
      espEyebrow: "Oferta Académica y Técnica · MEP", espTitle: "Tercer Ciclo y Cuarto Ciclo — Educación Diversificada Técnica",
      espSub: "Modalidad diurna oficial MEP: Tercer Ciclo (7.°, 8.° y 9.° con Talleres Exploratorios) y Cuarto Ciclo de Educación Diversificada Técnica (10.°, 11.° y 12.°) con siete especialidades de Técnico Medio.",
      newsEyebrow: "Comunicación Oficial · Transparencia MEP", newsTitle: "Noticias, Circulares y Normativa Institucional",
      newsSub: "Avisos oficiales del curso lectivo, circulares para familias, procedimiento de admisión a sétimo año y normativa interna vigente.",
      locEyebrow: "Contacto Directo y GPS", locTitle: "Ubicación GPS, Google Maps y Formulario",
      locSub: "400 metros norte de la Iglesia Católica de Mercedes Norte, Heredia, Costa Rica.",
      formTitle: "✉️ Formulario de Consulta",
      formSub: "Envía tus consultas sobre admisión, Tercer Ciclo, Cuarto Ciclo Diversificada Técnica o trámites directamente al correo oficial MEP.",
      lblName: "Nombre completo", lblEmail: "Correo electrónico", lblSubject: "Asunto", lblMsg: "Mensaje",
      btnSend: "Enviar consulta al correo oficial MEP",
      ftrOrg: "© Colegio Técnico Profesional Mercedes Norte · Fundado en 2012",
      ftrMep: "Ministerio de Educación Pública (MEP) · Gobierno de Costa Rica · Dirección Regional de Enseñanza Heredia · Circuito 02",
      footerCredits: "Acerca de este portal: Diseño y desarrollo institucional realizado por el docente e informático Max Salazar Sánchez (BDS <devs>)."
    },
    en: {
      dre: "Regional Directorate of Education Heredia · Circuit 02",
      brandSub: "Founded in 2012 · Heredia, Costa Rica",
      navInicio: "Home", navGaleria: "Facilities", navAntecedentes: "Background",
      navLogros: "Achievements", navOrg: "Organization Chart", navIdentidad: "Identity", navEspecialidades: "Specialties",
      navNoticias: "News & Circulars", navUbicacion: "Location",
      heroEyebrow: "Public Technical Education · Founded in 2012 · Heredia",
      heroTitle: "Technical excellence, values, and <em>a vocation for the future</em>",
      heroSlogan: "“At CTP Mercedes Norte, we foster quality education for coexistence, work, and life.”",
      heroLead: "A public institution under Costa Rica's Ministry of Public Education (Regional Directorate of Education Heredia · Circuit 02). We educate ethical, bilingual, and innovative technical graduates on a modern, harmonious campus equipped with laboratories, specialized workshops, a covered gymnasium, an auditorium, accessible ramps, and green spaces.",
      ctaCall: "📞 Call the School", ctaAwards: "🏆 Achievements & Awards", ctaNews: "📢 News & Circulars", ctaPhotos: "📸 View Campus & Gym", ctaGo: "Open",
      btnMaps: "🗺️ Google Maps", btnWaze: "🚗 Waze", aboutBtn: "About", btnViewAwards: "🏆 View Achievements & Awards",
      secPill: "10 Rings · TLS 1.3 · Edge DDoS",
      awEyebrow: "Verified Excellence · Students & Faculty", awTitle: "Achievements, Awards & Recognition",
      awSub: "Verified national and international distinctions earned by students and advising faculty of Colegio Técnico Profesional Mercedes Norte in innovation, engineering, athletics, and entrepreneurship.",
      aw1Tag: "🏆 National ExpoTÉCNICA · MEP", aw1Title: "National Podium in STEAM Challenge (3rd Place — WiCare)",
      aw1Body: "The 'WiCare Intelligent Monitoring System' project earned third place nationwide in the STEAM Challenge category of the MEP National ExpoTÉCNICA, reflecting our students' technical mastery and faculty mentorship.",
      aw2Tag: "🥇 Junior Achievement · 'The Company' Champions", aw2Title: "'The Company' Winners & International Forum (BookMart / FIE)",
      aw2Body: "CTP Mercedes Norte won Junior Achievement Costa Rica's 'La Compañía' program this year, building on prior milestones such as student enterprise BookMart (a smart reading-timer bookmark) and qualification for the International Entrepreneurship Forum (FIE).",
      aw3Tag: "⚙️ Technology Challenges · Siemens", aw3Title: "Finalists in Siemens Young Innovation Search",
      aw3Body: "Student teams guided by faculty advisors have advanced to national and regional finals in Siemens challenges (Siemens Young Innovation Search), designing industrial automation solutions using Siemens LOGO! technology.",
      aw4Tag: "🏎️ STEM Innovation · Intel, F1 in Schools & ExpoJOVEN", aw4Title: "Participation in Intel Challenges, F1 in Schools & Technical Fairs",
      aw4Body: "Our seven technical specialties drive engineering, design, and entrepreneurship projects in STEM initiatives including F1 in Schools, Intel Costa Rica-linked pathways, and regional and national ExpoTÉCNICA and ExpoJOVEN fairs.",
      aw5Tag: "🥇 National Olympiads · 1st Place 'Reto Contable'", aw5Title: "National Champions in the 'Reto Contable' Accounting Olympiads",
      aw5Body: "Accounting students and advising faculty from CTP Mercedes Norte captured first place nationwide in the 'Reto Contable' National Olympiads, affirming our academic excellence across Heredia and Costa Rica.",
      aw6Tag: "🎓 Academic Excellence · National Baccalaureate & Universities", aw6Title: "Top National Baccalaureate Performance & University Admissions", aw6Body: "CTP Mercedes Norte maintains a strong standing in National Baccalaureate scores and graduation rates, empowering graduates to gain admission to Costa Rica's leading public and private universities (UCR, TEC, UNA, and UTN).",
      normCardTag: "Institutional Policy · ctpmn.org", normCardTitle: "Internal Regulations 2026",
      normCardBody: "Official internal handbook of CTP Mercedes Norte covering campus coexistence, official burgundy uniform guidelines, and student rights and duties.",
      btnNormPdf: "📄 Download Internal Regulations (PDF)",
      reacTag: "National MEP Framework · Separate Section", reacTitle: "REAC · Regulation on Learning Assessment & Conduct",
      reacBody: "National Ministry of Public Education (MEP) regulation governing academic evaluation, grading components, make-up exams, promotion, and student conduct assessment—maintained distinctly from internal campus regulations.",
      btnReacInfo: "⚖️ Consult REAC with Evaluation Committee",
      admDocTag: "Official Documentation · ctpmn.org", admDocTitle: "7th Grade Admissions 2026–2027 & Forms",
      admDocBody: "Updated official seventh-grade admissions procedure, document requirements, 2026–2027 school-year notices, and direct Secretariat assistance.",
      btnAdmPdf: "📋 Download 7th Grade Admissions (PDF)",
      circBoardTag: "Official Circulars · DREH · Circuit 02", circBoardTitle: "Recent Official Circulars Board",
      circBoardSub: "Centralized registry of the latest official directives from the School Administration (request certified copies directly from the Secretariat or official MEP email).",
      circColCode: "Directive / Code", circColDesc: "Official Description", circColDate: "Date",
      btnReqCirc: "✉️ Request Copy from Secretariat",
      awCreditTag: "Tribute to our Educational Community", awCreditTitle: "Shared Honor: Pioneering Students & Advising Faculty",
      awCreditBody: "Every award and qualification in national and international competitions belongs to the students innovating in our laboratories and the advising teachers and technical coordinators who mentor every project with dedication and excellence.",
      coopeTag: "Multi-Service Student Cooperative", coopeIntro: "Official student cooperative of CTP Mercedes Norte, democratically led by students under Costa Rican school cooperativism principles (MEP · INFOCOOP).",
      coopeCta: "🤝 Inquire & Join Coopeconvivir", coopeMisT: "Coopeconvivir R.L. Mission", coopeMisP: "Respond to every student member's needs by delivering quality services with speed, transparency, and efficiency on campus.",
      coopeVisT: "Coopeconvivir R.L. Vision", coopeVisP: "Consolidate as a trustworthy, entrepreneurial student organization advancing the well-being of its members and the entire CTP Mercedes Norte community.",
      coopeS1T: "🍽️ Campus Café & Student Nutrition", coopeS1P: "Management of campus food services, orderly meal ticket sales, and transparent student balance tracking throughout the school day.",
      coopeS2T: "📐 Stationery, Supplies & Workshop Gear", coopeS2P: "Timely access to educational supplies, stationery, institutional items, and technical workshop materials at fair cooperative prices.",
      coopeS3T: "💡 Savings, Financial Literacy & Youth Leadership", coopeS3P: "Hands-on training in personal finance, responsible saving, youth entrepreneurship, and real cooperative enterprise governance.",
      coopeS4T: "🌱 Solidarity Reinvestment on Campus", coopeS4P: "Generated surpluses are reinvested into student support, educational initiatives, community welfare, and campus enhancements.",
      coopeMemT: "What does becoming a member of Coopeconvivir R.L. entail?", coopeMemP: "Membership means participating actively with voice and vote in the General Assembly under the democratic principle of 'one member, one vote,' contributing a modest refundable share capital, accessing preferred student services, and practicing solidarity, mutual aid, and accountability.",
      locAddrLbl: "Address:", locAddrVal: "400 meters north of the Catholic Church of Mercedes Norte, Heredia (Regional Directorate of Education Heredia · Circuit 02).",
      locPhoneLbl: "Telephones:", locEmailLbl: "Official MEP Email:",
      optAdm: "Admissions & Enrollment (7th / 10th Grade)", optEsp: "Technical Specialties Information", optNoc: "III & IV Cycle (Technical Diversified Education)",
      optCoope: "Coopeconvivir R.L. (Members & Services)", optNorm: "Regulations & Secretariat Procedures", optGen: "General Inquiry",
      phName: "e.g. Maria Rodriguez Castro", phEmail: "email@example.com", phMsg: "Write your inquiry for CTP Mercedes Norte...",
      svgFounded: "FOUNDED IN 2012", svgYears: "YEARS", svgHappy: "HAPPY ANNIVERSARY!",
      mailReady: "Ready: opening your email app addressed to ctp.mercedes.norte@mep.go.cr.",
      heroPhotoCap: "Main Entrance & Campus · CTP Mercedes Norte, Heredia",
      lblShield: "Official Crest", lblRosa: "Institutional Logo", lblAniv: "Anniversary",
      stat1: "Founded February 8 · Heredia", stat2: "Technical High School Programs",
      stat3: "III Cycle & Technical Upper Secondary", stat4: "Ramps, Covered Gym & Green Areas",
      galEyebrow: "Authentic Campus Photography · Select any photograph to enlarge",
      galTitle: "Main Entrance, Gymnasium, Courts, Classrooms & Heredia",
      galSub: "A contemporary, functional architectural campus designed for comprehensive technical learning: main entrance, covered court with bleachers, graduation auditorium, technical workshops, computer laboratories, dining hall, green plaza, accessible ramps, and stairways.",
      tagGym: "Gymnasium, Court & Bleachers", cardGymT: "Covered Multi-Sport Gymnasium",
      cardGymP: "A spacious covered sports court with tiered bleachers dedicated to physical education, athletic tournaments, student life, and year-round ceremonies.",
      tagHeredia: "Heredia · City of Flowers", cardHerediaT: "Heredia Heritage: Mercedes Norte and El Fortín",
      cardHerediaP: "Located 400 meters north of the Catholic Church and park of Mercedes Norte, we are a living part of the cultural and educational heritage of Heredia.",
      cardHerediaTrad: "🎭 Heredia Heritage & Former Presidents: Birthplace of Costa Rican Presidents Alfredo González Flores and Cleto González Víquez, cradle of traditional masquerades (Barva and Heredia) and festive cimarrona bands.",
      fAll: "All (14)", fGym: "Gymnasium & Auditorium", fCampus: "Entrance, Campus & Classrooms", fLabs: "Workshops & Computing", fGreen: "Green Spaces & Dining",
      antEyebrow: "Founded February 8, 2012 · Heredia", antTitle: "Institutional Background",
      antSub: "A verified chronicle of our founding, architectural consolidation, and academic growth in Mercedes Norte, Heredia.",
      orgEyebrow: "MEP Organizational Framework · Technical High School", orgTitle: "Institutional Organization Chart",
      orgSub: "Formal institutional governance of Colegio Técnico Profesional Mercedes Norte within the Regional Directorate of Education Heredia (Circuit 02).",
      idEyebrow: "Institutional Principles", idTitle: "Mission, Vision, General Objective & Values",
      idSub: "Pedagogical and ethical foundations enshrined in the Fundamental Law of Education of Costa Rica.",
      mTag: "Mission", mTitle: "Official Mission",
      mBody: "We are an educational institution encompassing Lower Secondary (III Cycle) and Technical Upper Secondary Education which, through a holistic, creative, and critical pedagogy, fosters meaningful learning for the comprehensive formation of students as future professionals distinguished by human values, innovative ideas, and entrepreneurial aptitudes within a framework of harmonious coexistence in an ever-changing society.",
      vTag: "Vision", vTitle: "Institutional Vision",
      vBody: "To deliver quality educational services to the youth of the province of Heredia through comprehensive training that strengthens each individual's vocational fulfillment, enabling them to respond assertively to a continually evolving society that calls for drivers of innovation and advocates of a culture of peace for a higher quality of life.",
      oTag: "Objective", oTitle: "General Objective",
      oBody: "To fulfill the aims of Costa Rican education established by the Fundamental Law of Education through holistic formation that nurtures citizens distinguished by their values, innovative thinking, and entrepreneurial capabilities, fully prepared to enter the workforce and pursue higher education.",
      valTag: "8 Core Pillars", valTitle: "Institutional Values",
      valSub: "Respectful coexistence across classrooms, workshops, athletic facilities, corporate internships, and the community of Heredia:",
      espEyebrow: "Academic & Technical Offerings · MEP", espTitle: "Lower Secondary (III Cycle) & Technical Upper Secondary (IV Cycle)",
      espSub: "Official MEP daytime modality: III Cycle (Grades 7–9 with Exploratory Workshops) and IV Cycle Technical Diversified Education (Grades 10–12) offering seven Technical High School specialties.",
      newsEyebrow: "Official Communication · MEP Transparency", newsTitle: "News, Circulars & Institutional Regulations",
      newsSub: "Official school-year announcements, family circulars, seventh-grade admissions procedures, and current internal regulations.",
      locEyebrow: "Direct Contact & GPS", locTitle: "GPS Location, Google Maps & Contact Form",
      locSub: "400 meters north of the Catholic Church of Mercedes Norte, Heredia, Costa Rica.",
      formTitle: "✉️ Institutional Inquiry Form",
      formSub: "Submit questions regarding admissions, III Cycle, IV Cycle Technical Education, or administrative procedures directly to our official MEP email.",
      lblName: "Full name", lblEmail: "Email address", lblSubject: "Subject", lblMsg: "Message",
      btnSend: "Send inquiry to official MEP email",
      ftrOrg: "© Colegio Técnico Profesional Mercedes Norte · Founded in 2012",
      ftrMep: "Ministry of Public Education (MEP) · Government of Costa Rica · Regional Directorate of Education Heredia · Circuit 02",
      footerCredits: "About this portal: Institutional web design and development by educator and IT specialist Max Salazar Sánchez (BDS <devs>)."
    },
    fr: {
      dre: "Direction Régionale d'Enseignement Heredia · Circuit 02",
      brandSub: "Fondé en 2012 · Heredia, Costa Rica",
      navInicio: "Accueil", navGaleria: "Installations", navAntecedentes: "Antécédents",
      navLogros: "Palmarès", navOrg: "Organigramme", navIdentidad: "Identité", navEspecialidades: "Spécialités",
      navNoticias: "Actualités et Circulaires", navUbicacion: "Localisation",
      heroEyebrow: "Enseignement Technique Public · Fondé en 2012 · Heredia",
      heroTitle: "Excellence technique, valeurs et <em>vocation d'avenir</em>",
      heroSlogan: "« Au CTP Mercedes Norte, nous promouvons une éducation de qualité pour le vivre-ensemble, le travail et la vie. »",
      heroLead: "Établissement public relevant du Ministère de l'Éducation Publique du Costa Rica (Direction Régionale d'Enseignement Heredia · Circuit 02). Nous formons des techniciens éthiques, bilingues et novateurs sur un campus contemporain doté de laboratoires, d'ateliers spécialisés, d'un gymnase couvert, d'un auditorium, de rampes accessibles et d'espaces verts.",
      ctaCall: "📞 Appeler l'Établissement", ctaAwards: "🏆 Palmarès et Prix", ctaNews: "📢 Actualités et Circulaires", ctaPhotos: "📸 Découvrir le Campus", ctaGo: "Accéder à",
      btnMaps: "🗺️ Google Maps", btnWaze: "🚗 Waze", aboutBtn: "À propos", btnViewAwards: "🏆 Voir le Palmarès",
      secPill: "10 Anneaux · TLS 1.3 · DDoS Edge",
      awEyebrow: "Excellence Vérifiée · Élèves et Enseignants", awTitle: "Palmarès, Prix et Distinctions",
      awSub: "Distinctions vérifiées remportées par nos élèves et leurs enseignants tuteurs en innovation, ingénierie, sport et entrepreneuriat.",
      aw1Tag: "🏆 ExpoTÉCNICA Nationale · MEP", aw1Title: "Podium National Défi STEAM (3e Place — WiCare)",
      aw1Body: "Le projet « Système de Surveillance Intelligent WiCare » a décroché la 3e place nationale en catégorie Défi STEAM à l'ExpoTÉCNICA du MEP.",
      aw2Tag: "🥇 Junior Achievement · Champions « La Compañía »", aw2Title: "Lauréats de « La Compañía » et Forum International (BookMart / FIE)",
      aw2Body: "Le CTP Mercedes Norte a remporté le programme « La Compañía » de Junior Achievement cette année, prolongeant des succès tels que la micro-entreprise BookMart et la qualification au FIE.",
      aw3Tag: "⚙️ Défis Technologiques · Siemens", aw3Title: "Finalistes du Siemens Young Innovation Search",
      aw3Body: "Des équipes d'élèves et d'enseignants se sont hissées en finale nationale et régionale avec des solutions d'automatisation Siemens LOGO!.",
      aw4Tag: "🏎️ Innovation STEM · Intel, F1 in Schools et ExpoJOVEN", aw4Title: "Participation aux Défis Intel, F1 in Schools et Foires Techniques",
      aw4Body: "Nos sept spécialités mènent des projets STEM en ingénierie, design et entrepreneuriat dans F1 in Schools, les parcours liés à Intel Costa Rica, ExpoTÉCNICA et ExpoJOVEN.",
      aw5Tag: "🥇 Olympiades Nationales · 1re Place « Reto Contable »", aw5Title: "Champions Nationaux aux Olympiades « Reto Contable »",
      aw5Body: "Nos élèves et enseignants de comptabilité ont remporté la première place nationale aux Olympiades « Reto Contable ».",
      aw6Tag: "🎓 Excellence Académique · Baccalauréat et Universités", aw6Title: "Haut Rendement au Baccalauréat et Admissions Universitaires", aw6Body: "Le CTP Mercedes Norte se distingue par ses excellents résultats nationaux au baccalauréat et l'admission de ses diplômés dans les grandes universités (UCR, TEC, UNA, UTN).",
      normCardTag: "Règlement Interne · ctpmn.org", normCardTitle: "Règlement Intérieur 2026",
      normCardBody: "Règlement propre au CTP Mercedes Norte : vivre-ensemble, port de l'uniforme bordeaux, droits et devoirs sur le campus.",
      btnNormPdf: "📄 Télécharger le Règlement Interne (PDF)",
      reacTag: "Cadre National MEP · Section Distincte", reacTitle: "REAC · Règlement d'Évaluation des Apprentissages et de la Conduite",
      reacBody: "Règlement national du MEP régissant l'évaluation académique, les examens de rattrapage, la promotion et la conduite, distinct du règlement intérieur.",
      btnReacInfo: "⚖️ Consulter le Comité d'Évaluation (REAC)",
      admDocTag: "Documentation Officielle · ctpmn.org", admDocTitle: "Admission 7e Année 2026–2027",
      admDocBody: "Procédure officielle d'admission en 7e année, pièces requises et démarches administratives au Secrétariat.",
      btnAdmPdf: "📋 Télécharger Admission 7e (PDF)",
      circBoardTag: "Circulaires Officielles · DREH · Circuit 02", circBoardTitle: "Tableau des Circulaires Officielles Récentes",
      circBoardSub: "Registre centralisé des dernières circulaires de la Direction (demandez une copie au Secrétariat).",
      circColCode: "Code Officiel", circColDesc: "Description Officielle", circColDate: "Date",
      btnReqCirc: "✉️ Demander au Secrétariat",
      awCreditTag: "Hommage à notre Communauté", awCreditTitle: "Mérite partagé : Élèves Protagonistes et Enseignants Tuteurs",
      awCreditBody: "Chaque récompense appartient aux élèves qui innovent dans nos laboratoires ainsi qu'aux enseignants conseillers qui les guident avec rigueur et dévouement.",
      coopeTag: "Coopérative Étudiante Multiservices", coopeIntro: "Coopérative étudiante officielle du CTP Mercedes Norte, gérée démocratiquement par les élèves selon les principes du coopératisme scolaire (MEP · INFOCOOP).",
      coopeCta: "🤝 Renseignements et Adhésion", coopeMisT: "Mission de Coopeconvivir R.L.", coopeMisP: "Répondre aux besoins de chaque élève membre avec des services de qualité, rapides et transparents.",
      coopeVisT: "Vision de Coopeconvivir R.L.", coopeVisP: "S'affirmer comme une organisation étudiante fiable et entreprenante au service de toute la communauté éducative.",
      coopeS1T: "🍽️ Cafétéria et Alimentation Scolaire", coopeS1P: "Gestion de la cafétéria, vente de tickets et suivi clair des soldes étudiants.",
      coopeS2T: "📐 Papeterie et Fournitures Techniques", coopeS2P: "Accès rapide aux fournitures scolaires, articles institutionnels et matériel d'atelier à tarifs solidaires.",
      coopeS3T: "💡 Épargne, Finance et Leadership", coopeS3P: "Formation concrète à l'éducation financière, à l'épargne et à la gestion coopérative.",
      coopeS4T: "🌱 Réinvestissement Solidaire", coopeS4P: "Les excédents sont réinvestis dans l'aide étudiante et l'amélioration du campus.",
      coopeMemT: "Qu'implique le statut de membre de Coopeconvivir R.L. ?", coopeMemP: "Participer avec voix et vote à l'Assemblée Générale (« un membre, une voix »), apporter un capital social symbolique remboursable, accéder aux services préférentiels et incarner la solidarité.",
      locAddrLbl: "Adresse :", locAddrVal: "400 mètres au nord de l'Église Catholique de Mercedes Norte, Heredia (Direction Régionale d'Enseignement Heredia · Circuit 02).",
      locPhoneLbl: "Téléphones :", locEmailLbl: "Courriel officiel MEP :",
      optAdm: "Admissions et Inscriptions (7e / 10e)", optEsp: "Spécialités Techniques", optNoc: "IIIe et IVe Cycle (Enseignement Technique)",
      optCoope: "Coopeconvivir R.L. (Membres et Services)", optNorm: "Règlement et Secrétariat", optGen: "Demande Générale",
      phName: "Ex. Marie Dupont", phEmail: "courriel@exemple.com", phMsg: "Rédigez votre demande pour le CTP Mercedes Norte...",
      svgFounded: "FONDÉ EN 2012", svgYears: "ANS", svgHappy: "JOYEUX ANNIVERSAIRE !",
      mailReady: "Prêt : ouverture de votre messagerie vers ctp.mercedes.norte@mep.go.cr.",
      heroPhotoCap: "Entrée principale et Campus · CTP Mercedes Norte, Heredia",
      lblShield: "Blason Officiel", lblRosa: "Logo Institutionnel", lblAniv: "Anniversaire",
      stat1: "Fondé le 8 février · Heredia", stat2: "Spécialités Techniques",
      stat3: "IIIe Cycle et IVe Cycle Technique", stat4: "Rampes, Gymnase et Espaces Verts",
      galEyebrow: "Photographies Officielles du Campus · Cliquez pour agrandir",
      galTitle: "Entrée, Gymnase, Salles de Classe et Heredia",
      galSub: "Une infrastructure contemporaine et fonctionnelle dédiée à la formation technique intégrale : entrée officielle, terrain couvert avec gradins, auditorium, ateliers, laboratoires informatiques, réfectoire, esplanade verte et rampes d'accessibilité.",
      tagGym: "Gymnase, Terrain et Gradins", cardGymT: "Gymnase Multisports Couvert",
      cardGymP: "Vaste terrain couvert muni de gradins destiné à l'éducation physique, aux tournois scolaires et aux cérémonies officielles.",
      tagHeredia: "Heredia · Ville des Fleurs", cardHerediaT: "Patrimoine d'Heredia : Mercedes Norte et El Fortín",
      cardHerediaP: "Situé à 400 mètres au nord de l'église catholique et du parc de Mercedes Norte, notre établissement s'inscrit dans le patrimoine éducatif d'Heredia.",
      cardHerediaTrad: "🎭 Traditions et Figures d'Heredia : Terre des anciens présidents Alfredo González Flores et Cleto González Víquez, berceau des mascarades traditionnelles (Barva et Heredia) et de la musique festive de cimarrona.",
      fAll: "Toutes (14)", fGym: "Gymnase et Auditorium", fCampus: "Entrée, Campus et Salles", fLabs: "Ateliers et Informatique", fGreen: "Espaces Verts et Réfectoire",
      antEyebrow: "Fondé le 8 février 2012 · Heredia", antTitle: "Antécédents Institutionnels",
      antSub: "Chronique vérifiée de notre fondation, de l'édification de notre campus et de notre essor académique à Mercedes Norte, Heredia.",
      orgEyebrow: "Structure Institutionnelle MEP · Lycée Technique Professionnel", orgTitle: "Organigramme Institutionnel",
      orgSub: "Organisation officielle du Colegio Técnico Profesional Mercedes Norte au sein de la Direction Régionale d'Enseignement Heredia (Circuit 02).",
      idEyebrow: "Principes Fondateurs", idTitle: "Mission, Vision, Objectif Général et Valeurs",
      idSub: "Fondements pédagogiques et éthiques consacrés par la Loi Fondamentale de l'Éducation du Costa Rica.",
      mTag: "Mission", mTitle: "Mission Officielle",
      mBody: "Nous sommes un établissement d'enseignement couvrant le IIIe Cycle et l'Enseignement Diversifié Technique qui, par une pédagogie holistique, créative et critique, vise à promouvoir un apprentissage significatif permettant la formation intégrale de ses élèves en tant que futurs professionnels, remarquables par leurs valeurs humaines, leurs idées novatrices et leurs aptitudes entrepreneuriales.",
      vTag: "Vision", vTitle: "Vision Institutionnelle",
      vBody: "Offrir un service éducatif d'excellence aux jeunes de la province d'Heredia par une formation intégrale favorisant l'épanouissement vocationnel et la culture de paix.",
      oTag: "Objectif", oTitle: "Objectif Général",
      oBody: "Répondre aux finalités de l'éducation costaricienne énoncées par la Loi Fondamentale de l'Éducation, au moyen d'une formation intégrale préparant des citoyens aptes au monde professionnel et aux études supérieures.",
      valTag: "8 Piliers Éducatifs", valTitle: "Valeurs Institutionnelles",
      valSub: "Un vivre-ensemble respectueux dans les salles de classe, les ateliers, le gymnase et la vie communautaire :",
      espEyebrow: "Offre Académique et Technique · MEP", espTitle: "IIIe Cycle et IVe Cycle — Enseignement Diversifié Technique",
      espSub: "Modalité de jour MEP : IIIe Cycle (7e à 9e avec ateliers exploratoires) et IVe Cycle d'Enseignement Diversifié Technique (10e à 12e) avec sept spécialités.",
      newsEyebrow: "Communication Officielle · Transparence MEP", newsTitle: "Actualités, Circulaires et Règlement Intérieur",
      newsSub: "Communiqués officiels de l'année scolaire, circulaires aux familles, admission en 7e année et règlement intérieur 2026.",
      locEyebrow: "Contact Direct et GPS", locTitle: "Localisation GPS, Google Maps et Formulaire",
      locSub: "400 mètres au nord de l'Église Catholique de Mercedes Norte, Heredia, Costa Rica.",
      formTitle: "✉️ Formulaire de Renseignements",
      formSub: "Adressez vos demandes concernant les admissions, le IIIe et IVe Cycle Technique ou le secrétariat au courriel officiel du MEP.",
      lblName: "Nom complet", lblEmail: "Adresse électronique", lblSubject: "Objet", lblMsg: "Message",
      btnSend: "Envoyer au courriel officiel du MEP",
      ftrOrg: "© Colegio Técnico Profesional Mercedes Norte · Fondé en 2012",
      ftrMep: "Ministère de l'Éducation Publique (MEP) · Gouvernement du Costa Rica · Direction Régionale d'Enseignement Heredia · Circuit 02",
      footerCredits: "À propos de ce portail : Conception et développement institutionnels réalisés par l'enseignant et informaticien Max Salazar Sánchez (BDS <devs>)."
    },
    pt: {
      dre: "Direção Regional de Ensino Heredia · Circuito 02",
      brandSub: "Fundado em 2012 · Heredia, Costa Rica",
      navInicio: "Início", navGaleria: "Instalações", navAntecedentes: "Antecedentes",
      navLogros: "Conquistas", navOrg: "Organograma Institucional", navIdentidad: "Identidade", navEspecialidades: "Especialidades",
      navNoticias: "Notícias e Circulares", navUbicacion: "Localização",
      heroEyebrow: "Educação Técnica Pública · Fundado em 2012 · Heredia",
      heroTitle: "Excelência técnica, valores e <em>vocação de futuro</em>",
      heroSlogan: "«No CTP Mercedes Norte promovemos educação de qualidade para a convivência, o trabalho e a vida.»",
      heroLead: "Instituição pública do Ministério da Educação Pública da Costa Rica (Direção Regional de Ensino Heredia · Circuito 02). Formamos técnicos médios éticos, bilíngues e inovadores em um campus moderno e harmônico.",
      ctaCall: "📞 Ligar para o Colégio", ctaAwards: "🏆 Conquistas e Prêmios", ctaNews: "📢 Notícias e Circulares", ctaPhotos: "📸 Ver Campus e Ginásio", ctaGo: "Acessar",
      btnMaps: "🗺️ Google Maps", btnWaze: "🚗 Waze", aboutBtn: "Sobre", btnViewAwards: "🏆 Ver Conquistas e Prêmios",
      secPill: "10 Anéis · TLS 1.3 · DDoS Edge",
      awEyebrow: "Excelência Comprovada · Estudantes e Docentes", awTitle: "Conquistas, Prêmios e Reconhecimentos",
      awSub: "Distinções verificadas conquistadas por estudantes e professores orientadores do CTP Mercedes Norte em inovação, engenharia, esporte e empreendedorismo.",
      aw1Tag: "🏆 ExpoTÉCNICA Nacional · MEP", aw1Title: "Pódio Nacional no Desafio STEAM (3.º Lugar — WiCare)",
      aw1Body: "O projeto «Sistema de Monitoramento Inteligente WiCare» conquistou o terceiro lugar nacional na categoria Desafio STEAM da ExpoTÉCNICA do MEP.",
      aw2Tag: "🥇 Junior Achievement · Campeões «La Compañía»", aw2Title: "Vencedores de «La Compañía» e Fórum Internacional (BookMart / FIE)",
      aw2Body: "O CTP Mercedes Norte sagrou-se vencedor do programa «La Compañía» da Junior Achievement este ano, somando-se a marcos como a microempresa BookMart e classificação ao FIE.",
      aw3Tag: "⚙️ Desafios Tecnológicos · Siemens", aw3Title: "Finalistas no Siemens Young Innovation Search",
      aw3Body: "Equipes estudantis e professores tutores chegaram às finais nacionais e regionais com soluções de automação industrial Siemens LOGO!.",
      aw4Tag: "🏎️ Inovação STEM · Intel, F1 in Schools e ExpoJOVEN", aw4Title: "Participação em Desafios Intel, F1 in Schools e Feiras Técnicas",
      aw4Body: "Nossas sete especialidades promovem projetos de engenharia e empreendedorismo em iniciativas como F1 in Schools, parcerias ligadas à Intel Costa Rica, ExpoTÉCNICA e ExpoJOVEN.",
      aw5Tag: "🥇 Olimpíadas Nacionais · 1.º Lugar «Reto Contable»", aw5Title: "Campeões Nacionais nas Olimpíadas «Reto Contable»",
      aw5Body: "Estudantes e docentes de Contabilidade conquistaram o primeiro lugar nacional nas Olimpíadas «Reto Contable».",
      aw6Tag: "🎓 Excelência Acadêmica · Ensino Médio e Universidades", aw6Title: "Alto Desempenho Nacional e Admissão Universitária", aw6Body: "O CTP Mercedes Norte destaca-se pelas notas no exame nacional e pelo ingresso de seus formandos nas principais universidades públicas e privadas (UCR, TEC, UNA e UTN).",
      normCardTag: "Normativa Institucional · ctpmn.org", normCardTitle: "Normativa Interna 2026",
      normCardBody: "Regimento próprio do CTP Mercedes Norte: convivência escolar, uso do uniforme cor vinho, deveres e direitos no campus.",
      btnNormPdf: "📄 Baixar Normativa Interna (PDF)",
      reacTag: "Normativa Nacional MEP · Seção Separada", reacTitle: "REAC · Regulamento de Avaliação das Aprendizagens e da Conduta",
      reacBody: "Norma nacional do MEP que regulamenta avaliação acadêmica, provas de recuperação, promoção e conduta estudantil, separada da normativa interna.",
      btnReacInfo: "⚖️ Consultar REAC no Comitê de Avaliação",
      admDocTag: "Documentação Oficial · ctpmn.org", admDocTitle: "Admissão 7.º Ano 2026–2027",
      admDocBody: "Procedimento oficial de ingresso no 7.º ano, requisitos documentais e atendimento na Secretaria.",
      btnAdmPdf: "📋 Baixar Admissão 7.º Ano (PDF)",
      circBoardTag: "Circulares Oficiais · DREH · Circuito 02", circBoardTitle: "Quadro de Circulares Oficiais Recentes",
      circBoardSub: "Registro centralizado das últimas circulares da Direção (solicite cópia na Secretaria).",
      circColCode: "Código Oficial", circColDesc: "Descrição Oficial", circColDate: "Data",
      btnReqCirc: "✉️ Solicitar na Secretaria",
      awCreditTag: "Homenagem à Comunidade Educativa", awCreditTitle: "Mérito compartilhado: Estudantes Protagonistas e Docentes Tutores",
      awCreditBody: "Cada conquista pertence aos estudantes que inovam em nossos laboratórios e aos docentes orientadores que acompanham cada projeto com dedicação.",
      coopeTag: "Cooperativa Estudantil de Serviços Múltiplos", coopeIntro: "Cooperativa estudantil oficial do CTP Mercedes Norte, gerida democraticamente pelos estudantes sob os princípios do cooperativismo escolar (MEP · INFOCOOP).",
      coopeCta: "🤝 Consultar e Associar-se", coopeMisT: "Missão da Coopeconvivir R.L.", coopeMisP: "Atender às necessidades de cada estudante associado com serviços de qualidade, agilidade e transparência.",
      coopeVisT: "Visão da Coopeconvivir R.L.", coopeVisP: "Consolidar-se como entidade estudantil confiável e empreendedora em benefício de seus associados e de todo o colégio.",
      coopeS1T: "🍽️ Cantina e Alimentação Estudantil", coopeS1P: "Gestão da cantina escolar, venda de tíquetes e controle transparente de saldos estudantis.",
      coopeS2T: "📐 Papelaria e Materiais Técnicos", coopeS2P: "Fornecimento de materiais didáticos, artigos institucionais e itens de oficina a preços solidários.",
      coopeS3T: "💡 Poupança, Finanças e Liderança", coopeS3P: "Formação prática em educação financeira, empreendedorismo jovem e gestão cooperativa.",
      coopeS4T: "🌱 Reinvestimento Solidário", coopeS4P: "Os excedentes retornam à comunidade em apoios estudantis e melhorias no campus.",
      coopeMemT: "O que implica ser associado da Coopeconvivir R.L.?", coopeMemP: "Participar com voz e voto na Assembleia Geral («um associado, um voto»), contribuir com capital social simbólico reembolsável, usufruir de benefícios preferenciais e praticar solidariedade.",
      locAddrLbl: "Endereço:", locAddrVal: "400 metros ao norte da Igreja Católica de Mercedes Norte, Heredia (Direção Regional de Ensino Heredia · Circuito 02).",
      locPhoneLbl: "Telefones:", locEmailLbl: "E-mail oficial MEP:",
      optAdm: "Admissão e Matrícula (7.º / 10.º)", optEsp: "Especialidades Técnicas", optNoc: "III e IV Ciclo (Educação Diversificada Técnica)",
      optCoope: "Coopeconvivir R.L. (Associados e Serviços)", optNorm: "Normativa e Secretaria", optGen: "Consulta Geral",
      phName: "Ex. Maria Silva", phEmail: "email@exemplo.com", phMsg: "Escreva sua mensagem para o CTP Mercedes Norte...",
      svgFounded: "FUNDADO EM 2012", svgYears: "ANOS", svgHappy: "FELIZ ANIVERSÁRIO!",
      mailReady: "Pronto: abrindo seu cliente de e-mail para ctp.mercedes.norte@mep.go.cr.",
      heroPhotoCap: "Entrada e Campus · CTP Mercedes Norte, Heredia",
      lblShield: "Brasão Oficial", lblRosa: "Logo Institucional", lblAniv: "Aniversário",
      stat1: "Fundado em 8 de fevereiro · Heredia", stat2: "Especialidades Técnicas",
      stat3: "III Ciclo e IV Ciclo Técnico", stat4: "Rampas, Ginásio e Áreas Verdes",
      galEyebrow: "Acervo Fotográfico Real · Toque em qualquer foto para ampliar",
      galTitle: "Entrada, Ginásio, Quadra, Salas e Heredia",
      galSub: "Estrutura arquitetônica contemporânea e funcional concebida para a aprendizagem técnica integral.",
      tagGym: "Ginásio, Quadra e Arquibancadas", cardGymT: "Ginásio Poliesportivo Coberto",
      cardGymP: "Ampla quadra coberta com arquibancadas dedicada à educação física, a torneios estudantis e a solenidades.",
      tagHeredia: "Heredia · Cidade das Flores", cardHerediaT: "Orgulho Herediano: Mercedes Norte e El Fortín",
      cardHerediaP: "A 400 metros ao norte da Igreja Católica de Mercedes Norte, integramos o patrimônio cultural e educacional de Heredia.",
      cardHerediaTrad: "🎭 Tradição e Líderes de Heredia: Terra dos ex-presidentes Alfredo González Flores e Cleto González Víquez, berço das tradicionais mascaradas (Barva e Heredia) e da música festiva de cimarrona.",
      fAll: "Todas (14)", fGym: "Ginásio e Auditório", fCampus: "Entrada, Campus e Salas", fLabs: "Oficinas e Informática", fGreen: "Áreas Verdes e Refeitório",
      antEyebrow: "Fundado em 8 de fevereiro de 2012 · Heredia", antTitle: "Antecedentes Institucionais",
      antSub: "Registro oficial da nossa fundação, consolidação estrutural e crescimento acadêmico em Mercedes Norte, Heredia.",
      orgEyebrow: "Estrutura Organizacional MEP · Colégio Técnico Profissional", orgTitle: "Organograma Institucional",
      orgSub: "Organização formal na Direção Regional de Ensino Heredia (Circuito 02).",
      idEyebrow: "Princípios Institucionais", idTitle: "Missão, Visão, Objetivo Geral e Valores",
      idSub: "Fundamentos pedagógicos e éticos consagrados pela Lei Fundamental de Educação da Costa Rica.",
      mTag: "Missão", mTitle: "Missão Oficial",
      mBody: "Somos uma instituição educativa que abrange o III Ciclo e a Educação Diversificada Técnica e que promove aprendizagem significativa voltada à formação integral de profissionais éticos, inovadores e empreendedores.",
      vTag: "Visão", vTitle: "Visão Institucional",
      vBody: "Oferecer um serviço educativo de excelência aos jovens da província de Heredia que potencialize a realização vocacional e promova uma cultura de paz.",
      oTag: "Objetivo", oTitle: "Objetivo Geral",
      oBody: "Cumprir os fins da educação costarriquenha formando cidadãos preparados para o mercado de trabalho e a continuidade no ensino superior.",
      valTag: "8 Pilares Formativos", valTitle: "Valores Institucionais",
      valSub: "Convivência respeitosa nas salas de aula, nas oficinas, no ginásio e na comunidade herediana:",
      espEyebrow: "Oferta Acadêmica e Técnica · MEP", espTitle: "Terceiro Ciclo e Quarto Ciclo — Educação Diversificada Técnica",
      espSub: "Modalidade diurna oficial MEP: III Ciclo (7.º ao 9.º ano com Oficinas Exploratórias) e IV Ciclo de Educação Diversificada Técnica (10.º ao 12.º ano) com sete especialidades.",
      newsEyebrow: "Comunicação Oficial · Transparência MEP", newsTitle: "Notícias, Circulares e Normativa Institucional",
      newsSub: "Comunicados oficiais do ano letivo, circulares às famílias, admissão ao 7.º ano e regimento interno 2026.",
      locEyebrow: "Contato Direto e GPS", locTitle: "Localização GPS, Google Maps e Formulário",
      locSub: "400 metros ao norte da Igreja Católica de Mercedes Norte, Heredia, Costa Rica.",
      formTitle: "✉️ Formulário de Consulta",
      formSub: "Envie suas solicitações diretamente ao e-mail oficial do MEP.",
      lblName: "Nome completo", lblEmail: "Endereço de e-mail", lblSubject: "Assunto", lblMsg: "Mensagem",
      btnSend: "Enviar consulta ao e-mail oficial do MEP",
      ftrOrg: "© Colegio Técnico Profesional Mercedes Norte · Fundado em 2012",
      ftrMep: "Ministério da Educação Pública (MEP) · Governo da Costa Rica · Direção Regional de Ensino Heredia · Circuito 02",
      footerCredits: "Sobre este portal: Design e desenvolvimento institucional realizados pelo docente e informático Max Salazar Sánchez (BDS <devs>)."
    },
    de: {
      dre: "Regionale Bildungsdirektion Heredia · Bezirk 02",
      brandSub: "Gegründet 2012 · Heredia, Costa Rica",
      navInicio: "Startseite", navGaleria: "Campus", navAntecedentes: "Geschichte",
      navLogros: "Auszeichnungen", navOrg: "Organigramm", navIdentidad: "Identität", navEspecialidades: "Fachrichtungen",
      navNoticias: "Aktuelles", navUbicacion: "Standort",
      heroEyebrow: "Öffentliche Technische Bildung · Gegründet 2012 · Heredia",
      heroTitle: "Technische Exzellenz, Werte und <em>Zukunftsperspektive</em>",
      heroSlogan: "„Am CTP Mercedes Norte fördern wir hochwertige Bildung für das Zusammenleben, die Arbeit und das Leben.“",
      heroLead: "Öffentliche technische Oberschule des Ministeriums für Öffentliche Bildung Costa Ricas (Regionale Bildungsdirektion Heredia · Bezirk 02). Wir bilden ethische, zweisprachige und innovative Fachkräfte auf einem modernen Campus aus.",
      ctaCall: "📞 Schule anrufen", ctaAwards: "🏆 Auszeichnungen", ctaNews: "📢 Aktuelles & Rundschreiben", ctaPhotos: "📸 Campus & Sporthalle", ctaGo: "Öffnen:",
      btnMaps: "🗺️ Google Maps", btnWaze: "🚗 Waze", aboutBtn: "Über dieses Portal", btnViewAwards: "🏆 Auszeichnungen ansehen",
      secPill: "10 Ringe · TLS 1.3 · Edge DDoS",
      awEyebrow: "Geprüfte Exzellenz · Schüler & Lehrkräfte", awTitle: "Auszeichnungen & Erfolge",
      awSub: "Nachgewiesene nationale und internationale Erfolge unserer Schülerinnen, Schüler und betreuenden Lehrkräfte.",
      aw1Tag: "🏆 Nationale ExpoTÉCNICA · MEP", aw1Title: "Nationales Podium STEAM-Challenge (3. Platz — WiCare)",
      aw1Body: "Das Projekt „Intelligentes Überwachungssystem WiCare“ erreichte den 3. Landesplatz bei der nationalen MEP-ExpoTÉCNICA.",
      aw2Tag: "🥇 Junior Achievement · Sieger „La Compañía“", aw2Title: "Gewinner von „La Compañía“ & Internationales Forum (BookMart / FIE)",
      aw2Body: "Das CTP Mercedes Norte gewann dieses Jahr das Junior-Achievement-Programm „La Compañía“, anknüpfend an Erfolge wie das Schülerunternehmen BookMart und die FIE-Qualifikation.",
      aw3Tag: "⚙️ Technologie-Wettbewerbe · Siemens", aw3Title: "Finalisten beim Siemens Young Innovation Search",
      aw3Body: "Schülerteams erreichten mit ihren Lehrkräften nationale und regionale Finals mit Automatisierungslösungen auf Basis von Siemens LOGO!.",
      aw4Tag: "🏎️ MINT-Innovation · Intel, F1 in Schools & ExpoJOVEN", aw4Title: "Teilnahme an Intel-Initiativen, F1 in Schools & Fachmessen",
      aw4Body: "Unsere sieben technischen Fachrichtungen realisieren Ingenieur- und Unternehmerprojekte in F1 in Schools, Intel-Costa-Rica-Programmen, ExpoTÉCNICA und ExpoJOVEN.",
      aw5Tag: "🥇 Nationale Olympiaden · 1. Platz „Reto Contable“", aw5Title: "Landessieger der Olympiade „Reto Contable“",
      aw5Body: "Schülerinnen, Schüler und Lehrkräfte im Fachbereich Rechnungswesen gewannen den ersten Landesplatz bei der Olympiade „Reto Contable“.",
      aw6Tag: "🎓 Akademische Exzellenz · Abitur & Universitäten", aw6Title: "Spitzenleistungen im Landesabitur & Hochschulzulassung", aw6Body: "Das CTP Mercedes Norte erzielt starke Ergebnisse im nationalen Abitur und ermöglicht Absolventen den Zugang zu führenden Universitäten (UCR, TEC, UNA, UTN).",
      normCardTag: "Schulordnung · ctpmn.org", normCardTitle: "Interne Schulordnung 2026",
      normCardBody: "Eigene Schulordnung des CTP Mercedes Norte zu Zusammenleben, weinroter Schulkleidung sowie Rechten und Pflichten.",
      btnNormPdf: "📄 Interne Schulordnung laden (PDF)",
      reacTag: "Nationales MEP-Regelwerk · Eigener Bereich", reacTitle: "REAC · Verordnung über Lernbewertung und Verhalten",
      reacBody: "Nationales Regelwerk des MEP zu Leistungsbewertung, Nachprüfungen, Versetzung und Verhalten – klar getrennt von der internen Schulordnung.",
      btnReacInfo: "⚖️ REAC beim Bewertungsausschuss anfragen",
      admDocTag: "Offizielle Dokumente · ctpmn.org", admDocTitle: "Aufnahme 7. Klasse 2026–2027",
      admDocBody: "Aktuelles Aufnahmeverfahren für die 7. Klasse, Unterlagen und direkte Beratung durch das Sekretariat.",
      btnAdmPdf: "📋 Aufnahmeverfahren 7. Kl. (PDF)",
      circBoardTag: "Offizielle Rundschreiben · DREH · Bezirk 02", circBoardTitle: "Aktuelle Offizielle Rundschreiben",
      circBoardSub: "Zentrales Verzeichnis der jüngsten Rundschreiben der Schulleitung (Kopien direkt im Sekretariat anfordern).",
      circColCode: "Aktenzeichen", circColDesc: "Offizielle Beschreibung", circColDate: "Datum",
      btnReqCirc: "✉️ Kopie im Sekretariat anfordern",
      awCreditTag: "Anerkennung für unsere Schulgemeinschaft", awCreditTitle: "Gemeinsamer Erfolg: Engagierte Schüler & Lehrkräfte",
      awCreditBody: "Jeder Preis gehört unseren forschenden Jugendlichen sowie den engagierten Lehrkräften und Fachkoordinatoren, die jedes Projekt begleiten.",
      coopeTag: "Schüler-Dienstleistungsgenossenschaft", coopeIntro: "Offizielle Schülergenossenschaft des CTP Mercedes Norte, demokratisch von Schülern geführt (MEP · INFOCOOP).",
      coopeCta: "🤝 Beratung & Mitgliedschaft", coopeMisT: "Mission von Coopeconvivir R.L.", coopeMisP: "Zuverlässige, schnelle und transparente Dienstleistungen für alle studentischen Mitglieder am Campus.",
      coopeVisT: "Vision von Coopeconvivir R.L.", coopeVisP: "Eine vertrauenswürdige und unternehmerische Schülergenossenschaft zum Wohl der gesamten Schulgemeinschaft.",
      coopeS1T: "🍽️ Cafeteria & Schülerverpflegung", coopeS1P: "Organisation des Kiosks, geordneter Ticketverkauf und transparente Guthabenverwaltung.",
      coopeS2T: "📐 Schreibwaren & Fachbedarf", coopeS2P: "Lernmittel, Schreibwaren und Werkstattbedarf zu solidarischen Preisen.",
      coopeS3T: "💡 Sparen, Finanzbildung & Führung", coopeS3P: "Praxisnahe Finanzbildung, Unternehmergeist und genossenschaftliche Verwaltung.",
      coopeS4T: "🌱 Solidarische Reinvestition", coopeS4P: "Überschüsse fließen zurück in Schülerhilfen und Verbesserungen auf dem Campus.",
      coopeMemT: "Was bedeutet die Mitgliedschaft bei Coopeconvivir R.L.?", coopeMemP: "Demokratisches Mitsprache- und Stimmrecht („ein Mitglied, eine Stimme“), erstattungsfähiger symbolischer Geschäftsanteil, vergünstigte Angebote und gelebte Solidarität.",
      locAddrLbl: "Adresse:", locAddrVal: "400 Meter nördlich der katholischen Kirche von Mercedes Norte, Heredia (Regionale Bildungsdirektion Heredia · Bezirk 02).",
      locPhoneLbl: "Telefon:", locEmailLbl: "Offizielle MEP-E-Mail:",
      optAdm: "Aufnahme & Einschreibung (7. / 10. Klasse)", optEsp: "Technische Fachrichtungen", optNoc: "III. & IV. Zyklus (Technische Oberstufe)",
      optCoope: "Coopeconvivir R.L. (Mitglieder & Service)", optNorm: "Schulordnung & Sekretariat", optGen: "Allgemeine Anfrage",
      phName: "z. B. Anna Müller", phEmail: "email@beispiel.de", phMsg: "Schreiben Sie Ihre Anfrage an das CTP Mercedes Norte...",
      svgFounded: "GEGRÜNDET 2012", svgYears: "JAHRE", svgHappy: "FROHES JUBILÄUM!",
      mailReady: "Bereit: Ihr E-Mail-Programm öffnet sich an ctp.mercedes.norte@mep.go.cr.",
      heroPhotoCap: "Haupteingang & Campus · CTP Mercedes Norte, Heredia",
      lblShield: "Offizielles Wappen", lblRosa: "Offizielles Logo", lblAniv: "Jubiläum",
      stat1: "Gegründet am 8. Februar · Heredia", stat2: "Technische Fachrichtungen",
      stat3: "Sekundarstufe I & Technische Oberstufe", stat4: "Barrierefreiheit & Sporthalle",
      galEyebrow: "Authentische Campusfotografie · Zum Vergrößern klicken",
      galTitle: "Eingang, Sporthalle, Klassenzimmer und Heredia",
      galSub: "Eine moderne, funktionale Bildungsanlage für ganzheitliches technisches Lernen.",
      tagGym: "Sporthalle & Tribünen", cardGymT: "Überdachte Mehrzweck-Sporthalle",
      cardGymP: "Großzügige überdachte Sportanlage mit Tribünen für Sportunterricht, Turniere und offizielle Feiern.",
      tagHeredia: "Heredia · Stadt der Blumen", cardHerediaT: "Kulturerbe Heredias: Mercedes Norte & El Fortín",
      cardHerediaP: "400 Meter nördlich der katholischen Kirche von Mercedes Norte gelegen, Teil des Bildungs- und Kulturerbes Heredias.",
      cardHerediaTrad: "🎭 Tradition & Persönlichkeiten Heredias: Heimat der früheren Präsidenten Alfredo González Flores und Cleto González Víquez sowie Wiege traditioneller Maskeraden (Barva und Heredia) und festlicher Cimarrona-Musik.",
      fAll: "Alle (14)", fGym: "Sporthalle & Auditorium", fCampus: "Eingang & Räume", fLabs: "Werkstätten & IT", fGreen: "Grünflächen & Mensa",
      antEyebrow: "Gegründet am 8. Februar 2012 · Heredia", antTitle: "Institutionelle Geschichte",
      antSub: "Dokumentierte Chronik unserer Gründung, des Campusbaus und unseres akademischen Wachstums in Heredia.",
      orgEyebrow: "MEP-Organisationsstruktur · Technische Oberschule", orgTitle: "Institutionelles Organigramm",
      orgSub: "Formale Struktur innerhalb der Regionalen Bildungsdirektion Heredia (Bezirk 02).",
      idEyebrow: "Institutionelle Grundsätze", idTitle: "Mission, Vision, Gesamtziel und Werte",
      idSub: "Pädagogische und ethische Grundlagen gemäß dem Grundlegenden Bildungsgesetz Costa Ricas.",
      mTag: "Mission", mTitle: "Offizielle Mission",
      mBody: "Wir sind eine öffentliche Bildungseinrichtung für die Sekundarstufe I und die technische Sekundarstufe II, die sinnvolles Lernen und hohe menschliche Werte fördert.",
      vTag: "Vision", vTitle: "Institutionelle Vision",
      vBody: "Jungen Menschen der Provinz Heredia eine erstklassige technische und ganzheitliche Ausbildung für Innovation und Frieden zu bieten.",
      oTag: "Ziel", oTitle: "Gesamtziel",
      oBody: "Die Ziele des costa-ricanischen Bildungswesens durch eine ganzheitliche Ausbildung für Beruf und Studium zu verwirklichen.",
      valTag: "8 Grundpfeiler", valTitle: "Institutionelle Werte",
      valSub: "Respektvolles Miteinander im Unterricht, in den Werkstätten und in der Gemeinschaft:",
      espEyebrow: "Bildungsangebot · MEP", espTitle: "Sekundarstufe I (III. Zyklus) & Technische Oberstufe (IV. Zyklus)",
      espSub: "Offizieller MEP-Tagesbetrieb: III. Zyklus (Klassen 7–9 mit Orientierungswerkstätten) und IV. Zyklus Technische Oberstufe (Klassen 10–12) mit sieben Fachrichtungen.",
      newsEyebrow: "Offizielle Mitteilungen · MEP", newsTitle: "Aktuelles, Rundschreiben und Schulordnung",
      newsSub: "Offizielle Mitteilungen zum Schuljahr, Elternrundschreiben, Aufnahmeverfahren und Schulordnung 2026.",
      locEyebrow: "Direktkontakt & GPS", locTitle: "GPS-Standort, Google Maps & Kontaktformular",
      locSub: "400 Meter nördlich der katholischen Kirche von Mercedes Norte, Heredia, Costa Rica.",
      formTitle: "✉️ Kontaktformular", formSub: "Senden Sie Ihre Anfrage direkt an die offizielle MEP-Adresse.",
      lblName: "Vollständiger Name", lblEmail: "E-Mail-Adresse", lblSubject: "Betreff", lblMsg: "Nachricht",
      btnSend: "Anfrage an die offizielle MEP-Adresse senden",
      ftrOrg: "© Colegio Técnico Profesional Mercedes Norte · Gegründet 2012",
      ftrMep: "Ministerium für Öffentliche Bildung (MEP) · Regierung Costa Ricas · Regionale Bildungsdirektion Heredia · Bezirk 02",
      footerCredits: "Über dieses Portal: Institutionelles Webdesign und Entwicklung durch den Dozenten und Informatiker Max Salazar Sánchez (BDS <devs>)."
    },
    it: {
      dre: "Direzione Regionale dell'Istruzione Heredia · Circuito 02",
      brandSub: "Fondato nel 2012 · Heredia, Costa Rica",
      navInicio: "Home", navGaleria: "Campus", navAntecedentes: "Storia",
      navLogros: "Riconoscimenti", navOrg: "Organigramma", navIdentidad: "Identità", navEspecialidades: "Specializzazioni",
      navNoticias: "Notizie e Circolari", navUbicacion: "Posizione",
      heroEyebrow: "Istruzione Tecnica Pubblica · Fondato nel 2012 · Heredia",
      heroTitle: "Eccellenza tecnica, valori e <em>vocazione per il futuro</em>",
      heroSlogan: "«Al CTP Mercedes Norte promuoviamo un'istruzione di qualità per la convivenza, il lavoro e la vita.»",
      heroLead: "Istituto tecnico pubblico del Ministero della Pubblica Istruzione della Costa Rica (Direzione Regionale dell'Istruzione Heredia · Circuito 02). Formiamo tecnici etici, bilingui e innovativi.",
      ctaCall: "📞 Chiama l'Istituto", ctaAwards: "🏆 Riconoscimenti e Premi", ctaNews: "📢 Notizie e Circolari", ctaPhotos: "📸 Scopri il Campus", ctaGo: "Vai a",
      btnMaps: "🗺️ Google Maps", btnWaze: "🚗 Waze", aboutBtn: "Informazioni", btnViewAwards: "🏆 Vedi Riconoscimenti",
      secPill: "10 Anelli · TLS 1.3 · DDoS Edge",
      awEyebrow: "Eccellenza Verificata · Studenti e Docenti", awTitle: "Riconoscimenti, Premi e Traguardi",
      awSub: "Premi verificati conseguiti da studenti e docenti tutor del CTP Mercedes Norte in innovazione, ingegneria, sport e imprenditorialità.",
      aw1Tag: "🏆 ExpoTÉCNICA Nazionale · MEP", aw1Title: "Podio Nazionale Sfida STEAM (3° Posto — WiCare)",
      aw1Body: "Il progetto «Sistema di Monitoraggio Intelligente WiCare» ha conquistato il terzo posto nazionale nella categoria Sfida STEAM dell'ExpoTÉCNICA MEP.",
      aw2Tag: "🥇 Junior Achievement · Campioni «La Compañía»", aw2Title: "Vincitori di «La Compañía» e Forum Internazionale (BookMart / FIE)",
      aw2Body: "Il CTP Mercedes Norte ha vinto quest'anno il programma «La Compañía» di Junior Achievement, proseguendo successi come l'impresa studentesca BookMart e la qualificazione al FIE.",
      aw3Tag: "⚙️ Sfide Tecnologiche · Siemens", aw3Title: "Finalisti al Siemens Young Innovation Search",
      aw3Body: "Squadre di studenti e docenti hanno raggiunto le finali nazionali e regionali con soluzioni di automazione Siemens LOGO!.",
      aw4Tag: "🏎️ Innovazione STEM · Intel, F1 in Schools ed ExpoJOVEN", aw4Title: "Partecipazione a Sfide Intel, F1 in Schools e Fiere Tecniche",
      aw4Body: "Le nostre sette specializzazioni sviluppano progetti in F1 in Schools, percorsi legati a Intel Costa Rica e fiere ExpoTÉCNICA ed ExpoJOVEN.",
      aw5Tag: "🥇 Olimpiadi Nazionali · 1° Posto «Reto Contable»", aw5Title: "Campioni Nazionali alle Olimpiadi «Reto Contable»",
      aw5Body: "Studenti e docenti di Contabilità hanno conquistato il primo posto nazionale alle Olimpiadi «Reto Contable».",
      aw6Tag: "🎓 Eccellenza Accademica · Maturità e Università", aw6Title: "Alti Risultati Nazionali e Ammissione Universitaria", aw6Body: "Il CTP Mercedes Norte si distingue negli esami nazionali e nell'ammissione dei diplomati alle principali università pubbliche e private (UCR, TEC, UNA, UTN).",
      normCardTag: "Regolamento Interno · ctpmn.org", normCardTitle: "Regolamento Interno 2026",
      normCardBody: "Regolamento proprio del CTP Mercedes Norte su convivenza scolastica, uniforme color vino, diritti e doveri.",
      btnNormPdf: "📄 Scarica Regolamento Interno (PDF)",
      reacTag: "Quadro Nazionale MEP · Sezione Separata", reacTitle: "REAC · Regolamento di Valutazione degli Apprendimenti e della Condotta",
      reacBody: "Regolamento nazionale MEP che disciplina valutazione, esami di recupero, promozione e condotta, separato dal regolamento interno.",
      btnReacInfo: "⚖️ Consulta REAC con il Comitato",
      admDocTag: "Documentazione Ufficiale · ctpmn.org", admDocTitle: "Ammissione 7° Anno 2026–2027",
      admDocBody: "Procedura ufficiale di ammissione al 7° anno, requisiti documentali e assistenza in Segreteria.",
      btnAdmPdf: "📋 Scarica Ammissione 7° (PDF)",
      circBoardTag: "Circolari Ufficiali · DREH · Circuito 02", circBoardTitle: "Bacheca delle Circolari Ufficiali Recenti",
      circBoardSub: "Registro centralizzato delle ultime circolari della Direzione (richiedi copia alla Segreteria).",
      circColCode: "Codice Ufficiale", circColDesc: "Descrizione Ufficiale", circColDate: "Data",
      btnReqCirc: "✉️ Richiedi in Segreteria",
      awCreditTag: "Tributo alla Comunità Educativa", awCreditTitle: "Merito condiviso: Studenti Protagonisti e Docenti Tutor",
      awCreditBody: "Ogni riconoscimento appartiene agli studenti che innovano nei nostri laboratori e ai docenti che li guidano con dedizione.",
      coopeTag: "Cooperativa Studentesca Multiservizi", coopeIntro: "Cooperativa studentesca ufficiale del CTP Mercedes Norte, gestita democraticamente dagli studenti (MEP · INFOCOOP).",
      coopeCta: "🤝 Informazioni e Adesione", coopeMisT: "Missione di Coopeconvivir R.L.", coopeMisP: "Rispondere ai bisogni di ogni socio studente con servizi rapidi, trasparenti e di qualità.",
      coopeVisT: "Visione di Coopeconvivir R.L.", coopeVisP: "Consolidarsi come realtà studentesca affidabile e intraprendente a beneficio di tutto l'istituto.",
      coopeS1T: "🍽️ Bar e Ristorazione Studentesca", coopeS1P: "Gestione della caffetteria scolastica, vendita buoni e controllo trasparente dei saldi.",
      coopeS2T: "📐 Cartoleria e Materiali Tecnici", coopeS2P: "Materiali didattici, cartoleria e dotazioni da laboratorio a prezzi solidali.",
      coopeS3T: "💡 Risparmio, Finanza e Leadership", coopeS3P: "Formazione pratica in educazione finanziaria e gestione cooperativa.",
      coopeS4T: "🌱 Reinvestimento Solidale", coopeS4P: "Gli utili vengono reinvestiti in borse di sostegno e migliorie del campus.",
      coopeMemT: "Cosa comporta diventare socio di Coopeconvivir R.L.?", coopeMemP: "Partecipare con voto in Assemblea («un socio, un voto»), conferire una quota simbolica rimborsabile e accedere a servizi agevolati.",
      locAddrLbl: "Indirizzo:", locAddrVal: "400 metri a nord della Chiesa Cattolica di Mercedes Norte, Heredia (Direzione Regionale dell'Istruzione Heredia · Circuito 02).",
      locPhoneLbl: "Telefoni:", locEmailLbl: "E-mail ufficiale MEP:",
      optAdm: "Ammissione e Iscrizione (7° / 10° anno)", optEsp: "Specializzazioni Tecniche", optNoc: "III e IV Ciclo (Istruzione Tecnica)",
      optCoope: "Coopeconvivir R.L. (Soci e Servizi)", optNorm: "Regolamento e Segreteria", optGen: "Richiesta Generale",
      phName: "Es. Marco Rossi", phEmail: "email@esempio.it", phMsg: "Scrivi la tua richiesta per il CTP Mercedes Norte...",
      svgFounded: "FONDATO NEL 2012", svgYears: "ANNI", svgHappy: "BUON ANNIVERSARIO!",
      mailReady: "Pronto: apertura della posta verso ctp.mercedes.norte@mep.go.cr.",
      heroPhotoCap: "Ingresso e Campus · CTP Mercedes Norte, Heredia",
      lblShield: "Stemma Ufficiale", lblRosa: "Logo Istituzionale", lblAniv: "Anniversario",
      stat1: "Fondato l'8 febbraio · Heredia", stat2: "Specializzazioni Tecniche",
      stat3: "III Ciclo e IV Ciclo Tecnico", stat4: "Rampe, Palestra e Aree Verdi",
      galEyebrow: "Galleria Fotografica Reale · Clicca per ingrandire",
      galTitle: "Ingresso, Palestra, Aule e Heredia",
      galSub: "Un campus moderno e funzionale progettato per la formazione tecnica integrale.",
      tagGym: "Palestra e Tribune", cardGymT: "Palestra Polisportiva Coperta",
      cardGymP: "Ampio impianto coperto con tribune per educazione fisica, tornei scolastici e cerimonie ufficiali.",
      tagHeredia: "Heredia · Città dei Fiori", cardHerediaT: "Patrimonio di Heredia: Mercedes Norte ed El Fortín",
      cardHerediaP: "Situati a 400 metri a nord della Chiesa Cattolica di Mercedes Norte, parte viva del patrimonio di Heredia.",
      cardHerediaTrad: "🎭 Tradizione e Presidenti di Heredia: Terra degli ex presidenti Alfredo González Flores e Cleto González Víquez, culla delle mascherate tradizionali (Barva e Heredia) e della musica festiva di cimarrona.",
      fAll: "Tutte (14)", fGym: "Palestra e Auditorium", fCampus: "Ingresso e Aule", fLabs: "Officine e Informatica", fGreen: "Aree Verdi e Mensa",
      antEyebrow: "Fondato l'8 febbraio 2012 · Heredia", antTitle: "Storia Istituzionale",
      antSub: "Cronaca verificata della nostra fondazione e della crescita accademica a Mercedes Norte, Heredia.",
      orgEyebrow: "Struttura Organizzativa MEP · Istituto Tecnico", orgTitle: "Organigramma Istituzionale",
      orgSub: "Struttura formale nella Direzione Regionale dell'Istruzione Heredia (Circuito 02).",
      idEyebrow: "Principi Istituzionali", idTitle: "Missione, Visione, Obiettivo Generale e Valori",
      idSub: "Fondamenti pedagogici ed etici sanciti dalla Legge Fondamentale dell'Istruzione della Costa Rica.",
      mTag: "Missione", mTitle: "Missione Ufficiale",
      mBody: "Siamo un'istituzione educativa che promuove un apprendimento significativo per la formazione integrale di futuri professionisti contraddistinti da valori umani e innovazione.",
      vTag: "Visione", vTitle: "Visione Istituzionale",
      vBody: "Offrire un servizio educativo di alta qualità ai giovani della provincia di Heredia promuovendo innovazione e cultura di pace.",
      oTag: "Obiettivo", oTitle: "Obiettivo Generale",
      oBody: "Realizzare le finalità dell'istruzione costaricana formando cittadini preparati per il lavoro e gli studi universitari.",
      valTag: "8 Pilastri Formativi", valTitle: "Valori Istituzionali",
      valSub: "Convivenza rispettosa nelle aule, nelle officine, in palestra e nella comunità:",
      espEyebrow: "Offerta Formativa · MEP", espTitle: "Terzo Ciclo e Quarto Ciclo — Istruzione Tecnica Diversificata",
      espSub: "Modalità diurna ufficiale MEP: III Ciclo (7°–9° anno con laboratori esplorativi) e IV Ciclo Tecnico (10°–12° anno) con sette specializzazioni.",
      newsEyebrow: "Comunicazione Ufficiale · MEP", newsTitle: "Notizie, Circolari e Regolamento Interno",
      newsSub: "Avvisi ufficiali dell'anno scolastico, circolari, ammissione al 7° anno e regolamento vigente 2026.",
      locEyebrow: "Contatto Diretto e GPS", locTitle: "Posizione GPS, Google Maps e Modulo di Contatto",
      locSub: "400 metri a nord della Chiesa Cattolica di Mercedes Norte, Heredia, Costa Rica.",
      formTitle: "✉️ Modulo di Richiesta", formSub: "Invia le tue domande direttamente all'indirizzo ufficiale MEP.",
      lblName: "Nome completo", lblEmail: "Indirizzo e-mail", lblSubject: "Oggetto", lblMsg: "Messaggio",
      btnSend: "Invia richiesta all'e-mail ufficiale MEP",
      ftrOrg: "© Colegio Técnico Profesional Mercedes Norte · Fondato nel 2012",
      ftrMep: "Ministero della Pubblica Istruzione (MEP) · Governo della Costa Rica · Direzione Regionale dell'Istruzione Heredia · Circuito 02",
      footerCredits: "Informazioni sul portale: Progettazione e sviluppo istituzionale a cura del docente e informatico Max Salazar Sánchez (BDS <devs>)."
    },
    zh: {
      dre: "埃雷迪亚省区域教育司 · 第02学区 (MEP)",
      brandSub: "始建于2012年 · 哥斯达黎加埃雷迪亚",
      navInicio: "首页", navGaleria: "校园设施", navAntecedentes: "建校历程",
      navLogros: "荣誉成就", navOrg: "组织架构", navIdentidad: "办学理念", navEspecialidades: "技术专业",
      navNoticias: "新闻与通告", navUbicacion: "位置联系",
      heroEyebrow: "公立职业技术教育 · 始建于2012年 · 埃雷迪亚",
      heroTitle: "卓越技术教育、人文品格与<em>未来使命</em>",
      heroSlogan: "“在梅塞德斯北职业技术学院，我们致力于提供优质教育，以服务和谐共处、职业发展与美好人生。”",
      heroLead: "哥斯达黎加公共教育部（MEP · 埃雷迪亚省区域教育司第02学区）直属公立职业技术学院。我们在现代化校园内培养兼具道德素养、双语能力与创新精神的技术人才。",
      ctaCall: "📞 致电学校", ctaAwards: "🏆 荣誉与奖项", ctaNews: "📢 新闻与通告", ctaPhotos: "📸 浏览校园与体育馆", ctaGo: "进入",
      btnMaps: "🗺️ 谷歌地图", btnWaze: "🚗 Waze导航", aboutBtn: "关于本网站", btnViewAwards: "🏆 查看荣誉成就",
      secPill: "十层防护 · TLS 1.3 · 边缘抗DDoS",
      awEyebrow: "实证卓越 · 师生共创", awTitle: "荣誉、奖项与表彰",
      awSub: "梅塞德斯北职业技术学院师生在科技创新、工程实践、体育竞技与青年创业领域获得的权威认可。",
      aw1Tag: "🏆 全国 ExpoTÉCNICA · MEP", aw1Title: "全国 STEAM 挑战赛领奖台（第三名 — WiCare）",
      aw1Body: "“WiCare 智能监测系统”项目荣获公共教育部全国 ExpoTÉCNICA 大赛 STEAM 挑战赛全国第三名，彰显师生卓越技术实力。",
      aw2Tag: "🥇 Junior Achievement · “公司计划”冠军", aw2Title: "“公司计划”年度冠军与国际创业论坛 (BookMart / FIE)",
      aw2Body: "本校今年荣膺 Junior Achievement 哥斯达黎加“公司计划”冠军，延续了 BookMart 智能阅读计时书签微企业入围国际创业论坛 (FIE) 的辉煌传统。",
      aw3Tag: "⚙️ 科技挑战赛 · 西门子 (Siemens)", aw3Title: "Siemens Young Innovation Search 决赛入围",
      aw3Body: "学生团队在指导教师带领下晋级西门子青年创新挑战赛全国及区域决赛，基于 Siemens LOGO! 设计工业自动化解决方案。",
      aw4Tag: "🏎️ STEM 创新 · 英特尔、F1校园赛与青年博览会", aw4Title: "积极参与英特尔项目、F1校园工程赛及各类技术展",
      aw4Body: "七大技术专业师生在 F1 in Schools 校园赛车、英特尔哥斯达黎加产业合作及 ExpoTÉCNICA / ExpoJOVEN 展会上屡创佳绩。",
      aw5Tag: "🥇 全国竞赛 · “会计挑战赛”全国第一名", aw5Title: "全国“Reto Contable”会计奥林匹克总冠军",
      aw5Body: "本校会计专业师生勇夺哥斯达黎加全国“Reto Contable”会计奥林匹克第一名，彰显顶尖教学水平。",
      aw6Tag: "🎓 学术卓越 · 国家统考与高校录取", aw6Title: "国家高中统考优异排名与顶尖大学录取率", aw6Body: "本校在全国高中毕业统考中成绩名列前茅，大批毕业生成功考入哥斯达黎加大学 (UCR)、理工大学 (TEC)、国立大学 (UNA) 等高校深造。",
      normCardTag: "学院内部校规 · ctpmn.org", normCardTitle: "2026年校内规章制度",
      normCardBody: "本校专属校规：涵盖和谐共处准则、酒红色官方校服着装要求及师生校园权利义务。",
      btnNormPdf: "📄 下载校内规章 (PDF)",
      reacTag: "MEP 国家法规 · 独立板块", reacTitle: "REAC · 公共教育部学习评估与行为规范条例",
      reacBody: "哥斯达黎加公共教育部 (MEP) 全国性条例，规范学业考核、补考安排、升学及品行评定，与学院内部校规独立区分。",
      btnReacInfo: "⚖️ 联系评估委员会咨询 REAC",
      admDocTag: "官方招生文件 · ctpmn.org", admDocTitle: "2026–2027七年级招生指南",
      admDocBody: "七年级新生官方报名程序、材料清单、学年公告及秘书处直接服务。",
      btnAdmPdf: "📋 下载七年级招生指南 (PDF)",
      circBoardTag: "官方通告栏 · DREH · 第02学区", circBoardTitle: "最新官方通告公告栏",
      circBoardSub: "集中展示校长室最新官方通告记录（如需盖章原件，请直接联系学校秘书处或MEP官方邮箱）。",
      circColCode: "公文编号", circColDesc: "官方事项说明", circColDate: "日期",
      btnReqCirc: "✉️ 向秘书处申请副本",
      awCreditTag: "致敬全体师生", awCreditTitle: "共享荣光：创新学生与敬业导师",
      awCreditBody: "每一项荣誉都凝聚着在实验室潜心钻研的学生心血，以及全程倾力辅导的指导教师与技术协调员的无私奉献。",
      coopeTag: "多服务学生合作社", coopeIntro: "梅塞德斯北职业技术学院官方学生合作社，遵循哥斯达黎加校园合作社准则（MEP · INFOCOOP）由学生民主管理。",
      coopeCta: "🤝 咨询与加入合作社", coopeMisT: "Coopeconvivir R.L. 使命", coopeMisP: "以快捷、透明、高效的高品质服务切实满足每一位学生社员的校园需求。",
      coopeVisT: "Coopeconvivir R.L. 愿景", coopeVisP: "建成值得信赖且富有创业精神的学生组织，造福社员与全校师生。",
      coopeS1T: "🍽️ 校园餐饮与餐券管理", coopeS1P: "规范运营校园小卖部餐饮服务，提供有序餐券销售及清晰余额查询。",
      coopeS2T: "📐 文具、学习用品与实训耗材", coopeS2P: "以公益互助价格及时提供教材、文具、校用品及实训车间耗材。",
      coopeS3T: "💡 储蓄、财商教育与青年领导力", coopeS3P: "开展个人理财、理性储蓄、青年创业与真实合作社经营的实践教育。",
      coopeS4T: "🌱 公益反哺与校园建设", coopeS4P: "合作社盈余悉数回馈学生助学、校园活动及教学环境改善。",
      coopeMemT: "加入 Coopeconvivir R.L. 社员意味着什么？", coopeMemP: "社员在全体大会享有“一人一票”民主表决权，缴纳毕业可退的象征性股金，享受校园服务优惠，并践行互助、平等与透明的合作精神。",
      locAddrLbl: "学校地址：", locAddrVal: "哥斯达黎加埃雷迪亚省梅塞德斯北天主教堂以北400米（埃雷迪亚省区域教育司 · 第02学区）。",
      locPhoneLbl: "联系电话：", locEmailLbl: "MEP 官方邮箱：",
      optAdm: "招生与注册（7年级 / 10年级）", optEsp: "技术专业咨询", optNoc: "初中与职业技术高中（第三、第四周期）",
      optCoope: "Coopeconvivir R.L.（社员与服务）", optNorm: "校规与秘书处事务", optGen: "一般咨询",
      phName: "例如：林明", phEmail: "email@example.com", phMsg: "请输入您对梅塞德斯北职业技术学院的咨询...",
      svgFounded: "始建于 2012", svgYears: "周年", svgHappy: "校庆快乐！",
      mailReady: "已就绪：正在打开邮件客户端发送至 ctp.mercedes.norte@mep.go.cr。",
      heroPhotoCap: "校园正门与教学区 · 埃雷迪亚梅塞德斯北职业技术学院",
      lblShield: "官方校徽", lblRosa: "官方校标", lblAniv: "建校周年",
      stat1: "2012年2月8日建校 · 埃雷迪亚", stat2: "中级技术专业方向",
      stat3: "初中第三周期与高中职业技术", stat4: "无障碍通道、体育馆与绿地",
      galEyebrow: "真实校园影像 · 点击任意照片放大浏览",
      galTitle: "校门、体育馆、球场、教室与埃雷迪亚风貌",
      galSub: "功能完善、环境优雅的现代化技术教育校园。",
      tagGym: "体育馆与看台", cardGymT: "室内多功能体育馆",
      cardGymP: "宽敞通风的室内体育场与阶梯看台，全年服务体育教学与官方庆典。",
      tagHeredia: "埃雷迪亚 · 百花之城", cardHerediaT: "埃雷迪亚历史底蕴：梅塞德斯北与埃尔福廷堡垒",
      cardHerediaP: "学院坐落于梅塞德斯北天主教堂以北400米，深植埃雷迪亚深厚的教育传统。",
      cardHerediaTrad: "🎭 埃雷迪亚历史人物与民俗：哥斯达黎加前总统阿尔弗雷多·冈萨雷斯·弗洛雷斯与克莱托·冈萨雷斯·比克斯的故乡，也是巴尔瓦和埃雷迪亚传统假面巡游及铜管节庆音乐的摇篮。",
      fAll: "全部 (14)", fGym: "体育馆与礼堂", fCampus: "校门与教室", fLabs: "实训与计算机", fGreen: "绿地与餐厅",
      antEyebrow: "始建于2012年2月8日 · 埃雷迪亚", antTitle: "建校历程与历史沿革",
      antSub: "记录学院自2012年创立至今的发展历程。",
      orgEyebrow: "公共教育部 (MEP) 组织架构 · 职业技术学院", orgTitle: "学院组织架构图",
      orgSub: "梅塞德斯北职业技术学院在埃雷迪亚省区域教育司第02学区下的正式管理体系。",
      idEyebrow: "办学宗旨", idTitle: "使命、愿景、总体目标与核心价值观",
      idSub: "秉承哥斯达黎加《基础教育法》确立的育人理念与伦理基石。",
      mTag: "使命", mTitle: "学院使命",
      mBody: "本校涵盖初中第三周期与职业技术高中阶段，促进深度学习，培养兼具高尚品德、创新思维与创业精神的专业人才。",
      vTag: "愿景", vTitle: "发展愿景",
      vBody: "为埃雷迪亚省青年提供高质量的综合教育服务，激发职业潜能，弘扬和平文化。",
      oTag: "目标", oTitle: "总体目标",
      oBody: "全面落实哥斯达黎加《基础教育法》的教育宗旨，培养胜任职场及高等教育深造的优秀公民。",
      valTag: "八大核心价值", valTitle: "学院核心价值观",
      valSub: "贯穿课堂教学、实训车间、体育竞赛与社区生活：",
      espEyebrow: "公共教育部认证课程体系", espTitle: "初中第三周期与第四周期职业技术高中",
      espSub: "公共教育部认证全日制日间办学：初中第三周期（7–9年级探索实训）与第四周期职业技术高中（10–12年级七大中级技术专业）。",
      newsEyebrow: "官方信息公开 · MEP", newsTitle: "校园新闻、官方通告与校规制度",
      newsSub: "查阅学年官方公告、致家长通告、七年级招生流程及2026年校规文件。",
      locEyebrow: "直接联系与导航", locTitle: "GPS定位、谷歌地图与在线咨询",
      locSub: "哥斯达黎加埃雷迪亚省梅塞德斯北天主教堂以北400米。",
      formTitle: "✉️ 学院咨询表单", formSub: "直接将您的咨询发送至学院MEP官方邮箱。",
      lblName: "姓名", lblEmail: "电子邮箱", lblSubject: "咨询主题", lblMsg: "留言内容",
      btnSend: "发送至MEP官方邮箱",
      ftrOrg: "© 梅塞德斯北职业技术学院 · 始建于2012年",
      ftrMep: "哥斯达黎加公共教育部 (MEP) · 哥斯达黎加政府 · 埃雷迪亚省区域教育司 · 第02学区",
      footerCredits: "关于本网站：由教师兼计算机专家 Max Salazar Sánchez (BDS <devs>) 负责官方设计与开发。"
    },
    yue: {
      dre: "埃雷迪亞省區域教育司 · 第02學區 (MEP)",
      brandSub: "創校於2012年 · 哥斯達黎加埃雷迪亞",
      navInicio: "主頁", navGaleria: "校園設施", navAntecedentes: "建校歷程",
      navLogros: "榮譽成就", navOrg: "組織架構", navIdentidad: "辦學理念", navEspecialidades: "技術專業",
      navNoticias: "新聞與通告", navUbicacion: "位置聯絡",
      heroEyebrow: "公立職業技術教育 · 創校於2012年 · 埃雷迪亞",
      heroTitle: "卓越技術教育、人文品格與<em>未來使命</em>",
      heroSlogan: "「喺梅塞德斯北職業技術學院，我哋致力提供優質教育，促進和諧共處、事業發展同美好人生。」",
      heroLead: "哥斯達黎加公共教育部（MEP · 埃雷迪亞省區域教育司第02學區）直屬公立職業技術學院，培育品德兼優、雙語並重嘅技術專才。",
      ctaCall: "📞 致電學校", ctaAwards: "🏆 榮譽與獎項", ctaNews: "📢 新聞與通告", ctaPhotos: "📸 瀏覽校園與體育館", ctaGo: "前往",
      btnMaps: "🗺️ Google 地圖", btnWaze: "🚗 Waze 導航", aboutBtn: "關於本網站", btnViewAwards: "🏆 查看榮譽成就",
      secPill: "十層防護 · TLS 1.3 · 邊緣抗DDoS",
      awEyebrow: "實證卓越 · 師生共創", awTitle: "榮譽、獎項與嘉許",
      awSub: "梅塞德斯北職業技術學院師生喺創新科技、工程、體育同青年創業領域屢獲權威嘉許。",
      aw1Tag: "🏆 全國 ExpoTÉCNICA · MEP", aw1Title: "全國 STEAM 挑戰賽三甲（季軍 — WiCare）",
      aw1Body: "「WiCare 智能監測系統」項目勇奪公共教育部全國 ExpoTÉCNICA 大賽 STEAM 挑戰賽季軍，展現師生專業實力。",
      aw2Tag: "🥇 Junior Achievement · 「公司計劃」冠軍", aw2Title: "「公司計劃」冠軍與國際創業論壇 (BookMart / FIE)",
      aw2Body: "本校今年勇奪 Junior Achievement 哥斯達黎加「公司計劃」冠軍，延續 BookMart 智能閱讀計時書籤微企業入圍國際創業論壇 (FIE) 嘅佳績。",
      aw3Tag: "⚙️ 科技挑戰賽 · 西門子 (Siemens)", aw3Title: "Siemens Young Innovation Search 決賽入圍",
      aw3Body: "學生隊伍喺老師指導下晉級全國及區域決賽，運用 Siemens LOGO! 設計工業自動化方案。",
      aw4Tag: "🏎️ STEM 創新 · Intel、F1校園賽與青年博覽會", aw4Title: "參與 Intel 項目、F1校園賽及各類技術展",
      aw4Body: "七大技術專業師生踴躍參與 F1 in Schools、Intel 哥斯達黎加產學合作及 ExpoTÉCNICA / ExpoJOVEN 展覽。",
      aw5Tag: "🥇 全國大賽 · 「會計挑戰賽」全國冠軍", aw5Title: "全國「Reto Contable」會計奧林匹克第一名",
      aw5Body: "本校會計專業師生勇奪哥斯達黎加全國「Reto Contable」會計奧林匹克冠軍，實力備受肯定。",
      aw6Tag: "🎓 學術卓越 · 國家考試與大學錄取", aw6Title: "國家中學文憑優異成績及名牌大學升學表現", aw6Body: "本校喺全國中學畢業考試表現出眾，畢業生踴躍考入 UCR、TEC、UNA、UTN 等知名大學。",
      normCardTag: "學院內部校規 · ctpmn.org", normCardTitle: "2026年校內規章制度",
      normCardBody: "本校專屬校規：涵蓋校園共處守則、酒紅色官方校服規定同師生權利義務。",
      btnNormPdf: "📄 下載校內規章 (PDF)",
      reacTag: "MEP 國家法規 · 獨立板塊", reacTitle: "REAC · 公共教育部學習評估與操行規範條例",
      reacBody: "哥斯達黎加公共教育部 (MEP) 全國性條例，規範學業評核、補考、升級同操行評分，同校內規章分開列出。",
      btnReacInfo: "⚖️ 聯絡評估委員會查詢 REAC",
      admDocTag: "官方招生文件 · ctpmn.org", admDocTitle: "2026–2027七年級入學指引",
      admDocBody: "七年級新生官方報名程序、文件要求、學年公告及秘書處直接協助。",
      btnAdmPdf: "📋 下載七年級入學指引 (PDF)",
      circBoardTag: "官方通告欄 · DREH · 第02學區", circBoardTitle: "最新官方通告一覽",
      circBoardSub: "集中展示校長室最新官方通告紀錄（如需正式副本，請直接聯絡學校秘書處）。",
      circColCode: "公文編號", circColDesc: "官方事項說明", circColDate: "日期",
      btnReqCirc: "✉️ 向秘書處索取副本",
      awCreditTag: "向全體師生致敬", awCreditTitle: "共享榮譽：優秀學生與盡責導師",
      awCreditBody: "每一項獎項都屬於喺實驗室努力創新嘅學生，以及悉心指導嘅老師同技術統籌團隊。",
      coopeTag: "多服務學生合作社", coopeIntro: "梅塞德斯北職業技術學院官方學生合作社，依循哥斯達黎加校園合作社原則（MEP · INFOCOOP）由學生民主運作。",
      coopeCta: "🤝 查詢及申請入社", coopeMisT: "Coopeconvivir R.L. 使命", coopeMisP: "以快捷、透明、高效嘅優質服務回應每位學生社員嘅日常需要。",
      coopeVisT: "Coopeconvivir R.L. 願景", coopeVisP: "建立值得信賴、敢於創業嘅學生合作社，惠及全體社員同校園。",
      coopeS1T: "🍽️ 校園小賣部與餐飲服務", coopeS1P: "妥善管理小賣部餐飲、餐券發售同透明餘額記錄。",
      coopeS2T: "📐 文具、學習用品與工場耗材", coopeS2P: "以相宜互助價供應學習用品、校內物資同技術工場耗材。",
      coopeS3T: "💡 儲蓄、理財教育與青年領袖培訓", coopeS3P: "從實踐中學習個人理財、儲蓄習慣與合作社企業營運。",
      coopeS4T: "🌱 盈餘回饋校園建設", coopeS4P: "合作社盈餘重新投放喺學生支援、教育活動同校園優化。",
      coopeMemT: "成為 Coopeconvivir R.L. 社員意味住乜嘢？", coopeMemP: "社員喺大會享有「一人一票」表決權，繳交畢業可退還嘅象徵式股金，享有校園優惠服務，並實踐互助同透明管治。",
      locAddrLbl: "學校地址：", locAddrVal: "哥斯達黎加埃雷迪亞省梅塞德斯北天主教堂以北400米（埃雷迪亞省區域教育司 · 第02學區）。",
      locPhoneLbl: "聯絡電話：", locEmailLbl: "MEP 官方電郵：",
      optAdm: "招生與報名（7年級 / 10年級）", optEsp: "技術專業查詢", optNoc: "初中與職業技術高中（第三、第四週期）",
      optCoope: "Coopeconvivir R.L.（社員與服務）", optNorm: "校規與秘書處事務", optGen: "一般查詢",
      phName: "例如：陳大文", phEmail: "email@example.com", phMsg: "請輸入你對梅塞德斯北職業技術學院嘅查詢...",
      svgFounded: "創校於 2012", svgYears: "週年", svgHappy: "校慶快樂！",
      mailReady: "已準備好：正開啟電郵程式寄去 ctp.mercedes.norte@mep.go.cr。",
      heroPhotoCap: "校園正門與教學區 · 埃雷迪亞梅塞德斯北職業技術學院",
      lblShield: "官方校徽", lblRosa: "官方校標", lblAniv: "創校週年",
      stat1: "2012年2月8日創校 · 埃雷迪亞", stat2: "中級技術專業課程",
      stat3: "初中第三週期與職業技術高中", stat4: "無障礙斜道、體育館同綠地",
      galEyebrow: "真實校園相片 · 點擊相片放大瀏覽",
      galTitle: "校門、體育館、球場、課室與埃雷迪亞風貌",
      galSub: "環境優雅、設施齊全嘅現代技術校園。",
      tagGym: "體育館同看台", cardGymT: "有蓋多用途體育館",
      cardGymP: "寬敞通風嘅有蓋球場連梯級看台，全年適合體育課同官方典禮。",
      tagHeredia: "埃雷迪亞 · 百花之城", cardHerediaT: "埃雷迪亞文化底蘊：梅塞德斯北與埃爾福廷古堡",
      cardHerediaP: "學院位於梅塞德斯北天主教堂以北400米，扎根埃雷迪亞教育傳統。",
      cardHerediaTrad: "🎭 埃雷迪亞先賢與民俗文化：前總統阿爾弗雷多·岡薩雷斯·弗洛雷斯與克萊托·岡薩雷斯·比克斯故鄉，亦為傳統假面巡遊（巴爾瓦與埃雷迪亞）及節慶銅管樂搖籃。",
      fAll: "全部 (14)", fGym: "體育館與禮堂", fCampus: "校門與課室", fLabs: "工場與電腦室", fGreen: "綠地與飯堂",
      antEyebrow: "創校於2012年2月8日 · 埃雷迪亞", antTitle: "建校歷程與歷史背景",
      antSub: "見證學院由2012年創立至今穩步發展嘅官方歷史。",
      orgEyebrow: "公共教育部 (MEP) 組織架構 · 職業技術學院", orgTitle: "學院組織架構圖",
      orgSub: "梅塞德斯北職業技術學院喺埃雷迪亞省區域教育司第02學區下嘅正式架構。",
      idEyebrow: "辦學宗旨", idTitle: "使命、願景、總體目標與核心價值",
      idSub: "遵循哥斯達黎加《基礎教育法》嘅育人方針與品格根基。",
      mTag: "使命", mTitle: "學院使命",
      mBody: "本校涵蓋初中第三週期同職業技術高中，培育具備優良人文品格、創新思維與創業才能嘅未來專業人才。",
      vTag: "願景", vTitle: "發展願景",
      vBody: "為埃雷迪亞省年青人提供優質全面教育，發揮職業潛能，共創和平文化。",
      oTag: "目標", oTitle: "總體目標",
      oBody: "實踐哥斯達黎加《基礎教育法》嘅教育目標，培育能勝任職場及升學挑戰嘅人才。",
      valTag: "八大核心價值", valTitle: "學院核心價值",
      valSub: "貫穿課堂學習、工場實習、體育活動同社區共融：",
      espEyebrow: "公共教育部認可課程", espTitle: "初中第三週期與第四週期職業技術高中",
      espSub: "公共教育部認可全日制日間課程：初中第三週期（7–9年級探索實習）及第四週期職業技術高中（10–12年級七大技術專業）。",
      newsEyebrow: "官方資訊公開 · MEP", newsTitle: "校園新聞、官方通告與校規",
      newsSub: "查閱最新學年公告、家長通告、七年級入學程序及2026年校規文件。",
      locEyebrow: "直接聯絡與導航", locTitle: "GPS位置、Google地圖與查詢表格",
      locSub: "哥斯達黎加埃雷迪亞省梅塞德斯北天主教堂以北400米。",
      formTitle: "✉️ 學院查詢表格", formSub: "直接將查詢寄到MEP官方電郵。",
      lblName: "姓名", lblEmail: "電郵地址", lblSubject: "查詢主題", lblMsg: "訊息內容",
      btnSend: "發送至MEP官方電郵",
      ftrOrg: "© 梅塞德斯北職業技術學院 · 創校於2012年",
      ftrMep: "哥斯達黎加公共教育部 (MEP) · 哥斯達黎加政府 · 埃雷迪亞省區域教育司 · 第02學區",
      footerCredits: "關於本網站：由教師兼資訊專家 Max Salazar Sánchez (BDS <devs>) 負責官方設計與開發。"
    }
  };

  /* Cobertura exhaustiva del 100 % de tarjetas, descripciones, organigrama, antecedentes, especialidades y botones */
  var FULL_TEXT_DICT = {
    "Entrada Principal": { en: "Main Entrance", fr: "Entrée Principale", pt: "Entrada Principal", de: "Haupteingang", it: "Ingresso Principale", zh: "校园正门", yue: "校園正門" },
    "Fachada del Colegio": { en: "School Facade", fr: "Façade de l'Établissement", pt: "Fachada do Colégio", de: "Schulfassade", it: "Facciata dell'Istituto", zh: "学院主建筑外貌", yue: "學院主樓外貌" },
    "Acceso oficial 400 m norte de la Iglesia Católica de Mercedes Norte, Heredia.": {
      en: "Official entrance located 400 m north of the Catholic Church of Mercedes Norte, Heredia.",
      fr: "Accès officiel situé à 400 m au nord de l'Église Catholique de Mercedes Norte, Heredia.",
      pt: "Acesso oficial situado a 400 m ao norte da Igreja Católica de Mercedes Norte, Heredia.",
      de: "Offizieller Eingang 400 m nördlich der katholischen Kirche von Mercedes Norte, Heredia.",
      it: "Accesso ufficiale a 400 m a nord della Chiesa Cattolica di Mercedes Norte, Heredia.",
      zh: "官方正门位于埃雷迪亚省梅塞德斯北天主教堂以北400米处。",
      yue: "官方正門位於埃雷迪亞梅塞德斯北天主教堂以北400米。"
    },
    "Deporte y Recreación": { en: "Sports & Recreation", fr: "Sport et Loisirs", pt: "Esporte e Recreação", de: "Sport & Freizeit", it: "Sport e Ricreazione", zh: "体育与休闲", yue: "體育與康樂" },
    "Cancha Deportiva": { en: "Sports Court", fr: "Terrain de Sport", pt: "Quadra Esportiva", de: "Sportplatz", it: "Campo Sportivo", zh: "多功能球场", yue: "多用途球場" },
    "Espacio techado y ventilado para fútbol sala, baloncesto, voleibol y convivencia.": {
      en: "A covered, well-ventilated court for futsal, basketball, volleyball, and student gatherings.",
      fr: "Un espace couvert et aéré destiné au futsal, au basket-ball, au volley-ball et à la vie scolaire.",
      pt: "Espaço coberto e arejado para futsal, basquetebol, voleibol e integração estudantil.",
      de: "Überdachte und belüftete Anlage für Futsal, Basketball, Volleyball und Gemeinschaft.",
      it: "Spazio coperto e ventilato per calcio a 5, pallacanestro, pallavolo e convivenza.",
      zh: "宽敞通风的室内场地，适用于五人制足球、篮球、排球及校园活动。",
      yue: "寬敞通風嘅有蓋場地，適合五人足球、籃球、排球同校園活動。"
    },
    "Graduaciones": { en: "Graduations", fr: "Remises de Diplômes", pt: "Formaturas", de: "Abschlussfeiern", it: "Cerimonie di Diploma", zh: "毕业典礼", yue: "畢業典禮" },
    "Auditorio Institucional": { en: "Institutional Auditorium", fr: "Auditorium Institutionnel", pt: "Auditório Institucional", de: "Schulauditorium", it: "Auditorium Istituzionale", zh: "学院礼堂", yue: "學院禮堂" },
    "Sala audiovisual equipada para ceremonias de graduación, foros y charlas empresariales.": {
      en: "An audiovisual hall equipped for graduation ceremonies, academic forums, and industry talks.",
      fr: "Une salle audiovisuelle équipée pour les remises de diplômes, forums et conférences.",
      pt: "Sala audiovisual equipada para cerimônias de formatura, fóruns e palestras empresariais.",
      de: "Ausgestatteter Saal für Abschlussfeiern, Fachforen und Unternehmensvorträge.",
      it: "Sala audiovisiva attrezzata per cerimonie di diploma, forum e incontri aziendali.",
      zh: "配备视听设备的礼堂，用于毕业典礼、学术论坛及企业宣讲。",
      yue: "配備視聽設備嘅禮堂，適合畢業典禮、論壇同企業講座。"
    },
    "Accesibilidad Ley 7600": { en: "Accessibility Law 7600", fr: "Accessibilité Loi 7600", pt: "Acessibilidade Lei 7600", de: "Barrierefreiheit (Gesetz 7600)", it: "Accessibilità Legge 7600", zh: "7600号法案无障碍设施", yue: "第7600號法案無障礙設施" },
    "Edificios, Rampas y Escaleras": { en: "Buildings, Ramps & Stairways", fr: "Bâtiments, Rampes et Escaliers", pt: "Edifícios, Rampas e Escadas", de: "Gebäude, Rampen & Treppen", it: "Edifici, Rampe e Scale", zh: "教学楼、坡道与楼梯", yue: "教學樓、斜道與樓梯" },
    "Pabellones conectados mediante rampas inclusivas, escaleras seguras y pasos techados.": {
      en: "Academic wings linked by universal-access ramps, safe stairways, and covered walkways.",
      fr: "Pavillons reliés par des rampes accessibles, des escaliers sécurisés et des passages couverts.",
      pt: "Pavilhões interligados por rampas inclusivas, escadas seguras e passarelas cobertas.",
      de: "Durch barrierefreie Rampen, sichere Treppen und überdachte Wege verbundene Gebäude.",
      it: "Padiglioni collegati da rampe accessibili, scale sicure e percorsi coperti.",
      zh: "各教学楼由无障碍坡道、安全楼梯和遮雨连廊紧密相连。",
      yue: "各教學大樓由無障礙斜道、安全樓梯同有蓋走廊相連。"
    },
    "Aulas Académicas": { en: "Academic Classrooms", fr: "Salles de Classe", pt: "Salas Acadêmicas", de: "Unterrichtsräume", it: "Aule Accademiche", zh: "学术教室", yue: "學術課室" },
    "Pabellones de Aulas": { en: "Classroom Pavilions", fr: "Pavillons de Cours", pt: "Pavilhões de Salas", de: "Klassentrakte", it: "Padiglioni delle Aule", zh: "教学楼群", yue: "課室大樓" },
    "Aulas amplias y ventiladas para la formación académica integral de III y IV Ciclo.": {
      en: "Spacious, naturally ventilated classrooms supporting comprehensive III and IV Cycle education.",
      fr: "Salles de classe spacieuses et aérées dédiées à la formation intégrale des IIIe et IVe Cycles.",
      pt: "Salas de aula amplas e ventiladas para a formação acadêmica integral do III e IV Ciclos.",
      de: "Geräumige, gut belüftete Klassenräume für die ganzheitliche Sekundarbildung.",
      it: "Aule ampie e ventilate per la formazione accademica integrale del III e IV Ciclo.",
      zh: "宽敞通风的教室，服务初中与高中阶段全面学术教学。",
      yue: "寬敞通風嘅課室，配合初中同高中全面學術培訓。"
    },
    "Infraestructura": { en: "Infrastructure", fr: "Infrastructure", pt: "Infraestrutura", de: "Infrastruktur", it: "Infrastruttura", zh: "校园基建", yue: "校園基建" },
    "Corredores Techados": { en: "Covered Walkways", fr: "Allées Couvertes", pt: "Corredores Cobertos", de: "Überdachte Gänge", it: "Corridoi Coperti", zh: "遮雨连廊", yue: "有蓋走廊" },
    "Circulación limpia, ordenada y segura para toda nuestra comunidad educativa.": {
      en: "Clean, well-organized, and secure circulation corridors for our entire educational community.",
      fr: "Des couloirs de circulation propres, ordonnés et sûrs pour l'ensemble de la communauté éducative.",
      pt: "Circulação limpa, organizada e segura para toda a nossa comunidade escolar.",
      de: "Saubere, geordnete und sichere Verbindungswege für die gesamte Schulgemeinschaft.",
      it: "Percorsi puliti, ordinati e sicuri per l'intera comunità scolastica.",
      zh: "整洁、有序、安全的校园通道，服务全体师生。",
      yue: "整潔有序且安全嘅校園通道，服務全體師生。"
    },
    "Tecnología": { en: "Technology", fr: "Technologie", pt: "Tecnologia", de: "Technologie", it: "Tecnologia", zh: "现代科技", yue: "現代科技" },
    "Laboratorios de Cómputo": { en: "Computer Laboratories", fr: "Laboratoires Informatiques", pt: "Laboratórios de Informática", de: "Computerlabore", it: "Laboratori Informatici", zh: "计算机实验室", yue: "電腦實驗室" },
    "Equipamiento tecnológico actualizado para prácticas técnicas y certificaciones.": {
      en: "Up-to-date computing equipment supporting hands-on technical practice and certifications.",
      fr: "Un équipement informatique moderne consacré aux travaux pratiques et aux certifications.",
      pt: "Equipamentos tecnológicos atualizados para práticas técnicas e certificações.",
      de: "Aktuelle IT-Ausstattung für praxisnahe Übungen und Zertifizierungen.",
      it: "Dotazioni tecnologiche aggiornate per esercitazioni pratiche e certificazioni.",
      zh: "配备现代化计算机设备，支撑专业实训与技术认证。",
      yue: "配備現代電腦設備，支援專業實習同技術認證。"
    },
    "Informática": { en: "Information Technology", fr: "Informatique", pt: "Informática", de: "Informatik", it: "Informatica", zh: "信息技术", yue: "資訊科技" },
    "Desarrollo Web y Ciberseguridad": { en: "Web Development & Cybersecurity", fr: "Développement Web et Cybersécurité", pt: "Desenvolvimento Web e Cibersegurança", de: "Webentwicklung & Cybersicherheit", it: "Sviluppo Web e Cybersicurezza", zh: "网页开发与网络安全", yue: "網頁開發與網絡安全" },
    "Entorno práctico para programación, diseño web seguro y defensa de redes.": {
      en: "A practical environment for programming, secure web architecture, and network defense.",
      fr: "Un environnement pratique dédié à la programmation, au web sécurisé et à la défense des réseaux.",
      pt: "Ambiente prático voltado à programação, ao design web seguro e à defesa de redes.",
      de: "Praxisumgebung für Programmierung, sichere Webentwicklung und Netzwerkschutz.",
      it: "Ambiente pratico per programmazione, progettazione web sicura e difesa delle reti.",
      zh: "面向编程开发、安全网页架构与网络防御的专业实训空间。",
      yue: "專注程式編寫、安全網頁設計同網絡防禦嘅實習環境。"
    },
    "Talleres Técnicos": { en: "Technical Workshops", fr: "Ateliers Techniques", pt: "Oficinas Técnicas", de: "Fachwerkstätten", it: "Officine Tecniche", zh: "技术车间", yue: "技術工場" },
    "Taller de Electrónica Industrial": { en: "Industrial Electronics Workshop", fr: "Atelier d'Électronique Industrielle", pt: "Oficina de Eletrônica Industrial", de: "Werkstatt für Industrieelektronik", it: "Officina di Elettronica Industriale", zh: "工业电子实训室", yue: "工業電子實習工場" },
    "Bancos de prueba, instrumentación electrónica y seguridad ocupacional en taller.": {
      en: "Test benches, electronic instrumentation, and occupational safety standards in every workshop.",
      fr: "Bancs d'essai, instrumentation électronique et sécurité au travail au cœur de l'atelier.",
      pt: "Bancadas de teste, instrumentação eletrônica e segurança ocupacional em oficina.",
      de: "Prüfstände, elektronische Messtechnik und Arbeitssicherheit in der Werkstatt.",
      it: "Banchi di prova, strumentazione elettronica e sicurezza sul lavoro in officina.",
      zh: "配备实验台、电子测试仪器及严格的职业安全防护规范。",
      yue: "配備實驗台、電子檢測儀器同嚴格職安規範。"
    },
    "Idiomas": { en: "Languages", fr: "Langues", pt: "Idiomas", de: "Sprachen", it: "Lingue", zh: "语言教学", yue: "語言教學" },
    "Laboratorio de Inglés": { en: "English Language Lab", fr: "Laboratoire d'Anglais", pt: "Laboratório de Inglês", de: "Englisch-Sprachlabor", it: "Laboratorio di Inglese", zh: "英语语言实验室", yue: "英語語言實驗室" },
    "Formación bilingüe orientada a centros de servicios y proyección profesional global.": {
      en: "Bilingual training tailored for service centers and international career readiness.",
      fr: "Une formation bilingue tournée vers les centres de services et le rayonnement international.",
      pt: "Formação bilíngue voltada a centros de serviços e projeção profissional internacional.",
      de: "Zweisprachige Ausbildung für internationale Dienstleistungszentren und Karrierechancen.",
      it: "Formazione bilingue orientata ai centri servizi e alla proiezione internazionale.",
      zh: "面向国际服务中心与全球职场竞争力的双语语言训练。",
      yue: "面向國際服務中心同全球職場發展嘅雙語培訓。"
    },
    "Entorno Saludable": { en: "Healthy Environment", fr: "Cadre Sain", pt: "Ambiente Saudável", de: "Gesunde Umgebung", it: "Ambiente Sano", zh: "生态校园", yue: "健康校園" },
    "Zonas Verdes y Plaza": { en: "Green Spaces & Lawn Plaza", fr: "Espaces Verts et Esplanade", pt: "Áreas Verdes e Praça", de: "Grünflächen & Schulhof", it: "Aree Verdi e Piazza", zh: "绿地与草坪广场", yue: "綠化地帶與草坪廣場" },
    "Áreas verdes con zacate y jardines cuidados que promueven cultura ambiental y paz.": {
      en: "Well-tended lawns and gardens that nurture environmental stewardship and peaceful coexistence.",
      fr: "Des pelouses et jardins soignés qui encouragent la conscience écologique et la sérénité.",
      pt: "Gramados e jardins cuidados que promovem a consciência ambiental e a cultura de paz.",
      de: "Gepflegte Rasenflächen und Gärten für Umweltbewusstsein und friedliches Miteinander.",
      it: "Prati e giardini curati che promuovono la cultura ambientale e la pace.",
      zh: "精心养护的草坪与花园，培育环保意识与宁静和谐氛围。",
      yue: "悉心打理嘅草坪同花園，推動環保意識同和平共處。"
    },
    "Bienestar PANEA": { en: "PANEA Student Dining", fr: "Restauration Scolaire PANEA", pt: "Bem-Estar PANEA", de: "Schulverpflegung PANEA", it: "Mensa Scolastica PANEA", zh: "PANEA 学生营养福利", yue: "PANEA 學生膳食福利" },
    "Comedor Estudiantil": { en: "Student Dining Hall", fr: "Réfectoire Scolaire", pt: "Refeitório Estudantil", de: "Schulmensa", it: "Mensa Studentesca", zh: "学生餐厅", yue: "學生飯堂" },
    "Servicio de alimentación estudiantil digno, limpio y ordenado para la permanencia escolar.": {
      en: "Dignified, clean, and well-managed student meal service supporting academic retention.",
      fr: "Un service de restauration scolaire digne, propre et organisé favorisant la réussite éducative.",
      pt: "Serviço de alimentação escolar digno, limpo e organizado em apoio à permanência estudantil.",
      de: "Saubere und gepflegte Schulverpflegung zur nachhaltigen Förderung des Lernerfolgs.",
      it: "Servizio mensa dignitoso, pulito e ordinato a sostegno della permanenza scolastica.",
      zh: "整洁有序、健康营养的学生餐饮服务，保障学生安心就学。",
      yue: "整潔有序且健康嘅學生膳食服務，支援同學安心學習。"
    },
    "8 Feb 2012 · Fundación": { en: "Feb 8, 2012 · Founding", fr: "8 fév. 2012 · Fondation", pt: "8 fev. 2012 · Fundação", de: "8. Feb. 2012 · Gründung", it: "8 feb 2012 · Fondazione", zh: "2012年2月8日 · 建校", yue: "2012年2月8日 · 創校" },
    "Primeros Pasos": { en: "First Steps", fr: "Les Débuts", pt: "Primeiros Passos", de: "Erste Schritte", it: "I Primi Passi", zh: "创校起步", yue: "創校起步" },
    "Abril 2012 · Sede Propia": { en: "April 2012 · Permanent Campus", fr: "Avril 2012 · Campus Propre", pt: "Abril 2012 · Sede Própria", de: "April 2012 · Eigener Campus", it: "Aprile 2012 · Sede Propria", zh: "2012年4月 · 自建校舍", yue: "2012年4月 · 興建校舍" },
    "Construcción en Firme": { en: "Campus Construction", fr: "Construction du Campus", pt: "Construção da Sede", de: "Campusbau", it: "Costruzione della Sede", zh: "正式动工建设", yue: "正式動工興建" },
    "2019 · Consolidación": { en: "2019 · Consolidation", fr: "2019 · Consolidation", pt: "2019 · Consolidação", de: "2019 · Konsolidierung", it: "2019 · Consolidamento", zh: "2019年 · 全面壮大", yue: "2019年 · 穩步壯大" },
    "Prestigio en Heredia": { en: "Regional Distinction", fr: "Rayonnement à Heredia", pt: "Prestígio em Heredia", de: "Ansehen in Heredia", it: "Prestigio a Heredia", zh: "埃雷迪亚省声誉卓著", yue: "埃雷迪亞省備受讚譽" },
    "2026 · Innovación": { en: "2026 · Innovation", fr: "2026 · Innovation", pt: "2026 · Inovação", de: "2026 · Innovation", it: "2026 · Innovazione", zh: "2026年 · 创新前沿", yue: "2026年 · 數碼創新" },
    "Campus Moderno y Digital": { en: "Modern & Digital Campus", fr: "Campus Moderne et Numérique", pt: "Campus Moderno e Digital", de: "Moderner Digitaler Campus", it: "Campus Moderno e Digitale", zh: "现代化数字校园", yue: "現代化數碼校園" },
    "Iniciamos labores en el salón comunal con 167 estudiantes (102 en III Ciclo y 65 en IV Ciclo), bajo la dirección inicial de la MSc. Laura Ramón Elizondo, 21 docentes y 11 administrativos.": {
      en: "We began classes at the local community hall with 167 students (102 in III Cycle and 65 in IV Cycle), led by founding principal MSc. Laura Ramón Elizondo, 21 teachers, and 11 administrative staff.",
      fr: "Nous avons débuté dans la salle communale avec 167 élèves (102 au IIIe Cycle et 65 au IVe Cycle), sous la direction de MSc. Laura Ramón Elizondo, 21 enseignants et 11 administratifs.",
      pt: "Iniciamos as atividades no salão comunitário com 167 estudantes (102 no III Ciclo e 65 no IV Ciclo), sob a direção inicial da MSc. Laura Ramón Elizondo, 21 docentes e 11 administrativos.",
      de: "Der Unterricht begann im Gemeindesaal mit 167 Lernenden unter Gründungsdirektorin MSc. Laura Ramón Elizondo, 21 Lehrkräften und 11 Verwaltungsmitarbeitenden.",
      it: "Abbiamo avviato le lezioni nel salone comunitario con 167 studenti, guidati dalla direttrice MSc. Laura Ramón Elizondo, 21 docenti e 11 membri del personale.",
      zh: "学院最初在社区礼堂开学，招收167名学生，由创校校长 Laura Ramón Elizondo 硕士与21名教师、11名行政人员共同开启办学征程。",
      yue: "學院最初喺社區禮堂開課，招收167名學生，由創校校長 Laura Ramón Elizondo 碩士帶領21位教師同11位職員啟航。"
    },
    "Con el impulso de la Junta Administrativa de la Escuela Figueres Ferrer, la DIEE y el MEP, comenzó la primera etapa constructiva 400 m norte de la Iglesia Católica de Mercedes Norte.": {
      en: "With the support of the Figueres Ferrer School Board, DIEE, and MEP, first-phase construction began 400 m north of the Catholic Church of Mercedes Norte.",
      fr: "Avec l'appui du Conseil de l'école Figueres Ferrer, de la DIEE et du MEP, la première phase de construction a débuté à 400 m au nord de l'Église Catholique.",
      pt: "Com o apoio da Junta Administrativa da Escola Figueres Ferrer, da DIEE e do MEP, iniciou-se a primeira etapa construtiva a 400 m ao norte da Igreja Católica.",
      de: "Mit Unterstützung der Schulbehörde Figueres Ferrer, der DIEE und des MEP begann der erste Bauabschnitt 400 m nördlich der Kirche.",
      it: "Con il sostegno del Consiglio della Scuola Figueres Ferrer, della DIEE e del MEP, è iniziata la prima fase costruttiva a 400 m a nord della Chiesa.",
      zh: "在 Figueres Ferrer 学校理事会、DIEE 与公共教育部 (MEP) 支持下，一期校舍工程于梅塞德斯北天主教堂以北400米破土动工。",
      yue: "喺 Figueres Ferrer 學校理事會、DIEE 同 MEP 支持下，第一期校舍喺梅塞德斯北天主教堂以北400米正式動工。"
    },
    "Posicionado entre los mejores colegios técnicos de Heredia, consolidando 7 especialidades técnicas y una población cercana a los 700 estudiantes.": {
      en: "Ranked among Heredia's leading technical high schools, consolidating 7 technical specialties and nearly 700 enrolled students.",
      fr: "Classé parmi les meilleurs lycées techniques d'Heredia, réunissant 7 spécialités techniques et près de 700 élèves.",
      pt: "Consolidado entre os melhores colégios técnicos de Heredia, com 7 especialidades técnicas e cerca de 700 estudantes.",
      de: "Etabliert unter den führenden technischen Schulen Heredias mit 7 Fachrichtungen und rund 700 Schülerinnen und Schülern.",
      it: "Affermatosi tra i migliori istituti tecnici di Heredia con 7 specializzazioni tecniche e circa 700 studenti.",
      zh: "跻身埃雷迪亚省顶尖技术中学行列，建成7大技术专业，在校生规模近700人。",
      yue: "躋身埃雷迪亞省頂尖技術中學之列，穩固7大技術專業，學生人數接近700人。"
    },
    "Infraestructura moderna, formación multilingüe, alianzas empresariales y proyección educativa digital hacia pracTICA.": {
      en: "Modern infrastructure, multilingual training, corporate partnerships, and digital educational integration with pracTICA.",
      fr: "Infrastructure moderne, formation multilingue, partenariats d'entreprise et intégration numérique avec pracTICA.",
      pt: "Infraestrutura moderna, formação multilíngue, parcerias empresariais e projeção educacional digital rumo à pracTICA.",
      de: "Moderne Infrastruktur, mehrsprachige Bildung, Unternehmenspartnerschaften und digitale Anbindung an pracTICA.",
      it: "Infrastruttura moderna, formazione multilingue, alleanze aziendali e integrazione digitale con pracTICA.",
      zh: "现代化校园设施、多语种培养、深度校企合作以及与 pracTICA 的数字教育联动。",
      yue: "現代化設施、多語言培訓、企業合作夥伴關係以及與 pracTICA 嘅數碼教育銜接。"
    },
    "Ministerio de Educación Pública (MEP)": { en: "Ministry of Public Education (MEP)", fr: "Ministère de l'Éducation Publique (MEP)", pt: "Ministério da Educação Pública (MEP)", de: "Ministerium für Öffentliche Bildung (MEP)", it: "Ministero della Pubblica Istruzione (MEP)", zh: "哥斯达黎加公共教育部 (MEP)", yue: "哥斯達黎加公共教育部 (MEP)" },
    "Dirección Regional de Enseñanza Heredia · Supervisión Educativa Circuito 02": {
      en: "Regional Directorate of Education Heredia · Circuit 02 Educational Supervision",
      fr: "Direction Régionale d'Enseignement Heredia · Supervision Éducative Circuit 02",
      pt: "Direção Regional de Ensino Heredia · Supervisão Educativa Circuito 02",
      de: "Regionale Bildungsdirektion Heredia · Schulaufsicht Bezirk 02",
      it: "Direzione Regionale dell'Istruzione Heredia · Supervisione Circuito 02",
      zh: "埃雷迪亚省区域教育司 · 第02学区教育督导",
      yue: "埃雷迪亞省區域教育司 · 第02學區教育督導"
    },
    "Junta Administrativa": { en: "Administrative Board", fr: "Conseil d'Administration", pt: "Junta Administrativa", de: "Verwaltungsrat", it: "Consiglio Amministrativo", zh: "行政管理委员会", yue: "行政管理委員會" },
    "Administración de recursos, infraestructura y comedor (Decreto N.° 38249-MEP)": {
      en: "Financial management, campus infrastructure, and student dining (Decree No. 38249-MEP)",
      fr: "Gestion des ressources, des infrastructures et du réfectoire (Décret n° 38249-MEP)",
      pt: "Gestão de recursos, infraestrutura e refeitório (Decreto n.º 38249-MEP)",
      de: "Ressourcen-, Infrastruktur- und Mensaverwaltung (Dekret Nr. 38249-MEP)",
      it: "Gestione risorse, infrastrutture e mensa (Decreto n. 38249-MEP)",
      zh: "统筹经费管理、基建维护与学生餐厅（第38249-MEP号法令）",
      yue: "統籌資源、基建同飯堂管理（第38249-MEP號法令）"
    },
    "Dirección Institucional": { en: "School Principal's Office", fr: "Direction de l'Établissement", pt: "Direção Institucional", de: "Schulleitung", it: "Direzione Scolastica", zh: "校长室与行政领导", yue: "校長室與行政領導" },
    "Conducción académica, técnica y administrativa del CTP Mercedes Norte": {
      en: "Academic, technical, and administrative leadership of CTP Mercedes Norte",
      fr: "Direction académique, technique et administrative du CTP Mercedes Norte",
      pt: "Condução acadêmica, técnica e administrativa do CTP Mercedes Norte",
      de: "Akademische, technische und administrative Leitung des CTP Mercedes Norte",
      it: "Guida accademica, tecnica e amministrativa del CTP Mercedes Norte",
      zh: "全面负责学院学术、技术教学与行政管理工作",
      yue: "全面統籌學院學術、技術同行政管理工作"
    },
    "Gobierno Estudiantil y Coopeconvivir R.L.": { en: "Student Government & Coopeconvivir R.L.", fr: "Gouvernement Étudiant et Coopeconvivir R.L.", pt: "Grêmio Estudantil e Coopeconvivir R.L.", de: "Schülervertretung & Coopeconvivir R.L.", it: "Governo Studentesco e Coopeconvivir R.L.", zh: "学生自治会与 Coopeconvivir 合作社", yue: "學生會與 Coopeconvivir 合作社" },
    "Liderazgo juvenil, participación democrática y cooperativismo escolar": {
      en: "Youth leadership, democratic participation, and student cooperativism",
      fr: "Leadership des jeunes, participation démocratique et coopérativisme scolaire",
      pt: "Liderança estudantil, participação democrática e cooperativismo escolar",
      de: "Jugendführung, demokratische Teilhabe und Schülergenossenschaft",
      it: "Leadership giovanile, partecipazione democratica e cooperativismo scolastico",
      zh: "青年领导力、民主参与及校园合作社实践",
      yue: "青年領袖培育、民主參與同校園合作精神"
    },
    "Consejo de Profesores": { en: "Faculty Council", fr: "Conseil des Professeurs", pt: "Conselho de Professores", de: "Lehrerkonferenz", it: "Collegio dei Docenti", zh: "教师委员会", yue: "教師委員會" },
    "Órgano técnico-pedagógico colegiado": { en: "Collegiate technical-pedagogical body", fr: "Organe collégial technico-pédagogique", pt: "Órgão técnico-pedagógico colegiado", de: "Kollegiales pädagogisches Fachgremium", it: "Organo collegiale tecnico-pedagogico", zh: "集体教学与教研决策机构", yue: "集體教學同教研決策機構" },
    "Comité de Evaluación": { en: "Assessment Committee", fr: "Comité d'Évaluation", pt: "Comitê de Avaliação", de: "Bewertungsausschuss", it: "Comitato di Valutazione", zh: "学业评估委员会", yue: "學業評估委員會" },
    "Aplicación del Reglamento de Evaluación de los Aprendizajes (REA)": { en: "Implementation of the Learning & Conduct Assessment Regulations (REAC · Decree 45509-MEP, 2026)", fr: "Application du Règlement d'Évaluation des Apprentissages et de la Conduite (REAC 2026)", pt: "Aplicação do Regulamento de Avaliação das Aprendizagens e da Conduta (REAC 2026)", de: "Umsetzung der Lern- und Verhaltensbewertungsverordnung (REAC 2026)", it: "Applicazione del Regolamento di Valutazione e Condotta (REAC 2026)", zh: "落实公共教育部学业与品行评估条例 (REAC 2026)", yue: "執行公共教育部學業與操行評估條例 (REAC 2026)" },
    "Comité de Apoyo Educativo": { en: "Educational Support Committee", fr: "Comité de Soutien Éducatif", pt: "Comitê de Apoio Educativo", de: "Ausschuss für Bildungsförderung", it: "Comitato di Supporto Educativo", zh: "教育支援委员会", yue: "教育支援委員會" },
    "Inclusión educativa y accesibilidad universal (Ley N.° 7600)": { en: "Inclusive education and universal accessibility (Law No. 7600)", fr: "Inclusion éducative et accessibilité universelle (Loi n° 7600)", pt: "Inclusão educativa e acessibilidade universal (Lei n.º 7600)", de: "Inklusive Bildung und Barrierefreiheit (Gesetz Nr. 7600)", it: "Inclusione educativa e accessibilità universale (Legge n. 7600)", zh: "融合教育与无障碍通用支持（第7600号法案）", yue: "共融教育同無障礙通用支援（第7600號法案）" },
    "Comisión de Gestión del Riesgo": { en: "Risk Management Committee", fr: "Commission de Gestion des Risques", pt: "Comissão de Gestão de Riscos", de: "Risikomanagement-Kommission", it: "Commissione Gestione Rischi", zh: "风险管理委员会", yue: "風險管理委員會" },
    "Seguridad institucional, salud ocupacional y protocolos de emergencia": { en: "Campus safety, occupational health, and emergency response protocols", fr: "Sécurité de l'établissement, santé au travail et protocoles d'urgence", pt: "Segurança institucional, saúde ocupacional e protocolos de emergência", de: "Schulsicherheit, Arbeitsschutz und Notfallprotokolle", it: "Sicurezza scolastica, salute occupazionale e protocolli di emergenza", zh: "校园安全、职业健康与应急响应预案", yue: "校園安全、職業健康同應急預案" },
    "Coordinación Técnica": { en: "Technical Coordination", fr: "Coordination Technique", pt: "Coordenação Técnica", de: "Technische Koordination", it: "Coordinamento Tecnico", zh: "技术教学协调处", yue: "技術教學協調處" },
    "7 Especialidades Técnico Medio y Talleres Exploratorios III Ciclo": { en: "7 Technical High School Specialties & III Cycle Exploratory Workshops", fr: "7 Spécialités Techniques et Ateliers Exploratoires du IIIe Cycle", pt: "7 Especialidades Técnicas e Oficinas Exploratórias do III Ciclo", de: "7 Technische Fachrichtungen & Orientierungswerkstätten", it: "7 Specializzazioni Tecniche e Laboratori Esplorativi", zh: "统筹七大中级技术专业与初中探索实训", yue: "統籌七大技術專業同初中探索實習" },
    "Coordinación con la Empresa": { en: "Industry Liaison Office", fr: "Coordination avec les Entreprises", pt: "Coordenação com Empresas", de: "Unternehmenskooperation", it: "Rapporti con le Imprese", zh: "校企合作协调处", yue: "校企合作協調處" },
    "Vinculación empresarial, práctica supervisada y formación dual": { en: "Corporate partnerships, supervised internships, and dual education", fr: "Partenariats d'entreprise, stages supervisés et formation duale", pt: "Vínculo empresarial, estágio supervisionado e educação dual", de: "Unternehmensvernetzung, betreute Praktika und duale Ausbildung", it: "Collaborazioni aziendali, tirocini supervisionati e formazione duale", zh: "企业对接、顶岗实习与双元制技术培养", yue: "企業對接、指導實習同雙元制技術培訓" },
    "Coordinación Académica": { en: "Academic Coordination", fr: "Coordination Académique", pt: "Coordenação Acadêmica", de: "Akademische Koordination", it: "Coordinamento Accademico", zh: "学术教学协调处", yue: "學術教學協調處" },
    "Departamentos académicos de III Ciclo y Educación Diversificada": { en: "Academic departments for Lower and Upper Secondary education", fr: "Départements académiques du IIIe Cycle et de l'Enseignement Diversifié", pt: "Departamentos acadêmicos do III Ciclo e Ensino Diversificado", de: "Fachbereiche für Sekundarstufe I und II", it: "Dipartimenti accademici del III Ciclo e Istruzione Superiore", zh: "统筹初中与高中阶段各基础学科教研组", yue: "統籌初中同高中各基礎學科教研組" },
    "Educación Diversificada Técnica (IV Ciclo)": { en: "Technical Upper Secondary (IV Cycle)", fr: "Enseignement Diversifié Technique (IVe Cycle)", pt: "Educação Diversificada Técnica (IV Ciclo)", de: "Technische Oberstufe (IV. Zyklus)", it: "Istruzione Tecnica Diversificata (IV Ciclo)", zh: "第四周期职业技术高中", yue: "第四週期職業技術高中" },
    "Educación Diversificada Técnica": { en: "Technical Diversified Education", fr: "Enseignement Diversifié Technique", pt: "Educação Diversificada Técnica", de: "Technische Oberstufe", it: "Istruzione Tecnica Diversificata", zh: "职业技术高中教育", yue: "職業技術高中教育" },
    "Formación de Técnico Medio en 10.°, 11.° y 12.° año": { en: "Technical High School formation across Grades 10, 11 & 12", fr: "Formation de Technicien Moyen en 10e, 11e et 12e années", pt: "Formação de Técnico Médio nos 10.º, 11.º e 12.º anos", de: "Technische Fachausbildung in den Klassen 10, 11 und 12", it: "Formazione di Tecnico Medio nel 10°, 11° e 12° anno", zh: "10、11、12年级中级职业技术培养", yue: "10、11、12年級中級職業技術培訓" },
    "Departamento de Orientación": { en: "Guidance & Counseling Department", fr: "Département d'Orientation", pt: "Departamento de Orientação", de: "Studien- und Berufsberatung", it: "Dipartimento di Orientamento", zh: "学生指导与职业规划部", yue: "學生輔導與生涯規劃部" },
    "Orientación vocacional, prevención y bienestar estudiantil": { en: "Vocational guidance, prevention, and student well-being", fr: "Orientation professionnelle, prévention et bien-être des élèves", pt: "Orientação vocacional, prevenção e bem-estar estudantil", de: "Berufsorientierung, Prävention und Schülerwohl", it: "Orientamento professionale, prevenzione e benessere studentesco", zh: "职业规划指导、预防教育与学生身心健康支持", yue: "升學就業指導、預防輔導同學生身心健康支援" },
    "Auxiliares y Secretaría": { en: "Administrative Staff & Secretariat", fr: "Secrétariat et Auxiliaires", pt: "Secretaria e Auxiliares", de: "Sekretariat & Verwaltung", it: "Segreteria e Ausiliari", zh: "教务秘书与行政辅助", yue: "秘書處與行政輔助" },
    "Atención a familias, matrícula, expedientes y apoyo administrativo": { en: "Family assistance, enrollment, academic records, and administrative support", fr: "Accueil des familles, inscriptions, dossiers et soutien administratif", pt: "Atendimento às famílias, matrículas, registros e apoio administrativo", de: "Familienservice, Einschreibung, Akten und Verwaltungsunterstützung", it: "Assistenza alle famiglie, iscrizioni, archivi e supporto amministrativo", zh: "家长接待、入学注册、学籍档案及日常行政服务", yue: "家長接待、入學註冊、學籍檔案同日常行政支援" },
    "Biblioteca (CRA) y Laboratorios": { en: "Library (CRA) & Laboratories", fr: "Bibliothèque (CRA) et Laboratoires", pt: "Biblioteca (CRA) e Laboratórios", de: "Bibliothek (CRA) & Labore", it: "Biblioteca (CRA) e Laboratori", zh: "图书馆 (CRA) 与专业实验室", yue: "圖書館 (CRA) 與實驗室" },
    "Recursos para el aprendizaje, cómputo y talleres especializados": { en: "Learning resources, computer labs, and specialized technical workshops", fr: "Ressources pédagogiques, informatique et ateliers spécialisés", pt: "Recursos de aprendizagem, informática e oficinas especializadas", de: "Lernressourcen, Computerlabore und Fachwerkstätten", it: "Risorse didattiche, laboratori informatici e officine specializzate", zh: "教学资源中心、计算机室与各专业实训室", yue: "學習資源中心、電腦室同各專業工場" },
    "Comedor, Seguridad y Conserjería": { en: "Dining, Security & Facilities", fr: "Réfectoire, Sécurité et Entretien", pt: "Refeitório, Segurança e Zeladoria", de: "Mensa, Sicherheit & Hausverwaltung", it: "Mensa, Sicurezza e Manutenzione", zh: "餐厅、安保与后勤维护", yue: "飯堂、保安與後勤維護" },
    "Servicio PANEA, mantenimiento, seguridad y cuido de zonas verdes": { en: "PANEA dining service, campus maintenance, security, and landscaping", fr: "Service PANEA, maintenance, sécurité et entretien des espaces verts", pt: "Serviço PANEA, manutenção, segurança e conservação das áreas verdes", de: "PANEA-Verpflegung, Instandhaltung, Sicherheit und Grünflächenpflege", it: "Servizio PANEA, manutenzione, sicurezza e cura del verde", zh: "学生膳食服务、设施运维、校园安保与绿化养护", yue: "學生膳食、校舍保養、校園保安同綠化養護" },
    "Honestidad": { en: "Honesty", fr: "Honnêteté", pt: "Honestidade", de: "Ehrlichkeit", it: "Onestà", zh: "诚实", yue: "誠實" },
    "Respeto": { en: "Respect", fr: "Respect", pt: "Respeito", de: "Respekt", it: "Rispetto", zh: "尊重", yue: "尊重" },
    "Compromiso": { en: "Commitment", fr: "Engagement", pt: "Compromisso", de: "Engagement", it: "Impegno", zh: "担当", yue: "承擔" },
    "Disciplina": { en: "Discipline", fr: "Discipline", pt: "Disciplina", de: "Disziplin", it: "Disciplina", zh: "自律", yue: "紀律" },
    "Solidaridad": { en: "Solidarity", fr: "Solidarité", pt: "Solidariedade", de: "Solidarität", it: "Solidarietà", zh: "团结", yue: "團結" },
    "Tolerancia": { en: "Tolerance", fr: "Tolérance", pt: "Tolerância", de: "Toleranz", it: "Tolleranza", zh: "包容", yue: "包容" },
    "Perseverancia": { en: "Perseverance", fr: "Persévérance", pt: "Perseverança", de: "Ausdauer", it: "Perseveranza", zh: "毅力", yue: "毅力" },
    "Trabajo en equipo": { en: "Teamwork", fr: "Travail d'équipe", pt: "Trabalho em equipe", de: "Teamarbeit", it: "Lavoro di squadra", zh: "团队协作", yue: "團隊合作" },
    "Cooperativismo Estudiantil": { en: "Student Cooperativism", fr: "Coopérativisme Scolaire", pt: "Cooperativismo Estudantil", de: "Schülergenossenschaft", it: "Cooperativismo Scolastico", zh: "学生合作社", yue: "學生合作社" },
    "Cooperativa estudiantil oficial del CTP Mercedes Norte que fomenta ahorro, liderazgo juvenil, transparencia y ayuda mutua.": {
      en: "Official student cooperative of CTP Mercedes Norte fostering savings, youth leadership, transparency, and mutual aid.",
      fr: "Coopérative étudiante officielle du CTP Mercedes Norte encourageant l'épargne, le leadership, la transparence et l'entraide.",
      pt: "Cooperativa estudantil oficial do CTP Mercedes Norte que promove poupança, liderança juvenil, transparência e ajuda mútua.",
      de: "Offizielle Schülergenossenschaft des CTP Mercedes Norte zur Förderung von Sparsamkeit, Führungskompetenz und gegenseitiger Hilfe.",
      it: "Cooperativa studentesca ufficiale del CTP Mercedes Norte per risparmio, leadership giovanile, trasparenza e solidarietà.",
      zh: "学院官方学生合作社，培养储蓄意识、青年领导力、透明治理与互助精神。",
      yue: "學院官方學生合作社，培養儲蓄習慣、青年領袖才能、透明度同互助精神。"
    },
    "Conocer Coopeconvivir →": { en: "Explore Coopeconvivir →", fr: "Découvrir Coopeconvivir →", pt: "Conhecer a Coopeconvivir →", de: "Coopeconvivir entdecken →", it: "Scopri Coopeconvivir →", zh: "了解学生合作社 →", yue: "了解學生合作社 →" },
    "Tecnología y Seguridad": { en: "Technology & Security", fr: "Technologie et Sécurité", pt: "Tecnologia e Segurança", de: "Technologie & Sicherheit", it: "Tecnologia e Sicurezza", zh: "技术与安全", yue: "科技與安全" },
    "Ciberseguridad": { en: "Cybersecurity", fr: "Cybersécurité", pt: "Cibersegurança", de: "Cybersicherheit", it: "Sicurezza Informatica", zh: "网络安全", yue: "網絡安全" },
    "Protección de activos de información, análisis de amenazas, seguridad en redes y defensa de infraestructuras digitales.": {
      en: "Protection of information assets, threat analysis, network security, and defense of digital infrastructures.",
      fr: "Protection des actifs informationnels, analyse des menaces, sécurité des réseaux et défense des infrastructures numériques.",
      pt: "Proteção de ativos de informação, análise de ameaças, segurança de redes e defesa de infraestruturas digitais.",
      de: "Schutz von Informationswerten, Bedrohungsanalyse, Netzwerksicherheit und Verteidigung digitaler Infrastrukturen.",
      it: "Protezione delle risorse informative, analisi delle minacce, sicurezza di rete e difesa digitale.",
      zh: "信息资产保护、威胁情报分析、网络安全防护与数字基础设施防御。",
      yue: "資訊資產保護、威脅分析、網絡安全同數碼基建防禦。"
    },
    "Tecnología Web": { en: "Web Technology", fr: "Technologie Web", pt: "Tecnologia Web", de: "Webtechnologie", it: "Tecnologia Web", zh: "网络技术", yue: "網頁技術" },
    "Informática en Desarrollo Web": { en: "Web Development IT", fr: "Informatique en Développement Web", pt: "Informática em Desenvolvimento Web", de: "Informatik & Webentwicklung", it: "Informatica e Sviluppo Web", zh: "网络开发与信息技术", yue: "網頁開發與資訊科技" },
    "Diseño, programación accesible, arquitectura moderna y mantenimiento profesional de sitios y aplicaciones web.": {
      en: "Design, accessible programming, modern architecture, and professional maintenance of websites and web applications.",
      fr: "Conception, programmation accessible, architecture moderne et maintenance professionnelle de sites et d'applications web.",
      pt: "Design, programação acessível, arquitetura moderna e manutenção profissional de sites e aplicações web.",
      de: "Design, barrierefreie Programmierung, moderne Architektur und professionelle Pflege von Webanwendungen.",
      it: "Progettazione, programmazione accessibile, architettura moderna e manutenzione professionale di applicazioni web.",
      zh: "网站与Web应用的现代化架构设计、无障碍编程与专业运维。",
      yue: "現代化網站同網絡應用程式設計、無障礙編程及專業維護。"
    },
    "Área Eléctrica": { en: "Electrical Engineering Field", fr: "Domaine Électrique", pt: "Área Elétrica", de: "Bereich Elektrotechnik", it: "Settore Elettrico", zh: "电气工程领域", yue: "電氣工程領域" },
    "Electrotecnia": { en: "Electrotechnology", fr: "Électrotechnique", pt: "Eletrotécnica", de: "Elektrotechnik", it: "Elettrotecnica", zh: "电工技术", yue: "電工技術" },
    "Taller de Electrotecnia": { en: "Electrotechnology Workshop", fr: "Atelier d'Électrotechnique", pt: "Oficina de Eletrotécnica", de: "Werkstatt für Elektrotechnik", it: "Officina di Elettrotecnica", zh: "电工技术实训室", yue: "電工技術實習工場" },
    "Tableros de distribución, instalaciones eléctricas industriales, motores trifásicos, ductería EMT y protecciones termomagnéticas.": {
      en: "Distribution panels, industrial electrical installations, three-phase motors, EMT conduit wiring, and thermal-magnetic protection.",
      fr: "Tableaux de distribution, installations électriques industrielles, moteurs triphasés, conduits EMT et protections magnétothermiques.",
      pt: "Quadros de distribuição, instalações elétricas industriais, motores trifásicos, eletrodutos EMT e proteções termomagnéticas.",
      de: "Schaltschränke, industrielle Elektroinstallationen, Drehstrommotoren, EMT-Rohrsysteme und Schutzschalter.",
      it: "Quadri di distribuzione, impianti elettrici industriali, motori trifase, tubazioni EMT e protezioni magnetotermiche.",
      zh: "配备配电控制柜、工业电气安装、三相电机、EMT导管布线及热磁保护实训设施。",
      yue: "配備配電控制櫃、工業電氣安裝、三相摩打、EMT線管同熱磁保護實習設備。"
    },
    "Instalaciones eléctricas residenciales e industriales, tableros de potencia, motores trifásicos y sistemas de protección (distinta de Electrónica Industrial).": {
      en: "Residential and industrial electrical installations, power distribution panels, three-phase motors, and protection systems (distinct from Industrial Electronics).",
      fr: "Installations électriques résidentielles et industrielles, tableaux de puissance, moteurs triphasés et systèmes de protection (distincte de l'Électronique Industrielle).",
      pt: "Instalações elétricas residenciais e industriais, quadros de potência, motores trifásicos e sistemas de proteção (distinta de Eletrônica Industrial).",
      de: "Wohnungs- und Industrie-Elektroinstallationen, Leistungsschaltanlagen, Drehstrommotoren und Schutztechnik (eigenständig neben Industrieelektronik).",
      it: "Impianti elettrici civili e industriali, quadri di potenza, motori trifase e sistemi di protezione (distinta da Elettronica Industriale).",
      zh: "涵盖住宅与工业电气安装、动力配电柜、三相电机及电气保护系统（独立于工业电子专业）。",
      yue: "涵蓋住宅同工業電氣安裝、動力配電櫃、三相摩打及電力保護系統（獨立於工業電子專業）。"
    },
    "Área Industrial": { en: "Industrial Field", fr: "Secteur Industriel", pt: "Área Industrial", de: "Industriebereich", it: "Settore Industriale", zh: "工业工程", yue: "工業領域" },
    "Electrónica Industrial": { en: "Industrial Electronics", fr: "Électronique Industrielle", pt: "Eletrônica Industrial", de: "Industrieelektronik", it: "Elettronica Industriale", zh: "工业电子技术", yue: "工業電子技術" },
    "Circuitos, control electrónico, instrumentación industrial y mantenimiento con seguridad ocupacional.": {
      en: "Circuits, electronic control systems, industrial instrumentation, and maintenance under occupational safety standards.",
      fr: "Circuits, commande électronique, instrumentation industrielle et maintenance dans le respect de la sécurité au travail.",
      pt: "Circuitos, controle eletrônico, instrumentação industrial e manutenção com segurança ocupacional.",
      de: "Schaltungen, elektronische Steuerung, industrielle Messtechnik und Wartung mit Arbeitssicherheit.",
      it: "Circuiti, controllo elettronico, strumentazione industriale e manutenzione in sicurezza.",
      zh: "工业电路、电子控制、工业仪表检测及符合职业安全标准的设备维护。",
      yue: "工業電路、電子控制、工業儀表同符合職安標準嘅設備保養。"
    },
    "Comercio y Finanzas": { en: "Commerce & Finance", fr: "Commerce et Finances", pt: "Comércio e Finanças", de: "Handel & Finanzen", it: "Commercio e Finanza", zh: "商贸与金融", yue: "商貿與金融" },
    "Contabilidad": { en: "Accounting", fr: "Comptabilité", pt: "Contabilidade", de: "Rechnungswesen", it: "Contabilità", zh: "会计学", yue: "會計學" },
    "Registro y control financiero, normativa tributaria y análisis económico para decisiones empresariales.": {
      en: "Financial recording and control, tax regulations, and economic analysis supporting sound business decisions.",
      fr: "Enregistrement et contrôle financier, fiscalité et analyse économique pour la prise de décisions d'entreprise.",
      pt: "Registro e controle financeiro, legislação tributária e análise econômica para decisões empresariais.",
      de: "Finanzbuchhaltung, Steuerrecht und Wirtschaftsanalyse für fundierte Unternehmensentscheidungen.",
      it: "Registrazione e controllo finanziario, normativa fiscale e analisi economica aziendale.",
      zh: "财务核算与内控、税务规范及支撑企业科学决策的经济分析。",
      yue: "財務核算與控制、稅務規範以及協助企業決策嘅經濟分析。"
    },
    "Operaciones": { en: "Operations", fr: "Opérations", pt: "Operações", de: "Betrieb & Logistik", it: "Operazioni", zh: "运营管理", yue: "營運管理" },
    "Administración, Logística y Distribución": { en: "Administration, Logistics & Distribution", fr: "Administration, Logistique et Distribution", pt: "Administração, Logística e Distribuição", de: "Verwaltung, Logistik & Distribution", it: "Amministrazione, Logistica e Distribuzione", zh: "行政、物流与配送管理", yue: "行政、物流與配送管理" },
    "Compras, inventarios, importaciones, exportaciones, cadena de suministro y distribución eficiente.": {
      en: "Procurement, inventory control, imports, exports, supply chain planning, and efficient distribution.",
      fr: "Achats, gestion des stocks, importations, exportations, chaîne d'approvisionnement et distribution efficace.",
      pt: "Compras, estoques, importações, exportações, cadeia de suprimentos e distribuição eficiente.",
      de: "Einkauf, Bestandsmanagement, Im- und Export, Lieferkettenplanung und effiziente Distribution.",
      it: "Acquisti, inventario, importazioni, esportazioni, supply chain e distribuzione efficiente.",
      zh: "采购、库存控制、进出口实务、供应链规划与高效配送管理。",
      yue: "採購、庫存管理、進出口實務、供應鏈規劃同高效配送。"
    },
    "Servicios Bilingües": { en: "Bilingual Services", fr: "Services Bilingues", pt: "Serviços Bilíngues", de: "Zweisprachige Dienste", it: "Servizi Bilingui", zh: "双语服务", yue: "雙語服務" },
    "Ejecutivo para Centros de Servicios": { en: "Executive for Service Centers", fr: "Cadre en Centres de Services", pt: "Executivo para Centros de Serviços", de: "Fachkraft für Servicezentren", it: "Esperto per Centri Servizi", zh: "服务中心行政与客户服务", yue: "服務中心行政與客戶服務" },
    "Excelencia en atención al cliente interno y externo en inglés y español para organizaciones globales.": {
      en: "Excellence in internal and external customer service in both English and Spanish for global organizations.",
      fr: "Excellence en service client interne et externe en anglais et en espagnol pour les organisations internationales.",
      pt: "Excelência no atendimento ao cliente interno e externo em inglês e espanhol para organizações globais.",
      de: "Exzellenter interner und externer Kundenservice auf Englisch und Spanisch für globale Unternehmen.",
      it: "Eccellenza nell'assistenza clienti interna ed esterna in inglese e spagnolo per aziende globali.",
      zh: "面向跨国企业与现代服务中心的英西双语卓越客户服务专业训练。",
      yue: "面向國際機構嘅英西雙語卓越客戶服務與行政培訓。"
    },
    "III Ciclo (7.°, 8.° y 9.°)": { en: "III Cycle (Grades 7, 8 & 9)", fr: "IIIe Cycle (7e, 8e et 9e)", pt: "III Ciclo (7.º, 8.º e 9.º)", de: "Sekundarstufe I (Klasse 7–9)", it: "III Ciclo (7°, 8° e 9° anno)", zh: "初中阶段（7至9年级）", yue: "初中階段（7至9年級）" },
    "Talleres Exploratorios": { en: "Exploratory Workshops", fr: "Ateliers Exploratoires", pt: "Oficinas Exploratórias", de: "Orientierungswerkstätten", it: "Laboratori Esplorativi", zh: "探索性技术实训", yue: "探索性技術實習" },
    "Electrónica, TIC, Software, Inglés Conversacional, Ideas de Negocio, Técnicas de Diseño y Mantenimiento para orientación vocacional temprana.": {
      en: "Electronics, ICT, Software, Conversational English, Business Ideas, Design Techniques, and Maintenance for early vocational guidance.",
      fr: "Électronique, TIC, logiciel, anglais conversationnel, entrepreneuriat, design et maintenance pour l'orientation précoce.",
      pt: "Eletrônica, TIC, software, inglês conversacional, ideias de negócios, técnicas de design e manutenção para orientação vocacional.",
      de: "Elektronik, IKT, Software, Konversationsenglisch, Geschäftsideen, Design und Wartung zur frühen Berufsorientierung.",
      it: "Elettronica, TIC, software, inglese conversazionale, impresa, design e manutenzione per l'orientamento precoce.",
      zh: "涵盖电子、信息技术、软件、英语会话、商业创意、设计与维护，助力早期职业探索。",
      yue: "涵蓋電子、資訊科技、軟件、英語會話、創業意念、設計同維修，助學生及早探索志向。"
    },
    "IV Ciclo (10.°, 11.° y 12.°)": { en: "IV Cycle (Grades 10, 11 & 12)", fr: "IVe Cycle (10e, 11e et 12e)", pt: "IV Ciclo (10.º, 11.º e 12.º)", de: "IV. Zyklus (Klassen 10–12)", it: "IV Ciclo (10°, 11° e 12° anno)", zh: "高中阶段（10至12年级）", yue: "高中階段（10至12年級）" },
    "Formación integral diurna certificada por el MEP que otorga el Bachillerato en Educación Media y el título de Técnico Medio con práctica supervisada empresarial.": {
      en: "MEP-certified daytime technical education awarding both the High School Diploma and Technical Middle Degree with supervised corporate internship.",
      fr: "Formation de jour certifiée par le MEP délivrant le baccalauréat et le diplôme technique avec stage supervisé en entreprise.",
      pt: "Formação integral diurna certificada pelo MEP que concede o diploma do Ensino Médio e o título de Técnico Médio com estágio supervisionado.",
      de: "Staatlich anerkannte MEP-Tagesausbildung mit Abitur, technischem Fachabschluss und betreutem Betriebspraktikum.",
      it: "Formazione diurna certificata dal MEP con diploma di maturità, titolo di Tecnico Medio e tirocinio aziendale.",
      zh: "经公共教育部认证的全日制日间技术高中课程，颁发高中毕业证书、中级技术文凭并安排企业实习。",
      yue: "獲公共教育部認可嘅全日制日間課程，頒發高中畢業證書及中級技術文憑並設企業實習。"
    },
    "Noticias del Curso Lectivo": { en: "School-Year News", fr: "Actualités Scolaires", pt: "Notícias do Ano Letivo", de: "Aktuelles zum Schuljahr", it: "Notizie Anno Scolastico", zh: "学年新闻", yue: "學年新聞" },
    "Avisos y Noticias Oficiales": { en: "Official News & Notices", fr: "Actualités et Avis Officiels", pt: "Avisos e Notícias Oficiais", de: "Offizielle Mitteilungen", it: "Avvisi e Notizie Ufficiali", zh: "官方新闻与公告", yue: "官方新聞與公告" },
    "Comunicados sobre el Curso Lectivo 2026, listas de espera de cupos, matrícula, graduaciones y actividades cívicas.": {
      en: "Announcements on the 2026 School Year, waiting lists, enrollment dates, graduations, and civic events.",
      fr: "Communiqués concernant l'année scolaire 2026, les listes d'attente, les inscriptions, les remises de diplômes et les cérémonies civiques.",
      pt: "Comunicados sobre o Ano Letivo 2026, listas de espera, matrículas, formaturas e eventos cívicos.",
      de: "Bekanntmachungen zum Schuljahr 2026, Wartelisten, Einschreibung, Abschlussfeiern und Veranstaltungen.",
      it: "Comunicati sull'anno scolastico 2026, liste d'attesa, iscrizioni, diplomi ed eventi civici.",
      zh: "发布2026学年官方通知、候补名额、注册安排、毕业典礼及校园庆典信息。",
      yue: "發佈2026學年公告、候補名單、註冊安排、畢業禮同校園活動資訊。"
    },
    "Circulares y Protocolos MEP": { en: "MEP Circulars & Protocols", fr: "Circulaires et Protocoles MEP", pt: "Circulares e Protocolos MEP", de: "MEP-Rundschreiben & Protokolle", it: "Circolari e Protocolli MEP", zh: "MEP 通告与规程", yue: "MEP 通告與指引" },
    "Circulares Oficiales": { en: "Official Circulars", fr: "Circulaires Officielles", pt: "Circulares Oficiais", de: "Offizielle Rundschreiben", it: "Circolari Ufficiali", zh: "官方通告", yue: "官方通告" },
    "Circulares de Dirección, horarios especiales, protocolos MEP y documentos administrativos para padres, madres y estudiantes.": {
      en: "Principal's circulars, special schedules, MEP protocols, and administrative notices for parents and students.",
      fr: "Circulaires de la Direction, horaires spéciaux, protocoles du MEP et documents administratifs pour les familles et élèves.",
      pt: "Circulares da Direção, horários especiais, protocolos do MEP e documentos administrativos para famílias e estudantes.",
      de: "Rundschreiben der Schulleitung, Sonderpläne, MEP-Protokolle und Dokumente für Eltern und Schüler.",
      it: "Circolari della Direzione, orari speciali, protocolli MEP e documenti per famiglie e studenti.",
      zh: "校长室通告、特殊课表安排、MEP应急规程及致家长与学生的行政文件。",
      yue: "校長室通告、特別時間表、MEP指引同致家長及學生嘅行政文件。"
    },
    "Reglamento Vigente": { en: "Current Regulations", fr: "Règlement en Vigueur", pt: "Regimento Vigente", de: "Geltende Schulordnung", it: "Regolamento Vigente", zh: "现行校规", yue: "現行校規" },
    "Normativa Interna 2026 (PDF)": { en: "Internal Regulations 2026 (PDF)", fr: "Règlement Intérieur 2026 (PDF)", pt: "Normativa Interna 2026 (PDF)", de: "Interne Schulordnung 2026 (PDF)", it: "Regolamento Interno 2026 (PDF)", zh: "2026年校规章程 (PDF)", yue: "2026年校規章程 (PDF)" },
    "Disposiciones de sana convivencia, deberes, derechos y uso correcto del uniforme oficial color vino.": {
      en: "Guidelines for harmonious coexistence, student rights and duties, and proper wearing of the official burgundy uniform.",
      fr: "Dispositions relatives au vivre-ensemble, aux droits et devoirs et au port correct de l'uniforme officiel bordeaux.",
      pt: "Diretrizes de convivência harmoniosa, deveres, direitos e uso adequado do uniforme oficial cor vinho.",
      de: "Bestimmungen für harmonisches Zusammenleben, Rechte, Pflichten und die offizielle weinrote Schulkleidung.",
      it: "Disposizioni per la convivenza, diritti, doveri e corretto uso dell'uniforme ufficiale color vino.",
      zh: "规范和谐校园共处、学生权利义务及酒红色官方校服着装要求。",
      yue: "規範和諧校園共處、學生權利義務以及酒紅色官方校服規定。"
    },
    "Nuevo Ingreso": { en: "New Admissions", fr: "Nouvelles Admissions", pt: "Novas Matrículas", de: "Neuaufnahme", it: "Nuove Iscrizioni", zh: "新生入学", yue: "新生入學" },
    "Admisión Sétimo 2026–2027 (PDF)": { en: "7th Grade Admissions 2026–2027 (PDF)", fr: "Admission 7e Année 2026–2027 (PDF)", pt: "Admissão 7.º Ano 2026–2027 (PDF)", de: "Aufnahme 7. Klasse 2026–2027 (PDF)", it: "Ammissione 7° Anno 2026–2027 (PDF)", zh: "2026–2027七年级招生指南 (PDF)", yue: "2026–2027七年級入學指引 (PDF)" },
    "Procedimiento modificado, requisitos y fechas oficiales para aspirantes de nuevo ingreso a sétimo año.": {
      en: "Updated procedures, requirements, and official dates for prospective seventh-grade applicants.",
      fr: "Procédure actualisée, conditions requises et dates officielles pour les candidats à la 7e année.",
      pt: "Procedimento atualizado, requisitos e datas oficiais para candidatos ao ingresso no 7.º ano.",
      de: "Aktuelles Aufnahmeverfahren, Voraussetzungen und offizielle Termine für die 7. Klasse.",
      it: "Procedura aggiornata, requisiti e date ufficiali per i candidati al settimo anno.",
      zh: "公布七年级新生报名的最新流程、资格要求及官方时间表。",
      yue: "公佈七年級新生入學嘅最新程序、資格要求同官方日期。"
    },
    "📰 Ver Noticias": { en: "📰 View News", fr: "📰 Voir les Actualités", pt: "📰 Ver Notícias", de: "📰 Aktuelles ansehen", it: "📰 Vedi Notizie", zh: "📰 查看新闻", yue: "📰 查看新聞" },
    "📞 Llamar a Secretaría": { en: "📞 Call Secretariat", fr: "📞 Appeler le Secrétariat", pt: "📞 Ligar para a Secretaria", de: "📞 Sekretariat anrufen", it: "📞 Chiama la Segreteria", zh: "📞 致电秘书处", yue: "📞 致電秘書處" },
    "📢 Abrir Circulares y Documentos": { en: "📢 Open Circulars & Documents", fr: "📢 Ouvrir les Circulaires", pt: "📢 Abrir Circulares e Documentos", de: "📢 Rundschreiben öffnen", it: "📢 Apri Circolari e Documenti", zh: "📢 打开通告与文件", yue: "📢 開啟通告與文件" },
    "📄 Descargar Normativa PDF": { en: "📄 Download Regulations PDF", fr: "📄 Télécharger le Règlement PDF", pt: "📄 Baixar Normativa PDF", de: "📄 Schulordnung (PDF)", it: "📄 Scarica Regolamento PDF", zh: "📄 下载校规 PDF", yue: "📄 下載校規 PDF" },
    "📋 Ver Procedimiento PDF": { en: "📋 View Procedure PDF", fr: "📋 Voir la Procédure PDF", pt: "📋 Ver Procedimento PDF", de: "📋 Verfahren (PDF)", it: "📋 Vedi Procedura PDF", zh: "📋 查看招生流程 PDF", yue: "📋 查看入學程序 PDF" },
    "GPS Verificado · Heredia": { en: "Verified GPS · Heredia", fr: "GPS Vérifié · Heredia", pt: "GPS Verificado · Heredia", de: "Verifiziertes GPS · Heredia", it: "GPS Verificato · Heredia", zh: "已核验 GPS · 埃雷迪亚", yue: "已核實 GPS · 埃雷迪亞" },
    "📍 Cómo Llegar y Teléfonos": { en: "📍 Directions & Telephones", fr: "📍 Accès et Téléphones", pt: "📍 Como Chegar e Telefones", de: "📍 Anfahrt & Telefon", it: "📍 Indicazioni e Telefoni", zh: "📍 路线与联系电话", yue: "📍 前往方法與電話" },
    "Zonas Verdes y Jardines": { en: "Green Areas & Gardens", fr: "Espaces Verts et Jardins", pt: "Áreas Verdes e Jardins", de: "Grünflächen & Gärten", it: "Aree Verdi e Giardini", zh: "校园绿地与花园", yue: "校園綠地與花園" },
    "Amplias zonas verdes con zacate y jardines cuidadosamente mantenidos que fomentan cultura ambiental y bienestar.": {
      en: "Expansive grassy green spaces and well-tended gardens promoting environmental stewardship and student well-being.",
      fr: "De vastes espaces verts engazonnés et des jardins soigneusement entretenus favorisant la culture écologique.",
      pt: "Amplas áreas verdes com gramado e jardins bem cuidados que incentivam a cultura ambiental e o bem-estar.",
      de: "Weitläufige Rasenflächen und gepflegte Gärten für Umweltbewusstsein und Wohlbefinden.",
      it: "Ampie aree verdi con prato e giardini curati che promuovono cultura ambientale e benessere.",
      zh: "宽阔的草坪绿地与精心养护的花园，营造生态友好、健康舒适的校园环境。",
      yue: "寬闊草坪綠地同精心打理嘅花園，培養環保意識同身心健康。"
    },
    "Comunicados sobre el Curso Lectivo 2026–2027, listas de espera de cupos, matrícula, graduaciones y reconocimientos institucionales centralizados en este portal oficial.": {
      en: "Announcements on the 2026–2027 School Year, waiting lists, enrollment dates, graduations, and institutional honors centralized on this official portal.",
      fr: "Communiqués 2026–2027, listes d'attente, inscriptions, remises de diplômes et distinctions centralisés sur ce portail officiel.",
      pt: "Comunicados do Ano Letivo 2026–2027, listas de espera, matrículas, formaturas e conquistas centralizados neste portal oficial.",
      de: "Mitteilungen zum Schuljahr 2026–2027, Wartelisten, Einschreibungen, Abschlussfeiern und Auszeichnungen zentral auf diesem Portal.",
      it: "Comunicati 2026–2027, liste d'attesa, iscrizioni, diplomi e premi centralizzati in questo portale ufficiale.",
      zh: "集中发布2026–2027学年公告、候补名额、注册日期、毕业典礼及学院荣誉信息。",
      yue: "集中發佈2026–2027學年公告、候補名單、報名日期、畢業典禮同學院榮譽資訊。"
    },
    "Reglamento y Nuevo Ingreso · Alojados en ctpmn.org": {
      en: "Regulations & Admissions · Hosted on ctpmn.org", fr: "Règlement et Admissions · Hébergés sur ctpmn.org",
      pt: "Regimento e Admissão · Hospedados em ctpmn.org", de: "Schulordnung & Aufnahme · Gehostet auf ctpmn.org",
      it: "Regolamento e Ammissioni · Ospitati su ctpmn.org", zh: "校规与新生入学 · 本站直链下载", yue: "校規與新生入學 · 本站直接下載"
    },
    "Documentos Oficiales PDF (Descarga Directa)": {
      en: "Official PDF Documents (Direct Download)", fr: "Documents Officiels PDF (Téléchargement Direct)",
      pt: "Documentos Oficiais PDF (Download Direto)", de: "Offizielle PDF-Dokumente (Direktdownload)",
      it: "Documenti Ufficiali PDF (Download Diretto)", zh: "官方 PDF 文件（直接下载）", yue: "官方 PDF 文件（直接下載）"
    },
    "Accede directamente desde nuestro dominio oficial a la Normativa Interna 2026 (convivencia y uso del uniforme vino) y al Procedimiento de Admisión a Sétimo 2026–2027.": {
      en: "Download the 2026 Internal Regulations (coexistence and burgundy uniform code) and the 2026–2027 7th Grade Admissions Procedure directly from our official domain.",
      fr: "Téléchargez directement sur notre domaine officiel le Règlement Intérieur 2026 et la Procédure d'Admission 2026–2027.",
      pt: "Baixe diretamente no nosso domínio oficial a Normativa Interna 2026 e o Procedimento de Admissão 2026–2027.",
      de: "Laden Sie die Interne Schulordnung 2026 und das Aufnahmeverfahren 2026–2027 direkt über unsere offizielle Domain herunter.",
      it: "Scarica direttamente dal nostro dominio ufficiale il Regolamento Interno 2026 e la Procedura di Ammissione 2026–2027.",
      zh: "直接从本官方域名下载《2026年校规章程》（校园规范与酒红色校服要求）及《2026–2027七年级招生流程》。",
      yue: "直接從本官方域名下載《2026年校規章程》（校服及共處規範）同《2026–2027七年級入學程序》。"
    },
    "Innovación y Redes": { en: "Innovation & Networks", fr: "Innovation et Réseaux", pt: "Inovação e Redes", de: "Innovation & Netzwerke", it: "Innovazione e Reti", zh: "创新与网络", yue: "創新與網絡" },
    "Raspberry Pi 5, Laboratorio Móvil y Wi-Fi": { en: "Raspberry Pi 5, Mobile Lab & Wi-Fi", fr: "Raspberry Pi 5, Labo Mobile et Wi-Fi", pt: "Raspberry Pi 5, Laboratório Móvel e Wi-Fi", de: "Raspberry Pi 5, Mobiles Labor & WLAN", it: "Raspberry Pi 5, Laboratorio Mobile e Wi-Fi", zh: "Raspberry Pi 5、移动实验室与 Wi-Fi", yue: "Raspberry Pi 5、流動實驗室與 Wi-Fi" },
    "Estudiantado programando con Raspberry Pi 5, computadoras portátiles, laboratorio móvil, red institucional y conectividad Wi-Fi.": { en: "Students programming with Raspberry Pi 5, laptops, mobile computing lab, structured network, and campus Wi-Fi.", fr: "Élèves programmant sur Raspberry Pi 5, ordinateurs portables, laboratoire mobile, réseau et Wi-Fi.", pt: "Estudantes programando com Raspberry Pi 5, notebooks, laboratório móvel, rede institucional e Wi-Fi.", de: "Schülerinnen und Schüler arbeiten mit Raspberry Pi 5, Laptops, mobilem Labor, Netzwerk und WLAN.", it: "Studenti al lavoro con Raspberry Pi 5, portatili, laboratorio mobile, rete strutturata e Wi-Fi.", zh: "学生使用 Raspberry Pi 5、笔记本电脑、移动实验室、校园网络与 Wi-Fi 开展实践编程。", yue: "學生運用 Raspberry Pi 5、手提電腦、流動實驗室、校園網絡同 Wi-Fi 進行編程實踐。" },
    "Computadoras de escritorio, portátiles, laboratorio móvil, Raspberry Pi 5, red estructurada y conectividad Wi-Fi para prácticas técnicas y certificaciones.": { en: "Desktops, laptops, mobile lab, Raspberry Pi 5, structured network, and Wi-Fi connectivity for hands-on training and certifications.", fr: "Ordinateurs fixes et portables, laboratoire mobile, Raspberry Pi 5, réseau et Wi-Fi pour les formations techniques.", pt: "Desktops, notebooks, laboratório móvel, Raspberry Pi 5, rede estruturada e Wi-Fi para práticas técnicas.", de: "PCs, Laptops, mobiles Labor, Raspberry Pi 5, Netzwerk und WLAN für praxisnahe Zertifizierungen.", it: "Desktop, portatili, laboratorio mobile, Raspberry Pi 5, rete e Wi-Fi per laboratori e certificazioni.", zh: "配备台式机、笔记本、移动实验室、Raspberry Pi 5、结构化网络与 Wi-Fi，支持技术实训与认证。", yue: "配備桌上電腦、手提電腦、流動實驗室、Raspberry Pi 5、網絡及 Wi-Fi，支援技術實習同認證。" },
    "Zonas verdes naturales con zacate, cerco vivo de pingo de oro y espacios abiertos de convivencia que fomentan cultura ambiental y bienestar.": { en: "Natural grassy green areas, trimmed Duranta hedge border, and open spaces fostering environmental stewardship and well-being.", fr: "Espaces verts engazonnés naturels, haie taillée et zones ouvertes dédiées au bien-être.", pt: "Áreas verdes naturais com gramado, cerca viva e espaços abertos para convivência e bem-estar.", de: "Natürliche Rasenflächen, gepflegte Hecke und offene Bereiche für Umweltbewusstsein und Wohlbefinden.", it: "Aree verdi naturali con prato, siepe curata e spazi aperti dedicati al benessere.", zh: "自然草坪绿地、修剪整齐的绿篱及开阔交流空间，营造健康校园环境。", yue: "自然草坪綠地、整齊綠籬同開闊活動空間，促進環保同身心健康。" },
    "Atención a Familias": { en: "Family Services", fr: "Accueil des Familles", pt: "Atendimento às Famílias", de: "Familienservice", it: "Servizio alle Famiglie", zh: "家长服务", yue: "家長服務" }
  };

  /* Registrar todos los nodos para traducción exhaustiva */
  var autoNodes = [];
  document.querySelectorAll("h3, .tag, .t-year, .t-item p, .valor-chip, .org-node strong, .org-node span, .photo-body p, .card p, .coope-strip p, .card a.btn, .coope-strip a.btn").forEach(function (el) {
    if (el.hasAttribute("data-i18n")) return;
    if (el.querySelector("a, code, input, select")) return;
    var raw = el.textContent.replace(/\s+/g, " ").trim();
    if (FULL_TEXT_DICT[raw]) {
      autoNodes.push({ el: el, es: raw });
    }
  });

  var langTrigger = document.getElementById("lang-trigger");
  var langDropdown = document.getElementById("lang-dropdown");
  var langLabel = document.getElementById("lang-current-label");
  var langOpts = document.querySelectorAll(".lang-opt");

  function closeLangMenu() {
    if (langDropdown) langDropdown.classList.remove("open");
    if (langTrigger) langTrigger.setAttribute("aria-expanded", "false");
  }

  function applyLang(code) {
    var dict = I18N[code] || I18N.es;
    document.documentElement.lang = code === "es" ? "es-CR" : code;
    if (langLabel) langLabel.textContent = LANG_LABELS[code] || "Español";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (dict[k] !== undefined) {
        if (k === "heroTitle") el.innerHTML = dict[k];
        else el.textContent = dict[k];
      }
    });
    autoNodes.forEach(function (item) {
      if (code === "es") {
        item.el.textContent = item.es;
      } else if (FULL_TEXT_DICT[item.es] && FULL_TEXT_DICT[item.es][code]) {
        item.el.textContent = FULL_TEXT_DICT[item.es][code];
      }
    });
    langOpts.forEach(function (b) {
      var active = b.getAttribute("data-lang") === code;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });
    var fn = document.getElementById("f-nombre");
    var fe = document.getElementById("f-correo");
    var fm = document.getElementById("f-mensaje");
    if (fn && dict.phName) fn.setAttribute("placeholder", dict.phName);
    if (fe && dict.phEmail) fe.setAttribute("placeholder", dict.phEmail);
    if (fm && dict.phMsg) fm.setAttribute("placeholder", dict.phMsg);
    renderAniversarioDinamico(dict);
  }

  /* 4. Emblema dinámico automático de Aniversario (Fundado el 8 de febrero de 2012) */
  function renderAniversarioDinamico(dict) {
    var d = dict || I18N.es;
    var FUNDACION = 2012;
    var hoy = new Date();
    var anio = hoy.getFullYear();
    var mes = hoy.getMonth() + 1;
    var dia = hoy.getDate();
    var cumplidos = anio - FUNDACION;
    if (mes < 2 || (mes === 2 && dia < 8)) cumplidos = Math.max(1, cumplidos - 1);
    var selloSuperior = (mes === 2 && dia === 8) ? (d.svgHappy || "¡FELIZ ANIVERSARIO!") : (d.svgFounded || "FUNDADO EN 2012");
    var lblAnios = d.svgYears || "AÑOS";
    var slotSvg = document.getElementById("aniversario-svg-slot");
    if (slotSvg) {
      slotSvg.innerHTML =
        '<svg width="98" height="98" viewBox="0 0 120 120" role="img" aria-label="CTP Mercedes Norte: ' + cumplidos + ' ' + lblAnios + ', ' + selloSuperior + '">' +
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
        '  <text x="60" y="77" text-anchor="middle" fill="#fde68a" font-family="Inter,system-ui,sans-serif" font-size="8.2" font-weight="900" letter-spacing="1.2">' + lblAnios + '</text>' +
        '  <rect x="16" y="88" width="88" height="19" rx="9.5" fill="#7D0F35" stroke="url(#ctpmnGold)" stroke-width="1.6"/>' +
        '  <text x="60" y="100.5" text-anchor="middle" fill="#ffffff" font-family="Inter,system-ui,sans-serif" font-size="8.5" font-weight="800">' + FUNDACION + ' – ' + anio + '</text>' +
        '</svg>';
    }
  }

  var btnCoope = document.getElementById("btn-coope-contact");
  if (btnCoope) {
    btnCoope.addEventListener("click", function () {
      var sel = document.getElementById("f-asunto");
      if (sel) sel.value = "Coopeconvivir R.L. (Asociados y Servicios)";
    });
  }

  function detectarIdiomaNavegador() {
    var nav = String((navigator.languages && navigator.languages[0]) || navigator.language || "es").toLowerCase();
    if (/^(zh-hk|zh-tw|zh-mo|yue)/.test(nav)) return "yue";
    if (nav.indexOf("zh") === 0) return "zh";
    var base = nav.split("-")[0];
    return I18N[base] ? base : "es";
  }
  var savedLang = "";
  try { savedLang = localStorage.getItem("ctpmn_lang_v3") || ""; } catch (_e) {}
  var initialLang = (savedLang && I18N[savedLang]) ? savedLang : detectarIdiomaNavegador();
  applyLang(initialLang);

  if (langTrigger && langDropdown) {
    langTrigger.addEventListener("click", function (ev) {
      ev.stopPropagation();
      var isOpen = langDropdown.classList.toggle("open");
      langTrigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    document.addEventListener("click", function (ev) {
      if (!langDropdown.contains(ev.target) && ev.target !== langTrigger) closeLangMenu();
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") closeLangMenu();
    });
  }

  langOpts.forEach(function (b) {
    b.addEventListener("click", function () {
      var code = b.getAttribute("data-lang") || "es";
      applyLang(code);
      try { localStorage.setItem("ctpmn_lang_v3", code); } catch (_e) {}
      closeLangMenu();
    });
  });

  /* 5. Filtros de Galería + Lightbox */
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

  /* 6. Formulario institucional hacia correo MEP (Anillo 8: Cero-POST + sanitización anti-CRLF) */
  var form = document.getElementById("ctpmn-contact-form");
  var statusEl = document.getElementById("ctpmn-form-status");
  function sanitizeLine(s, maxLen) {
    return String(s || "").replace(/[\r\n\x00-\x1F\x7F]+/g, " ").trim().slice(0, maxLen);
  }
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var nom = sanitizeLine((document.getElementById("f-nombre") || {}).value, 120);
      var cor = sanitizeLine((document.getElementById("f-correo") || {}).value, 140);
      var asu = sanitizeLine((document.getElementById("f-asunto") || {}).value, 120) || "Consulta Web CTP Mercedes Norte";
      var msg = String((document.getElementById("f-mensaje") || {}).value || "").replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]+/g, "").trim().slice(0, 1500);
      var body = "Nombre: " + nom + "\nCorreo de contacto: " + cor + "\n\nMensaje:\n" + msg;
      var mailtoUrl = "mailto:ctp.mercedes.norte@mep.go.cr?subject=" + encodeURIComponent("[Web CTPMN] " + asu) + "&body=" + encodeURIComponent(body);
      var curCode = document.documentElement.lang === "es-CR" ? "es" : document.documentElement.lang;
      var curDict = I18N[curCode] || I18N.es;
      if (statusEl) statusEl.textContent = curDict.mailReady || I18N.es.mailReady;
      window.location.href = mailtoUrl;
    });
  }

  /* 7. Service Worker PWA Offline-First + Indicador de estado de red */
  if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("/sw.js").catch(function () {});
    });
  }
  var offPill = document.getElementById("offline-pill");
  function syncOnlineBadge() {
    if (offPill) offPill.classList.toggle("show", navigator.onLine === false);
  }
  window.addEventListener("online", syncOnlineBadge);
  window.addEventListener("offline", syncOnlineBadge);
  syncOnlineBadge();
})();
