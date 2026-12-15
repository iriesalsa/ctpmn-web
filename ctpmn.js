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

  /* 2. Motor Multilingüe Integral (100 % del portal en gramática formal académica: ES / EN / FR / PT) */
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
      heroLead: "Institución pública del Ministerio de Educación Pública (Dirección Regional de Enseñanza Heredia · Circuito 02). Formamos técnicos medios éticos, bilingües e innovadores en un campus moderno y armónico con laboratorios, talleres especializados, gimnasio techado, auditorio, rampas accesibles y zonas verdes.",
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
      galSub: "Una planta física contemporánea, funcional y diseñada para el aprendizaje técnico integral: entrada institucional, cancha techada con graderías, auditorio para graduaciones, talleres, laboratorios de cómputo, comedor, plaza verde, rampas y escaleras.",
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
      mTag: "Misión", mTitle: "Misión Oficial",
      mBody: "Somos una Institución Educativa que abarca el III Ciclo y la Educación Diversificada Técnica que, mediante una pedagogía holística, creativa y crítica; busca promover la construcción de un aprendizaje significativo que permita la formación integral de sus estudiantes como futuros profesionales, sobresalientes por sus valores humanos, sus ideas innovadoras y sus aptitudes emprendedoras, todo esto en un marco de sana convivencia en una sociedad cambiante.",
      vTag: "Visión", vTitle: "Visión Institucional",
      vBody: "Ofrecer un servicio educativo de calidad a los jóvenes de la provincia de Heredia, mediante una formación integral, que potencie la realización vocacional de cada persona, para así responder asertivamente a una sociedad en permanente cambio, que demanda gestores de innovación y promotores de una cultura de paz para el mejoramiento de la calidad de vida.",
      oTag: "Objetivo", oTitle: "Objetivo General",
      oBody: "Cumplir con los fines de la Educación Costarricense emanados por la Ley Fundamental de Educación, mediante una formación integral que permita desarrollar ciudadanos que sobresalgan por sus valores, sus ideas innovadoras y sus aptitudes emprendedoras, competentes para enfrentarse al ámbito laboral y la continuación de sus estudios superiores.",
      valTag: "8 Pilares Formativos", valTitle: "Valores Institucionales",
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
      lblName: "Nombre completo", lblEmail: "Correo electrónico", lblSubject: "Asunto", lblMsg: "Mensaje",
      btnSend: "Enviar consulta al correo oficial MEP"
    },
    en: {
      dre: "Regional Directorate of Education Heredia · Circuit 02",
      brandSub: "Founded in 2012 · Heredia, Costa Rica",
      navGaleria: "Facilities",
      navAntecedentes: "Background",
      navOrg: "Organization Chart",
      navIdentidad: "Identity",
      navEspecialidades: "Specialties",
      navNoticias: "News & Circulars",
      navUbicacion: "Location",
      heroEyebrow: "Public Technical Education · Founded in 2012 · Heredia",
      heroTitle: "Technical excellence, values, and <em>a vocation for the future</em>",
      heroSlogan: "“At CTP Mercedes Norte, we foster quality education for coexistence, work, and life.”",
      heroLead: "A public institution under Costa Rica's Ministry of Public Education (Regional Directorate of Education Heredia · Circuit 02). We educate ethical, bilingual, and innovative technical graduates on a modern, harmonious campus equipped with laboratories, specialized workshops, a covered gymnasium, an auditorium, accessible ramps, and green spaces.",
      ctaCall: "📞 Call the School",
      ctaNews: "📢 News & Circulars",
      ctaPhotos: "📸 View Campus & Gym",
      ctaGo: "Open",
      heroPhotoCap: "Main Entrance & Campus · CTP Mercedes Norte, Heredia",
      lblShield: "Official Crest",
      lblRosa: "Compass Rose",
      lblAniv: "Anniversary",
      stat1: "Founded February 8 · Heredia",
      stat2: "Technical High School Programs",
      stat3: "Exploratory Workshops & Evening",
      stat4: "Ramps, Covered Gym & Green Areas",
      galEyebrow: "Authentic Campus Photography · Select any photograph to enlarge",
      galTitle: "Main Entrance, Gymnasium, Courts, Classrooms & Heredia",
      galSub: "A contemporary, functional architectural campus designed for comprehensive technical learning: main entrance, covered court with bleachers, graduation auditorium, technical workshops, computer laboratories, dining hall, green plaza, accessible ramps, and stairways.",
      tagGym: "Gymnasium, Court & Bleachers",
      cardGymT: "Covered Multi-Sport Gymnasium",
      cardGymP: "A spacious covered sports court with tiered bleachers dedicated to physical education, athletic tournaments, student life, and year-round ceremonies.",
      tagHeredia: "Heredia · City of Flowers",
      cardHerediaT: "Heredia Heritage: Mercedes Norte and El Fortín",
      cardHerediaP: "Located 400 meters north of the Catholic Church and park of Mercedes Norte, we are a living part of the cultural and educational heritage of Heredia.",
      fAll: "All (12)",
      fGym: "Gymnasium & Auditorium",
      fCampus: "Entrance, Campus & Classrooms",
      fLabs: "Workshops & Computing",
      fGreen: "Green Spaces & Dining",
      antEyebrow: "Founded February 8, 2012 · Heredia",
      antTitle: "Institutional Background",
      antSub: "A verified chronicle of our founding, architectural consolidation, and academic growth in Mercedes Norte, Heredia.",
      orgEyebrow: "MEP Organizational Framework · Technical High School",
      orgTitle: "Institutional Organization Chart",
      orgSub: "Formal institutional governance of Colegio Técnico Profesional Mercedes Norte within the Regional Directorate of Education Heredia (Circuit 02).",
      idEyebrow: "Institutional Principles",
      idTitle: "Mission, Vision, General Objective & Values",
      idSub: "Pedagogical and ethical foundations enshrined in the Fundamental Law of Education of Costa Rica.",
      mTag: "Mission", mTitle: "Official Mission",
      mBody: "We are an educational institution encompassing Lower Secondary (III Cycle) and Technical Upper Secondary Education which, through a holistic, creative, and critical pedagogy, fosters meaningful learning for the comprehensive formation of students as future professionals distinguished by human values, innovative ideas, and entrepreneurial aptitudes within a framework of harmonious coexistence in an ever-changing society.",
      vTag: "Vision", vTitle: "Institutional Vision",
      vBody: "To deliver quality educational services to the youth of the province of Heredia through comprehensive training that strengthens each individual's vocational fulfillment, enabling them to respond assertively to a continually evolving society that calls for drivers of innovation and advocates of a culture of peace for a higher quality of life.",
      oTag: "Objective", oTitle: "General Objective",
      oBody: "To fulfill the aims of Costa Rican education established by the Fundamental Law of Education through holistic formation that nurtures citizens distinguished by their values, innovative thinking, and entrepreneurial capabilities, fully prepared to enter the workforce and pursue higher education.",
      valTag: "8 Core Pillars", valTitle: "Institutional Values",
      valSub: "Respectful coexistence across classrooms, workshops, athletic facilities, corporate internships, and the community of Heredia:",
      espEyebrow: "Academic & Technical Offerings · MEP",
      espTitle: "Technical Specialties, Exploratory Workshops & Evening Section",
      espSub: "Six daytime technical degree programs, Lower Secondary exploratory workshops, and an Evening Technical Section for youth and working adults.",
      newsEyebrow: "Official Communication · MEP Transparency",
      newsTitle: "News, Circulars & Institutional Regulations",
      newsSub: "Official school-year announcements, family circulars, seventh-grade admissions procedures, and current internal regulations.",
      locEyebrow: "Direct Contact & GPS",
      locTitle: "GPS Location, Google Maps & Contact Form",
      locSub: "400 meters north of the Catholic Church of Mercedes Norte, Heredia, Costa Rica.",
      formTitle: "✉️ Institutional Inquiry Form",
      formSub: "Submit questions regarding admissions, technical specialties, the evening program, or administrative procedures directly to our official MEP email.",
      lblName: "Full name", lblEmail: "Email address", lblSubject: "Subject", lblMsg: "Message",
      btnSend: "Send inquiry to official MEP email"
    },
    fr: {
      dre: "Direction Régionale d'Enseignement Heredia · Circuit 02",
      brandSub: "Fondé en 2012 · Heredia, Costa Rica",
      navGaleria: "Installations",
      navAntecedentes: "Antécédents",
      navOrg: "Organigramme",
      navIdentidad: "Identité",
      navEspecialidades: "Spécialités",
      navNoticias: "Actualités et Circulaires",
      navUbicacion: "Localisation",
      heroEyebrow: "Enseignement Technique Public · Fondé en 2012 · Heredia",
      heroTitle: "Excellence technique, valeurs et <em>vocation d'avenir</em>",
      heroSlogan: "« Au CTP Mercedes Norte, nous promouvons une éducation de qualité pour le vivre-ensemble, le travail et la vie. »",
      heroLead: "Établissement public relevant du Ministère de l'Éducation Publique du Costa Rica (Direction Régionale d'Enseignement Heredia · Circuit 02). Nous formons des techniciens éthiques, bilingues et novateurs sur un campus contemporain doté de laboratoires, d'ateliers spécialisés, d'un gymnase couvert, d'un auditorium, de rampes accessibles et d'espaces verts.",
      ctaCall: "📞 Appeler l'Établissement",
      ctaNews: "📢 Actualités et Circulaires",
      ctaPhotos: "📸 Découvrir le Campus",
      ctaGo: "Accéder à",
      heroPhotoCap: "Entrée principale et Campus · CTP Mercedes Norte, Heredia",
      lblShield: "Blason Officiel",
      lblRosa: "Rose des Vents",
      lblAniv: "Anniversaire",
      stat1: "Fondé le 8 février · Heredia",
      stat2: "Spécialités Techniques",
      stat3: "Ateliers et Section du Soir",
      stat4: "Rampes, Gymnase et Espaces Verts",
      galEyebrow: "Photographies Officielles du Campus · Cliquez pour agrandir",
      galTitle: "Entrée, Gymnase, Salles de Classe et Heredia",
      galSub: "Une infrastructure contemporaine et fonctionnelle dédiée à la formation technique intégrale : entrée officielle, terrain couvert avec gradins, auditorium pour les remises de diplômes, ateliers, laboratoires informatiques, réfectoire, esplanade verte et rampes d'accessibilité.",
      tagGym: "Gymnase, Terrain et Gradins",
      cardGymT: "Gymnase Multisports Couvert",
      cardGymP: "Vaste terrain couvert muni de gradins destiné à l'éducation physique, aux tournois scolaires et aux cérémonies officielles tout au long de l'année.",
      tagHeredia: "Heredia · Ville des Fleurs",
      cardHerediaT: "Patrimoine d'Heredia : Mercedes Norte et El Fortín",
      cardHerediaP: "Situé à 400 mètres au nord de l'église catholique et du parc de Mercedes Norte, notre établissement s'inscrit pleinement dans le patrimoine culturel et éducatif d'Heredia.",
      fAll: "Toutes (12)",
      fGym: "Gymnase et Auditorium",
      fCampus: "Entrée, Campus et Salles",
      fLabs: "Ateliers et Informatique",
      fGreen: "Espaces Verts et Réfectoire",
      antEyebrow: "Fondé le 8 février 2012 · Heredia",
      antTitle: "Antécédents Institutionnels",
      antSub: "Chronique vérifiée de notre fondation, de l'édification de notre campus et de notre essor académique à Mercedes Norte, Heredia.",
      orgEyebrow: "Structure Institutionnelle MEP · Lycée Technique Professionnel",
      orgTitle: "Organigramme Institutionnel",
      orgSub: "Organisation officielle du Colegio Técnico Profesional Mercedes Norte au sein de la Direction Régionale d'Enseignement Heredia (Circuit 02).",
      idEyebrow: "Principes Fondateurs",
      idTitle: "Mission, Vision, Objectif Général et Valeurs",
      idSub: "Fondements pédagogiques et éthiques consacrés par la Loi Fondamentale de l'Éducation du Costa Rica.",
      mTag: "Mission", mTitle: "Mission Officielle",
      mBody: "Nous sommes un établissement d'enseignement couvrant le IIIe Cycle et l'Enseignement Diversifié Technique qui, par une pédagogie holistique, créative et critique, vise à promouvoir un apprentissage significatif permettant la formation intégrale de ses élèves en tant que futurs professionnels, remarquables par leurs valeurs humaines, leurs idées novatrices et leurs aptitudes entrepreneuriales, dans un cadre de vivre-ensemble harmonieux.",
      vTag: "Vision", vTitle: "Vision Institutionnelle",
      vBody: "Offrir un service éducatif d'excellence aux jeunes de la province d'Heredia par une formation intégrale qui favorise l'épanouissement vocationnel de chaque personne, afin de répondre avec pertinence à une société en constante mutation exigeant des acteurs d'innovation et des bâtisseurs d'une culture de paix.",
      oTag: "Objectif", oTitle: "Objectif Général",
      oBody: "Répondre aux finalités de l'éducation costaricienne énoncées par la Loi Fondamentale de l'Éducation, au moyen d'une formation intégrale préparant des citoyens distingués par leurs valeurs, leur esprit d'innovation et leurs compétences entrepreneuriales, aptes à intégrer le monde professionnel et à poursuivre des études supérieures.",
      valTag: "8 Piliers Éducatifs", valTitle: "Valeurs Institutionnelles",
      valSub: "Un vivre-ensemble respectueux dans les salles de classe, les ateliers, le gymnase, les stages en entreprise et la vie communautaire :",
      espEyebrow: "Offre Académique et Technique · MEP",
      espTitle: "Spécialités Techniques, Ateliers et Section du Soir",
      espSub: "Six spécialités techniques de jour, des ateliers exploratoires au IIIe Cycle et une section technique nocturne.",
      newsEyebrow: "Communication Officielle · Transparence MEP",
      newsTitle: "Actualités, Circulaires et Règlement Intérieur",
      newsSub: "Communiqués officiels de l'année scolaire, circulaires destinées aux familles, procédure d'admission en 7e année et règlement intérieur en vigueur.",
      locEyebrow: "Contact Direct et GPS",
      locTitle: "Localisation GPS, Google Maps et Formulaire",
      locSub: "400 mètres au nord de l'Église Catholique de Mercedes Norte, Heredia, Costa Rica.",
      formTitle: "✉️ Formulaire de Renseignements",
      formSub: "Adressez vos demandes concernant les admissions, les spécialités, la section nocturne ou le secrétariat directement au courriel officiel du MEP.",
      lblName: "Nom complet", lblEmail: "Adresse électronique", lblSubject: "Objet", lblMsg: "Message",
      btnSend: "Envoyer au courriel officiel du MEP"
    },
    pt: {
      dre: "Direção Regional de Ensino Heredia · Circuito 02",
      brandSub: "Fundado em 2012 · Heredia, Costa Rica",
      navGaleria: "Instalações",
      navAntecedentes: "Antecedentes",
      navOrg: "Organograma Institucional",
      navIdentidad: "Identidade",
      navEspecialidades: "Especialidades",
      navNoticias: "Notícias e Circulares",
      navUbicacion: "Localização",
      heroEyebrow: "Educação Técnica Pública · Fundado em 2012 · Heredia",
      heroTitle: "Excelência técnica, valores e <em>vocação de futuro</em>",
      heroSlogan: "«No CTP Mercedes Norte promovemos educação de qualidade para a convivência, o trabalho e a vida.»",
      heroLead: "Instituição pública do Ministério da Educação Pública da Costa Rica (Direção Regional de Ensino Heredia · Circuito 02). Formamos técnicos médios éticos, bilíngues e inovadores em um campus moderno e harmônico, com laboratórios, oficinas especializadas, ginásio coberto, auditório, rampas acessíveis e áreas verdes.",
      ctaCall: "📞 Ligar para o Colégio",
      ctaNews: "📢 Notícias e Circulares",
      ctaPhotos: "📸 Ver Campus e Ginásio",
      ctaGo: "Acessar",
      heroPhotoCap: "Entrada e Campus · CTP Mercedes Norte, Heredia",
      lblShield: "Brasão Oficial",
      lblRosa: "Rosa dos Ventos",
      lblAniv: "Aniversário",
      stat1: "Fundado em 8 de fevereiro · Heredia",
      stat2: "Especialidades Técnicas",
      stat3: "Oficinas Exploratórias e Noturno",
      stat4: "Rampas, Ginásio e Áreas Verdes",
      galEyebrow: "Acervo Fotográfico Real · Toque em qualquer foto para ampliar",
      galTitle: "Entrada, Ginásio, Quadra, Salas e Heredia",
      galSub: "Uma estrutura arquitetônica contemporânea e funcional concebida para a aprendizagem técnica integral: entrada institucional, quadra coberta com arquibancadas, auditório para formaturas, oficinas, laboratórios de informática, refeitório, praça verde e rampas acessíveis.",
      tagGym: "Ginásio, Quadra e Arquibancadas",
      cardGymT: "Ginásio Poliesportivo Coberto",
      cardGymP: "Ampla quadra coberta com arquibancadas dedicada à educação física, a torneios estudantis, à convivência escolar e a solenidades durante todo o ano.",
      tagHeredia: "Heredia · Cidade das Flores",
      cardHerediaT: "Orgulho Herediano: Mercedes Norte e El Fortín",
      cardHerediaP: "A 400 metros ao norte da Igreja Católica e da praça de Mercedes Norte, integramos com orgulho o patrimônio cultural e educacional do Cantão Central de Heredia.",
      fAll: "Todas (12)",
      fGym: "Ginásio e Auditório",
      fCampus: "Entrada, Campus e Salas",
      fLabs: "Oficinas e Informática",
      fGreen: "Áreas Verdes e Refeitório",
      antEyebrow: "Fundado em 8 de fevereiro de 2012 · Heredia",
      antTitle: "Antecedentes Institucionais",
      antSub: "Registro oficial da nossa fundação, consolidação estrutural e crescimento acadêmico em Mercedes Norte, Heredia.",
      orgEyebrow: "Estrutura Organizacional MEP · Colégio Técnico Profissional",
      orgTitle: "Organograma Institucional",
      orgSub: "Organização formal do Colegio Técnico Profesional Mercedes Norte na Direção Regional de Ensino Heredia (Circuito 02).",
      idEyebrow: "Princípios Institucionais",
      idTitle: "Missão, Visão, Objetivo Geral e Valores",
      idSub: "Fundamentos pedagógicos e éticos consagrados pela Lei Fundamental de Educação da Costa Rica.",
      mTag: "Missão", mTitle: "Missão Oficial",
      mBody: "Somos uma instituição educativa que abrange o III Ciclo e a Educação Diversificada Técnica e que, por meio de uma pedagogia holística, criativa e crítica, promove a construção de uma aprendizagem significativa voltada à formação integral de seus estudantes como futuros profissionais, destacados por seus valores humanos, ideias inovadoras e aptidões empreendedoras, em um ambiente de convivência harmoniosa.",
      vTag: "Visão", vTitle: "Visão Institucional",
      vBody: "Oferecer um serviço educativo de excelência aos jovens da província de Heredia por meio de uma formação integral que potencialize a realização vocacional de cada pessoa, respondendo com assertividade a uma sociedade em permanente transformação que exige agentes de inovação e promotores de uma cultura de paz.",
      oTag: "Objetivo", oTitle: "Objetivo Geral",
      oBody: "Cumprir os fins da educação costarriquenha estabelecidos pela Lei Fundamental de Educação, mediante uma formação integral que desenvolva cidadãos reconhecidos por seus valores, pensamento inovador e espírito empreendedor, plenamente capacitados para o mercado de trabalho e a continuidade no ensino superior.",
      valTag: "8 Pilares Formativos", valTitle: "Valores Institucionais",
      valSub: "Convivência respeitosa nas salas de aula, nas oficinas, no ginásio, nos estágios empresariais e na comunidade herediana:",
      espEyebrow: "Oferta Acadêmica e Técnica · MEP",
      espTitle: "Especialidades Técnicas, Oficinas e Seção Noturna",
      espSub: "Seis especialidades técnicas diurnas, oficinas exploratórias no III Ciclo e seção técnica noturna para jovens e adultos.",
      newsEyebrow: "Comunicação Oficial · Transparência MEP",
      newsTitle: "Notícias, Circulares e Normativa Institucional",
      newsSub: "Comunicados oficiais do ano letivo, circulares às famílias, procedimentos de admissão ao 7.º ano e regimento interno vigente.",
      locEyebrow: "Contato Direto e GPS",
      locTitle: "Localização GPS, Google Maps e Formulário",
      locSub: "400 metros ao norte da Igreja Católica de Mercedes Norte, Heredia, Costa Rica.",
      formTitle: "✉️ Formulário de Consulta",
      formSub: "Envie suas solicitações sobre matrículas, especialidades, seção noturna ou secretaria diretamente ao e-mail oficial do MEP.",
      lblName: "Nome completo", lblEmail: "Endereço de e-mail", lblSubject: "Assunto", lblMsg: "Mensagem",
      btnSend: "Enviar consulta ao e-mail oficial do MEP"
    }
  };

  /* Diccionario formal completo para traducir el 100 % de tarjetas, valores, organigrama, antecedentes, especialidades y pie */
  var FULL_TEXT_DICT = {
    "Entrada Principal": { en: "Main Entrance", fr: "Entrée Principale", pt: "Entrada Principal" },
    "Fachada del Colegio": { en: "School Facade", fr: "Façade de l'Établissement", pt: "Fachada do Colégio" },
    "Acceso oficial 400 m norte de la Iglesia Católica de Mercedes Norte, Heredia.": {
      en: "Official entrance located 400 m north of the Catholic Church of Mercedes Norte, Heredia.",
      fr: "Accès officiel situé à 400 m au nord de l'Église Catholique de Mercedes Norte, Heredia.",
      pt: "Acesso oficial situado a 400 m ao norte da Igreja Católica de Mercedes Norte, Heredia."
    },
    "Deporte y Recreación": { en: "Sports & Recreation", fr: "Sport et Loisirs", pt: "Esporte e Recreação" },
    "Cancha Deportiva": { en: "Sports Court", fr: "Terrain de Sport", pt: "Quadra Esportiva" },
    "Espacio techado y ventilado para fútbol sala, baloncesto, voleibol y convivencia.": {
      en: "A covered, well-ventilated court for futsal, basketball, volleyball, and student gatherings.",
      fr: "Un espace couvert et aéré destiné au futsal, au basket-ball, au volley-ball et à la vie scolaire.",
      pt: "Espaço coberto e arejado para futsal, basquetebol, voleibol e integração estudantil."
    },
    "Graduaciones": { en: "Graduations", fr: "Remises de Diplômes", pt: "Formaturas" },
    "Auditorio Institucional": { en: "Institutional Auditorium", fr: "Auditorium Institutionnel", pt: "Auditório Institucional" },
    "Sala audiovisual equipada para ceremonias de graduación, foros y charlas empresariales.": {
      en: "An audiovisual hall equipped for graduation ceremonies, academic forums, and industry talks.",
      fr: "Une salle audiovisuelle équipée pour les cérémonies de remise de diplômes, forums et conférences.",
      pt: "Sala audiovisual equipada para cerimônias de formatura, fóruns e palestras empresariais."
    },
    "Accesibilidad Ley 7600": { en: "Accessibility Law 7600", fr: "Accessibilité Loi 7600", pt: "Acessibilidade Lei 7600" },
    "Edificios, Rampas y Escaleras": { en: "Buildings, Ramps & Stairways", fr: "Bâtiments, Rampes et Escaliers", pt: "Edifícios, Rampas e Escadas" },
    "Pabellones conectados mediante rampas inclusivas, escaleras seguras y pasos techados.": {
      en: "Academic wings linked by universal-access ramps, safe stairways, and covered walkways.",
      fr: "Pavillons reliés par des rampes accessibles, des escaliers sécurisés et des passages couverts.",
      pt: "Pavilhões interligados por rampas inclusivas, escadas seguras e passarelas cobertas."
    },
    "Aulas Académicas": { en: "Academic Classrooms", fr: "Salles de Classe", pt: "Salas Acadêmicas" },
    "Pabellones de Aulas": { en: "Classroom Pavilions", fr: "Pavillons de Cours", pt: "Pavilhões de Salas" },
    "Aulas amplias y ventiladas para la formación académica integral de III y IV Ciclo.": {
      en: "Spacious, naturally ventilated classrooms supporting comprehensive III and IV Cycle education.",
      fr: "Salles de classe spacieuses et aérées dédiées à la formation intégrale des IIIe et IVe Cycles.",
      pt: "Salas de aula amplas e ventiladas para a formação acadêmica integral do III e IV Ciclos."
    },
    "Infraestructura": { en: "Infrastructure", fr: "Infrastructure", pt: "Infraestrutura" },
    "Corredores Techados": { en: "Covered Walkways", fr: "Allées Couvertes", pt: "Corredores Cobertos" },
    "Circulación limpia, ordenada y segura para toda nuestra comunidad educativa.": {
      en: "Clean, well-organized, and secure circulation corridors for our entire educational community.",
      fr: "Des couloirs de circulation propres, ordonnés et sûrs pour l'ensemble de la communauté éducative.",
      pt: "Circulação limpa, organizada e segura para toda a nossa comunidade escolar."
    },
    "Tecnología": { en: "Technology", fr: "Technologie", pt: "Tecnologia" },
    "Laboratorios de Cómputo": { en: "Computer Laboratories", fr: "Laboratoires Informatiques", pt: "Laboratórios de Informática" },
    "Equipamiento tecnológico actualizado para prácticas técnicas y certificaciones.": {
      en: "Up-to-date computing equipment supporting hands-on technical practice and certifications.",
      fr: "Un équipement informatique moderne consacré aux travaux pratiques et aux certifications.",
      pt: "Equipamentos tecnológicos atualizados para práticas técnicas e certificações."
    },
    "Informática": { en: "Information Technology", fr: "Informatique", pt: "Informática" },
    "Desarrollo Web y Ciberseguridad": { en: "Web Development & Cybersecurity", fr: "Développement Web et Cybersécurité", pt: "Desenvolvimento Web e Cibersegurança" },
    "Entorno práctico para programación, diseño web seguro y defensa de redes.": {
      en: "A practical environment for software engineering, secure web architecture, and network defense.",
      fr: "Un environnement pratique dédié à la programmation, au web sécurisé et à la défense des réseaux.",
      pt: "Ambiente prático voltado à programação, ao design web seguro e à defesa de redes."
    },
    "Talleres Técnicos": { en: "Technical Workshops", fr: "Ateliers Techniques", pt: "Oficinas Técnicas" },
    "Taller de Electrónica Industrial": { en: "Industrial Electronics Workshop", fr: "Atelier d'Électronique Industrielle", pt: "Oficina de Eletrônica Industrial" },
    "Bancos de prueba, instrumentación electrónica y seguridad ocupacional en taller.": {
      en: "Test benches, electronic instrumentation, and occupational safety standards in every workshop.",
      fr: "Bancs d'essai, instrumentation électronique et sécurité au travail au cœur de l'atelier.",
      pt: "Bancadas de teste, instrumentação eletrônica e segurança ocupacional em oficina."
    },
    "Idiomas": { en: "Languages", fr: "Langues", pt: "Idiomas" },
    "Laboratorio de Inglés": { en: "English Language Lab", fr: "Laboratoire d'Anglais", pt: "Laboratório de Inglês" },
    "Formación bilingüe orientada a centros de servicios y proyección profesional global.": {
      en: "Bilingual training tailored for service centers and international career readiness.",
      fr: "Une formation bilingue tournée vers les centres de services et le rayonnement international.",
      pt: "Formação bilíngue voltada a centros de serviços e projeção profissional internacional."
    },
    "Entorno Saludable": { en: "Healthy Environment", fr: "Cadre Sain", pt: "Ambiente Saudável" },
    "Zonas Verdes y Plaza": { en: "Green Spaces & Lawn Plaza", fr: "Espaces Verts et Esplanade", pt: "Áreas Verdes e Praça" },
    "Áreas verdes con zacate y jardines cuidados que promueven cultura ambiental y paz.": {
      en: "Well-tended lawns and gardens that nurture environmental stewardship and peaceful coexistence.",
      fr: "Des pelouses et jardins soignés qui encouragent la conscience écologique et la sérénité.",
      pt: "Gramados e jardins cuidados que promovem a consciência ambiental e a cultura de paz."
    },
    "Bienestar PANEA": { en: "PANEA Student Dining", fr: "Restauration Scolaire PANEA", pt: "Bem-Estar PANEA" },
    "Comedor Estudiantil": { en: "Student Dining Hall", fr: "Réfectoire Scolaire", pt: "Refeitório Estudantil" },
    "Servicio de alimentación estudiantil digno, limpio y ordenado para la permanencia escolar.": {
      en: "Dignified, clean, and well-managed student meal service supporting academic retention.",
      fr: "Un service de restauration scolaire digne, propre et organisé favorisant la réussite éducative.",
      pt: "Serviço de alimentação escolar digno, limpo e organizado em apoio à permanência estudantil."
    },
    "8 Feb 2012 · Fundación": { en: "Feb 8, 2012 · Founding", fr: "8 fév. 2012 · Fondation", pt: "8 fev. 2012 · Fundação" },
    "Primeros Pasos": { en: "First Steps", fr: "Les Débuts", pt: "Primeiros Passos" },
    "Abril 2012 · Sede Propia": { en: "April 2012 · Permanent Campus", fr: "Avril 2012 · Campus Propre", pt: "Abril 2012 · Sede Própria" },
    "Construcción en Firme": { en: "Campus Construction", fr: "Construction du Campus", pt: "Construção da Sede" },
    "2019 · Consolidación": { en: "2019 · Consolidation", fr: "2019 · Consolidation", pt: "2019 · Consolidação" },
    "Prestigio en Heredia": { en: "Regional Distinction", fr: "Rayonnement à Heredia", pt: "Prestígio em Heredia" },
    "2026 · Innovación": { en: "2026 · Innovation", fr: "2026 · Innovation", pt: "2026 · Inovação" },
    "Campus Moderno y Digital": { en: "Modern & Digital Campus", fr: "Campus Moderne et Numérique", pt: "Campus Moderno e Digital" },
    "Ministerio de Educación Pública (MEP)": { en: "Ministry of Public Education (MEP)", fr: "Ministère de l'Éducation Publique (MEP)", pt: "Ministério da Educação Pública (MEP)" },
    "Dirección Regional de Enseñanza Heredia · Supervisión Educativa Circuito 02": {
      en: "Regional Directorate of Education Heredia · Circuit 02 Educational Supervision",
      fr: "Direction Régionale d'Enseignement Heredia · Supervision Éducative Circuit 02",
      pt: "Direção Regional de Ensino Heredia · Supervisão Educativa Circuito 02"
    },
    "Junta Administrativa": { en: "Administrative Board", fr: "Conseil d'Administration", pt: "Junta Administrativa" },
    "Dirección Institucional": { en: "School Principal's Office", fr: "Direction de l'Établissement", pt: "Direção Institucional" },
    "Gobierno Estudiantil y Coopeconvivir R.L.": { en: "Student Government & Coopeconvivir R.L.", fr: "Gouvernement Étudiant et Coopeconvivir R.L.", pt: "Grêmio Estudantil e Coopeconvivir R.L." },
    "Consejo de Profesores": { en: "Faculty Council", fr: "Conseil des Professeurs", pt: "Conselho de Professores" },
    "Comité de Evaluación": { en: "Assessment Committee", fr: "Comité d'Évaluation", pt: "Comitê de Avaliação" },
    "Comité de Apoyo Educativo": { en: "Educational Support Committee", fr: "Comité de Soutien Éducatif", pt: "Comitê de Apoio Educativo" },
    "Comisión de Gestión del Riesgo": { en: "Risk Management Committee", fr: "Commission de Gestion des Risques", pt: "Comissão de Gestão de Riscos" },
    "Coordinación Técnica": { en: "Technical Coordination", fr: "Coordination Technique", pt: "Coordenação Técnica" },
    "Coordinación con la Empresa": { en: "Industry Liaison Office", fr: "Coordination avec les Entreprises", pt: "Coordenação com Empresas" },
    "Coordinación Académica": { en: "Academic Coordination", fr: "Coordination Académique", pt: "Coordenação Acadêmica" },
    "Sección Técnica Nocturna": { en: "Evening Technical Section", fr: "Section Technique Nocturne", pt: "Seção Técnica Noturna" },
    "Departamento de Orientación": { en: "Guidance & Counseling Department", fr: "Département d'Orientation", pt: "Departamento de Orientação" },
    "Auxiliares y Secretaría": { en: "Administrative Staff & Secretariat", fr: "Secrétariat et Auxiliaires", pt: "Secretaria e Auxiliares" },
    "Biblioteca (CRA) y Laboratorios": { en: "Library (CRA) & Laboratories", fr: "Bibliothèque (CRA) et Laboratoires", pt: "Biblioteca (CRA) e Laboratórios" },
    "Comedor, Seguridad y Conserjería": { en: "Dining, Security & Facilities", fr: "Réfectoire, Sécurité et Entretien", pt: "Refeitório, Segurança e Zeladoria" },
    "Honestidad": { en: "Honesty", fr: "Honnêteté", pt: "Honestidade" },
    "Respeto": { en: "Respect", fr: "Respect", pt: "Respeito" },
    "Compromiso": { en: "Commitment", fr: "Engagement", pt: "Compromisso" },
    "Disciplina": { en: "Discipline", fr: "Discipline", pt: "Disciplina" },
    "Solidaridad": { en: "Solidarity", fr: "Solidarité", pt: "Solidariedade" },
    "Tolerancia": { en: "Tolerance", fr: "Tolérance", pt: "Tolerância" },
    "Perseverancia": { en: "Perseverance", fr: "Persévérance", pt: "Perseverança" },
    "Trabajo en equipo": { en: "Teamwork", fr: "Travail d'équipe", pt: "Trabalho em equipe" },
    "Cooperativismo Estudiantil": { en: "Student Cooperativism", fr: "Coopérativisme Scolaire", pt: "Cooperativismo Estudantil" },
    "Conocer Coopeconvivir →": { en: "Explore Coopeconvivir →", fr: "Découvrir Coopeconvivir →", pt: "Conhecer a Coopeconvivir →" },
    "Ciberseguridad": { en: "Cybersecurity", fr: "Cybersécurité", pt: "Cibersegurança" },
    "Informática en Desarrollo Web": { en: "Web Development IT", fr: "Informatique en Développement Web", pt: "Informática em Desenvolvimento Web" },
    "Electrónica Industrial": { en: "Industrial Electronics", fr: "Électronique Industrielle", pt: "Eletrônica Industrial" },
    "Contabilidad": { en: "Accounting", fr: "Comptabilité", pt: "Contabilidade" },
    "Administración, Logística y Distribución": { en: "Administration, Logistics & Distribution", fr: "Administration, Logistique et Distribution", pt: "Administração, Logística e Distribuição" },
    "Ejecutivo para Centros de Servicios": { en: "Executive for Service Centers", fr: "Cadre en Centres de Services", pt: "Executivo para Centros de Serviços" },
    "Talleres Exploratorios": { en: "Exploratory Workshops", fr: "Ateliers Exploratoires", pt: "Oficinas Exploratórias" },
    "Avisos y Noticias Oficiales": { en: "Official News & Notices", fr: "Actualités et Avis Officiels", pt: "Avisos e Notícias Oficiais" },
    "Circulares Oficiales": { en: "Official Circulars", fr: "Circulaires Officielles", pt: "Circulares Oficiais" },
    "Normativa Interna 2026 (PDF)": { en: "Internal Regulations 2026 (PDF)", fr: "Règlement Intérieur 2026 (PDF)", pt: "Normativa Interna 2026 (PDF)" },
    "Admisión Sétimo 2026–2027 (PDF)": { en: "7th Grade Admissions 2026–2027 (PDF)", fr: "Admission 7e Année 2026–2027 (PDF)", pt: "Admissão 7.º Ano 2026–2027 (PDF)" },
    "📰 Ver Noticias": { en: "📰 View News", fr: "📰 Voir les Actualités", pt: "📰 Ver Notícias" },
    "📞 Llamar a Secretaría": { en: "📞 Call Secretariat", fr: "📞 Appeler le Secrétariat", pt: "📞 Ligar para a Secretaria" },
    "📢 Abrir Circulares y Documentos": { en: "📢 Open Circulars & Documents", fr: "📢 Ouvrir les Circulaires", pt: "📢 Abrir Circulares e Documentos" },
    "📄 Descargar Normativa PDF": { en: "📄 Download Regulations PDF", fr: "📄 Télécharger le Règlement PDF", pt: "📄 Baixar Normativa PDF" },
    "📋 Ver Procedimiento PDF": { en: "📋 View Procedure PDF", fr: "📋 Voir la Procédure PDF", pt: "📋 Ver Procedimento PDF" },
    "📍 Cómo Llegar y Teléfonos": { en: "📍 Directions & Telephones", fr: "📍 Accès et Téléphones", pt: "📍 Como Chegar e Telefones" },
    "Atención a Familias": { en: "Family Services", fr: "Accueil des Familles", pt: "Atendimento às Famílias" },
    "Tecnología y Seguridad": { en: "Technology & Security", fr: "Technologie et Sécurité", pt: "Tecnologia e Segurança" },
    "Tecnología Web": { en: "Web Technology", fr: "Technologie Web", pt: "Tecnologia Web" },
    "Área Industrial": { en: "Industrial Field", fr: "Secteur Industriel", pt: "Área Industrial" },
    "Comercio y Finanzas": { en: "Commerce & Finance", fr: "Commerce et Finances", pt: "Comércio e Finanças" },
    "Operaciones": { en: "Operations", fr: "Opérations", pt: "Operações" },
    "Servicios Bilingües": { en: "Bilingual Services", fr: "Services Bilingues", pt: "Serviços Bilíngues" },
    "Noticias del Curso Lectivo": { en: "School-Year News", fr: "Actualités Scolaires", pt: "Notícias do Ano Letivo" },
    "Circulares y Protocolos MEP": { en: "MEP Circulars & Protocols", fr: "Circulaires et Protocoles MEP", pt: "Circulares e Protocolos MEP" },
    "Reglamento Vigente": { en: "Current Regulations", fr: "Règlement en Vigueur", pt: "Regimento Vigente" },
    "Nuevo Ingreso": { en: "New Admissions", fr: "Nouvelles Admissions", pt: "Novas Matrículas" }
  };

  /* Guardar textos originales en español para restaurar 100 % limpio al volver a ES */
  var autoNodes = [];
  document.querySelectorAll("h3, .tag, .t-year, .valor-chip, .org-node strong, .org-node span, .photo-body p, .card a.btn").forEach(function (el) {
    if (el.hasAttribute("data-i18n")) return;
    var raw = el.textContent.trim();
    if (FULL_TEXT_DICT[raw]) {
      autoNodes.push({ el: el, es: raw });
    }
  });

  var langBtns = document.querySelectorAll(".lang-btn");
  function applyLang(code) {
    var dict = I18N[code] || I18N.es;
    document.documentElement.lang = code === "es" ? "es-CR" : code;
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
    langBtns.forEach(function (b) {
      var active = b.getAttribute("data-lang") === code;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  var savedLang = "es";
  try { savedLang = localStorage.getItem("ctpmn_lang_v2") || "es"; } catch (_e) {}
  applyLang(I18N[savedLang] ? savedLang : "es");
  langBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      var code = b.getAttribute("data-lang") || "es";
      applyLang(code);
      try { localStorage.setItem("ctpmn_lang_v2", code); } catch (_e) {}
    });
  });

  /* 3. Emblema dinámico automático de Aniversario (Fundado el 8 de febrero de 2012) */
  (function renderAniversarioDinamico() {
    var FUNDACION = 2012;
    var hoy = new Date();
    var anio = hoy.getFullYear();
    var mes = hoy.getMonth() + 1;
    var dia = hoy.getDate();
    var cumplidos = anio - FUNDACION;
    if (mes < 2 || (mes === 2 && dia < 8)) cumplidos = Math.max(1, cumplidos - 1);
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

  /* 6. Registro de Service Worker PWA (instalable y disponible sin conexión) */
  if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }
})();
