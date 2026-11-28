// Bilingual Content (Catalan & Spanish)
const translations = {
  ca: {
    pageTitle: "El nostre Casament | 30 de Gener de 2027",
    "nav.monogram": "AiE",
    "nav.schedule": "Programa",
    "nav.locations": "Ubicacions",
    "nav.transport": "Autocars",
    "nav.dresscode": "Vestimenta",
    "nav.gifts": "Regals",
    "nav.rsvp": "RSVP",
    "nav.rsvp_cta": "Confirmar",

    "hero.tagline": "Ens casem!",
    "hero.names": "Alegria i Edu",
    // "hero.subtitle": "Tenim moltes ganes de compartir aquest dia tan especial amb tu",
    "hero.date": "Dissabte, 30 de Gener de 2027",
    "hero.cities": "Barcelona & La Garriga",
    "hero.rsvp_btn": "Confirmar Assistència",
    // "hero.calendar_btn": "Afegir a l'agenda",

    "timer.days": "Dies",
    "timer.hours": "Hores",
    "timer.minutes": "Minuts",
    "timer.seconds": "Segons",

    "schedule.section_tag": "El dia del casament",
    "schedule.title": "El Programa",
    "schedule.subtitle": "Els horaris clau de la celebració per acompanyar-nos en cada moment",
    "schedule.maps_btn": "Veure a Google Maps",
    "schedule.maps_btn_pkg": "Veure parking a Google Maps",

    "schedule.item0.title": "Arribada a l'església",
    "schedule.item0.badge": "Barcelona",
    "schedule.item0.venue": "Església de la Mare de Déu de Pompeia",
    "schedule.item0.desc": "Recomanem el Parking Saba Bamsa Jardinets de Gràcia. És possible que us trobeu Gràcia tancada al trànsit, sempre podeu demanar que us moguin la tanca per accedir al parking.",

    "schedule.item1.title": "La Cerimònia",
    "schedule.item1.badge": "Barcelona",
    "schedule.item1.venue": "Església de la Mare de Déu de Pompeia",
    "schedule.item1.desc": "Església del convent dels Caputxins de Barcelona.",

    "schedule.item2.title": "Desplaçament cap a la finca",
    "schedule.item2.desc": "Temps per acomiadar els nuvis a la sortida de l'església i desplaçar-se cap a La Garriga (uns 40 minuts de trajecte per la C-17). Hi haurà servei d'autocar cap a Ca n'Illa (trobareu tots els detalls dels autocars i tornades a la secció d'Autocars).",

    "schedule.item3.title": "Aperitiu, Banquet i Festa",
    "schedule.item3.badge": "La Garriga",
    "schedule.item3.venue": "Masia Ca n'Illa",
    "schedule.item3.desc": "Començarem amb l'aperitiu a l'aire lliure als jardins de la masia, seguit del dinar i la posterior festa amb barra lliure i música fins que el cos aguanti!",

    "locations.tag": "Com arribar-hi",
    "locations.title": "Les Ubicacions",
    "locations.card1.label": "La Cerimònia - 12:00 h",
    "locations.card1.parking_tips": "Aparcament recomanat: Parking Saba Bamsa Jardinets de Gràcia. Si veniu en transport públic: Metro L3/L5 Diagonal o FGC Provença.",
    "locations.card1.directions": "Com arribar a l'església",

    "locations.card2.label": "El Banquet - 15:00 h",
    "locations.card2.parking_tips": "Aparcament i accés: La masia es troba en una zona industrial de fàcil accés i amb aparcament al mateix carrer. Accés directe i molt còmode des de l'autovia C-17 (sortida La Garriga).",
    "locations.card2.directions": "Com arribar a Ca n'Illa",

    "transport.tag": "Mobilitat",
    "transport.title": "Autocars i Transport",
    "transport.subtitle": "Perquè pugueu gaudir i celebrar sense preocupar-vos del cotxe, posem a la vostra disposició les següents opcions de transport:",
    "transport.card1.badge": "~10:30 h · Anada",
    "transport.card1.title": "Igualada ➔ Barcelona",
    "transport.card1.route": "Igualada ➔ Església de Pompeia",
    "transport.card1.desc": "Servei d'autocar amb sortida des d'Igualada cap a Barcelona, amb arribada directa a l'església per a la cerimònia (12:00 h).",
    "transport.card2.badge": "~13:45 h · Desplaçament",
    "transport.card2.title": "Barcelona ➔ Ca n'Illa",
    "transport.card2.route": "Església de Pompeia ➔ Masia Ca n'Illa (La Garriga)",
    "transport.card2.desc": "En acabar la cerimònia, l'autocar traslladarà els convidats des de l'església directament fins a la finca per a l'aperitiu i el banquet.",
    "transport.card3.badge": "Fi de festa · Tornada",
    "transport.card3.title": "Ca n'Illa ➔ Igualada",
    "transport.card3.route": "Masia Ca n'Illa ➔ Igualada",
    "transport.card3.desc": "Servei d'autocar de tornada cap a Igualada en finalitzar la festa perquè tothom pugui gaudir i beure tranquil·lament.",
    "transport.card4.badge": "Fi de festa · Barcelona",
    "transport.card4.title": "Ca n'Illa ➔ Barcelona",
    "transport.card4.route": "Masia Ca n'Illa ➔ Barcelona (Taxis)",
    "transport.card4.desc": "Per als convidats que tornin a Barcelona un cop acabada la festa, coordinarem servei de taxis des de la mateixa masia.",
    "transport.rsvp_note": "Recorda indicar al formulari de confirmació quins trajectes faràs servir per reservar la teva plaça.",
    "transport.rsvp_btn": "Indicar al formulari",

    "dresscode.tag": "Codi de Vestimenta",
    "dresscode.title": "Formal · Elegant",
    "dresscode.p1": "Com que molts ens heu preguntat: serà un casament d'estil formal i elegant.",
    "dresscode.p2": "Tot i així, no hi ha cap etiqueta estricta: l'únic requisit indispensable és que vingueu molt afavorits, ben còmodes i amb moltes ganes de gaudir i celebrar!",
    "dresscode.p3": "Ah, només una persona pot anar de blanc, ullet ullet.",

    "rsvp.tag": "Esperem comptar amb tu",
    "rsvp.title": "Confirmació d'Assistència",
    "rsvp.subtitle": "Si us plau, confirma la teva assistència a través del següent formulari. Ens ajudarà moltíssim a gestionar el banquet, al·lèrgies i places d'autocar.",
    "rsvp.deadline_tag": "Data límit recomanada",
    "rsvp.deadline": "15 de Desembre de 2026",
    "rsvp.form_btn": "Obrir Formulari de Confirmació",
    "rsvp.form_note": "El formulari de Google demanarà: noms dels assistents, intoleràncies / menú especial, servei d'autocar i cançó per a la festa!",
    "rsvp.contact": "Tens algun dubte? Pots escriure'ns directament per WhatsApp a qualsevol dels dos.",

    "gifts.tag": "Un regal",
    "gifts.title": "El millor regal és compartir-ho amb vosaltres",
    "gifts.desc": "La vostra presència serà el nostre millor regal. Tot i així, si ens voleu fer un detall, qualsevol aportació que ens ajudi a començar la nostra vida en família serà rebuda amb molt d'afecte.",
    "gifts.holder_label": "Titulars:",
    "gifts.holder": "Eduardo Soto Ballesteros",
    "gifts.copy_btn": "Copiar IBAN",
    "gifts.concept_note": "Concepte suggerit: El vostre nom + un bon desig!",

    "footer.monogram": "AiE",
    "footer.closing": "Fet amb molt d'amor per a tots vosaltres"
  },

  es: {
    pageTitle: "Nuestra Boda | 30 de Enero de 2027",
    "nav.monogram": "AiE",
    "nav.schedule": "Programa",
    "nav.locations": "Ubicaciones",
    "nav.transport": "Autobuses",
    "nav.dresscode": "Vestimenta",
    "nav.gifts": "Regalos",
    "nav.rsvp": "RSVP",
    "nav.rsvp_cta": "Confirmar",

    "hero.tagline": "¡Nos casamos!",
    "hero.names": "Alegria y Edu",
    // "hero.subtitle": "Tenemos muchísimas ganas de compartir este día tan especial contigo",
    "hero.date": "Sábado, 30 de Enero de 2027",
    "hero.cities": "Barcelona & La Garriga",
    "hero.rsvp_btn": "Confirmar Asistencia",
    "hero.calendar_btn": "Añadir a la agenda",

    "timer.days": "Días",
    "timer.hours": "Horas",
    "timer.minutes": "Minutos",
    "timer.seconds": "Segundos",

    "schedule.section_tag": "El día de la boda",
    "schedule.title": "El Programa",
    "schedule.subtitle": "Los horarios clave de la celebración para acompañarnos en cada momento",
    "schedule.maps_btn": "Ver en Google Maps",
    "schedule.maps_btn_pkg": "Ver parking en Google Maps",

    "schedule.item0.title": "Llegada a la iglesia",
    "schedule.item0.badge": "Barcelona",
    "schedule.item0.venue": "Església de la Mare de Déu de Pompeia",
    "schedule.item0.desc": "Recomendamos el Parking Saba Bamsa Jardinets de Gràcia. Es posible que os encontréis el barrio de Gracia cerrado al tráfico, siempre podeis pedir que os aparten la valla para pasar al parking.",

    "schedule.item1.title": "La Ceremonia",
    "schedule.item1.badge": "Barcelona",
    "schedule.item1.venue": "Església de la Mare de Déu de Pompeia",
    "schedule.item1.desc": "Iglesia del convento de los Capuchinos de Barcelona.",

    "schedule.item2.title": "Trayecto hacia la finca",
    "schedule.item2.desc": "Tiempo para despedir a los novios a la salida de la iglesia y desplazarse hacia La Garriga (unos 40 minutos de trayecto por la C-17). Habrá servicio de autobús hacia Ca n'Illa (podéis consultar todos los detalles de los autobuses y vueltas en la sección de Autobuses).",

    "schedule.item3.title": "Aperitivo, Banquete y Fiesta",
    "schedule.item3.badge": "La Garriga",
    "schedule.item3.venue": "Masia Ca n'Illa",
    "schedule.item3.desc": "¡Comenzaremos con el aperitivo al aire libre en los jardines de la masía, seguido del almuerzo y la posterior fiesta con barra libre y música hasta que el cuerpo aguante!",

    "locations.tag": "Cómo llegar",
    "locations.title": "Las Ubicaciones",
    "locations.card1.label": "La Ceremonia - 12:00 h",
    "locations.card1.parking_tips": "Aparcamiento recomendado: Parking Saba Bamsa Jardinets de Gràcia. En transporte público: Metro L3/L5 Diagonal o FGC Provença.",
    "locations.card1.directions": "Cómo llegar a la iglesia",

    "locations.card2.label": "El Banquete - 15:00 h",
    "locations.card2.parking_tips": "Aparcamiento y acceso: La masía se encuentra en una zona industrial de fácil acceso y con aparcamiento en la misma calle. Acceso directo y muy cómodo desde la autovía C-17 (salida La Garriga).",
    "locations.card2.directions": "Cómo llegar a Ca n'Illa",

    "transport.tag": "Movilidad",
    "transport.title": "Autobuses y Transporte",
    "transport.subtitle": "Para que podáis disfrutar y celebrar sin preocuparos del coche, ponemos a vuestra disposición las siguientes opciones de transporte:",
    "transport.card1.badge": "~10:30 h · Ida",
    "transport.card1.title": "Igualada ➔ Barcelona",
    "transport.card1.route": "Igualada ➔ Església de Pompeia",
    "transport.card1.desc": "Servicio de autobús con salida desde Igualada hacia Barcelona, con llegada directa a la iglesia para la ceremonia (12:00 h).",
    "transport.card2.badge": "~13:45 h · Traslado",
    "transport.card2.title": "Barcelona ➔ Ca n'Illa",
    "transport.card2.route": "Església de Pompeia ➔ Masia Ca n'Illa (La Garriga)",
    "transport.card2.desc": "Al finalizar la ceremonia, el autobús trasladará a los invitados desde la iglesia directamente hasta la finca para el aperitivo y banquete.",
    "transport.card3.badge": "Fin de fiesta · Vuelta",
    "transport.card3.title": "Ca n'Illa ➔ Igualada",
    "transport.card3.route": "Masia Ca n'Illa ➔ Igualada",
    "transport.card3.desc": "Servicio de autobús de vuelta hacia Igualada al finalizar la fiesta para que todos puedan disfrutar y beber tranquilamente.",
    "transport.card4.badge": "Fin de fiesta · Barcelona",
    "transport.card4.title": "Ca n'Illa ➔ Barcelona",
    "transport.card4.route": "Masia Ca n'Illa ➔ Barcelona (Taxis)",
    "transport.card4.desc": "Para los invitados que regresen a Barcelona al terminar la fiesta, coordinaremos servicio de taxis desde la propia masía.",
    "transport.rsvp_note": "Recuerda indicar en el formulario de confirmación qué trayectos utilizarás para poder reservar tu plaza.",
    "transport.rsvp_btn": "Indicar en formulario",

    "dresscode.tag": "Código de Vestimenta",
    "dresscode.title": "Formal · Elegante",
    "dresscode.p1": "Como muchos nos habéis preguntado por el vestuario: será una boda de estilo formal y elegante.",
    "dresscode.p2": "Sin embargo, no hay ninguna etiqueta estricta: lo único imprescindible es que vengáis muy favorecidos, cómodos y con ganas de disfrutar y celebrar.", 
    "dresscode.p3": "Ah, solo una persona puede ir de blanco. Guiño, guiño",

    "rsvp.tag": "Esperamos contar contigo",
    "rsvp.title": "Confirmación de Asistencia",
    "rsvp.subtitle": "Por favor, confirma tu asistencia a través del siguiente formulario. Nos ayudará muchísimo a organizar el banquete, alergias y plazas de autobús.",
    "rsvp.deadline_tag": "Fecha límite recomendada",
    "rsvp.deadline": "15 de Diciembre de 2026",
    "rsvp.form_btn": "Abrir Formulario de Confirmación",
    "rsvp.form_note": "El formulario de Google te solicitará: nombres de los asistentes, intolerancias / menú especial, uso de autobús y una canción para la fiesta.",
    "rsvp.contact": "¿Tienes alguna duda? Puedes escribirnos directamente por WhatsApp a cualquiera de los dos.",

    "gifts.tag": "Un regalo",
    "gifts.title": "El mejor regalo es compartirlo con vosotros",
    "gifts.desc": "Vuestra presencia será nuestro mejor regalo. Si aun así deseáis tener un detalle con nosotros, cualquier aportación para ayudarnos a comenzar nuestra vida en familia será recibida con mucho cariño.",
    "gifts.holder_label": "Titulares:",
    "gifts.holder": "Eduardo Soto Ballesteros",
    "gifts.copy_btn": "Copiar IBAN",
    "gifts.concept_note": "Concepto sugerido: Vuestro nombre + ¡un buen deseo!",

    "footer.monogram": "AiE",
    "footer.closing": "Hecho con mucho cariño para todos vosotros"
  }
};

let currentLang = 'ca';

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  // Update button active styles
  const btnCa = document.getElementById('lang-ca');
  const btnEs = document.getElementById('lang-es');

  if (lang === 'ca') {
    btnCa.className = "px-3 py-1 rounded-full transition-all duration-200 bg-brand-sage text-white shadow-sm";
    btnEs.className = "px-3 py-1 rounded-full transition-all duration-200 text-brand-muted hover:text-brand-charcoal";
  } else {
    btnEs.className = "px-3 py-1 rounded-full transition-all duration-200 bg-brand-sage text-white shadow-sm";
    btnCa.className = "px-3 py-1 rounded-full transition-all duration-200 text-brand-muted hover:text-brand-charcoal";
  }

  // Update Page Title
  if (translations[lang]?.pageTitle) {
    document.title = translations[lang].pageTitle;
  }

  // Update all elements with data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  try {
    localStorage.setItem('wedding_lang', lang);
  } catch (e) {
    // LocalStorage might be disabled in private mode
  }
}

// Mobile Menu Toggle
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  if (menu) {
    menu.classList.toggle('hidden');
  }
}

// Countdown Timer logic to January 30, 2027, 12:00:00 CET
const weddingDate = new Date(2027, 0, 30, 12, 0, 0).getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = weddingDate - now;

  if (distance < 0) {
    document.getElementById('days').textContent = '0';
    document.getElementById('hours').textContent = '0';
    document.getElementById('minutes').textContent = '0';
    document.getElementById('seconds').textContent = '0';
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  const dEl = document.getElementById('days');
  const hEl = document.getElementById('hours');
  const mEl = document.getElementById('minutes');
  const sEl = document.getElementById('seconds');

  if (dEl) dEl.textContent = days;
  if (hEl) hEl.textContent = hours.toString().padStart(2, '0');
  if (mEl) mEl.textContent = minutes.toString().padStart(2, '0');
  if (sEl) sEl.textContent = seconds.toString().padStart(2, '0');
}

// Download .ics Calendar File
function downloadCalendarEvent() {
  const isCa = currentLang === 'ca';
  const title = isCa ? "Casament Alegria i Edu" : "Boda Alegria y Edu";
  const description = isCa 
    ? "12:00 Cerimònia a l'Església de Pompeia (Barcelona)\\n15:00 Aperitiu i Banquet a Masia Ca n'Illa (La Garriga)"
    : "12:00 Ceremonia en la Iglesia de Pompeia (Barcelona)\\n15:00 Aperitivo y Banquete en Masia Ca n'Illa (La Garriga)";
  const location = "Av. Diagonal, 450, Barcelona / Masia Ca n'Illa, La Garriga";

  const icsContent = 
`BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Casament Web//CA_ES
CALSCALE:GREGORIAN
METHOD:PUBLISH
BEGIN:VEVENT
SUMMARY:${title}
DESCRIPTION:${description}
LOCATION:${location}
DTSTART:20270130T110000Z
DTEND:20270131T030000Z
STATUS:CONFIRMED
BEGIN:VALARM
TRIGGER:-P1W
ACTION:DISPLAY
DESCRIPTION:Recordatori: Casament la setmana que ve!
END:VALARM
END:VEVENT
END:VCALENDAR`;

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = window.URL.createObjectURL(blob);
  link.setAttribute('download', 'casament-30-gener-2027.ics');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Copy IBAN function with visual feedback
function copyIBAN() {
  const iban = "ES3201829003910207377004";
  const btnText = document.getElementById('copy-text');
  const isCa = currentLang === 'ca';
  
  const showSuccess = () => {
    if (btnText) {
      btnText.textContent = isCa ? "Copiat! ✓" : "¡Copiado! ✓";
      setTimeout(() => {
        btnText.textContent = isCa ? translations.ca["gifts.copy_btn"] : translations.es["gifts.copy_btn"];
      }, 2500);
    }
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(iban).then(showSuccess).catch(() => {
      fallbackCopy(iban, showSuccess);
    });
  } else {
    fallbackCopy(iban, showSuccess);
  }
}

function fallbackCopy(text, callback) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand("copy");
    callback();
  } catch (err) {
    console.error("Copy failed", err);
  }
  document.body.removeChild(textarea);
}

// Initializer
document.addEventListener('DOMContentLoaded', () => {
  // Check saved language or browser language
  let savedLang = 'ca';
  try {
    savedLang = localStorage.getItem('wedding_lang') || 'ca';
  } catch (e) {
    savedLang = 'ca';
  }

  setLanguage(savedLang);
  updateCountdown();
  setInterval(updateCountdown, 1000);
});
