/* ═══════════════════════════════════════════════════════
   UANÁ HEAD SPA — main.js
   ── i18n, carrossel dep (auto-infinito), trat,
      calendário de slots, form email + WhatsApp
═══════════════════════════════════════════════════════ */

/* ─────────────────────────────────────────────────────
   CONFIGURAÇÃO — trocar antes de ir ao ar
───────────────────────────────────────────────────────*/
var CFG = {
  email:    'SEU_EMAIL@exemplo.com',          /* ← trocar */
  whatsapp: '5511999990000',                  /* ← trocar (com código do país) */
  /* Slots ocupados: 'YYYY-MM-DD|HH:MM'       */
  ocupados: [
    /* Exemplos — remover ou editar conforme agenda real */
    '2025-05-10|10:00',
    '2025-05-10|14:00',
    '2025-05-12|09:00',
    '2025-05-12|11:00',
    '2025-05-14|15:00',
  ]
};

/* ─────────────────────────────────────────────────────
   TRADUÇÕES
─────────────────────────────────────────────────────*/
var LANG = {
  pt: {
    'nav.sobre':'Sobre','nav.tratamentos':'Tratamentos','nav.espaco':'Espaço',
    'nav.dep':'Depoimentos','nav.loja':'Loja','nav.reservar':'Reservar',
    'hero.eyebrow':'Head Spa & Terapias — Beleza',
    'hero.l1':'where','hero.l2':'serenity','hero.l3':'awaits you',
    'hero.body':'Um ritual de cuidado profundo para o couro cabeludo, os cabelos e a mente.',
    'hero.cta':'Agendar sessão',
    'sobre.label':'Nossa essência','sobre.tag':'anos de ritual',
    'sobre.p1':'A Uaná nasceu de uma crença simples: o cuidado verdadeiro não acontece com pressa. Aqui, cada detalhe — a água na temperatura certa, os aromas, o toque — existe para que você se entregue completamente.',
    'sobre.p2':'Inspiradas nas técnicas japonesas de Head Spa, combinamos rituais ancestrais com ingredientes naturais para tratar o couro cabeludo, os fios e a mente com a atenção que eles merecem.',
    'sobre.pill1':'Ingredientes naturais','sobre.pill2':'Técnica japonesa','sobre.pill3':'Diagnóstico capilar',
    'sobre.cta':'Ver tratamentos',
    'sobre.title':'Uma pausa<br><em>que você merece</em>',
    'trat.label':'O que oferecemos',
    'trat.title':'Rituais<br><em>pensados para você</em>',
    'trat.feat.label':'Head Spa — Destaque',
    'trat.feat.desc':'Vapor de ozônio, esfoliação enzimática, ampola personalizada, massagem craniana profunda e finalização sedosa.',
    'trat.feat.cta':'Reservar este ritual',
    'tag.headspa':'Head Spa','tag.terapia':'Terapia','tag.beleza':'Beleza','tag.pacote':'Pacote',
    'trat.c1.name':'Ritual Clássico','trat.c1.desc':'Limpeza profunda, esfoliação e massagem com óleos essenciais.',
    'trat.c2.name':'Detox Capilar','trat.c2.desc':'Argila mineral, cromoterapia e hidratação nutritiva.',
    'trat.c3.name':'Aromaterapia Capilar','trat.c3.desc':'Blends exclusivos de óleos essenciais aplicados no couro cabeludo.',
    'trat.c4.name':'Hidratação Intensiva','trat.c4.desc':'Queratina vegetal, selamento das cutículas e brilho espelhado.',
    'trat.c5.name':'Ritual Duo','trat.c5.desc':'Dois Head Spas simultâneos com chá de boas-vindas.',
    'trat.c6.name':'Serenidade','trat.c6.desc':'Head Spa Clássico + Aromaterapia + Hidratação.',
    'quote':'"Na Uaná nós buscamos<em> desacelerar o ritmo de vida</em>,<br>dedicando cada sessão de autocuidado, a quietude,<br>e a arte silenciosa de se sentir bem."',
    'espaco.label':'O nosso espaço','espaco.m1':'Sala de Rituais','espaco.m2':'Recepção',
    'espaco.title':'Um santuário<br><em>para os sentidos</em>',
    'espaco.p1t':'Ingredientes naturais','espaco.p1d':'Cada produto é selecionado pela pureza.',
    'espaco.p2t':'Técnica japonesa','espaco.p2d':'Rituais ancestrais com toque brasileiro.',
    'espaco.p3t':'Personalizado','espaco.p3d':'Cada sessão é construída para você.',
    'espaco.p4t':'Espaço reservado','espaco.p4d':'Da música à temperatura da água.',
    'dep.label':'Love notes',
    'dep.title':'O que dizem<br><em>sobre nós</em>',
    'dep.d1':'"A experiência mais reconfortante que já tive. O Ritual Premium parece que reseta a mente. Saí completamente renovada — os cabelos e a alma."',
    'dep.d2':'"Fui com a minha irmã no Ritual Duo e foi incrível. O ambiente é lindo, o atendimento impecável. Voltamos todo mês desde então."',
    'dep.d3':'"Estava com queda intensa há meses. Três sessões de Aromaterapia Capilar e a diferença é visível."',
    'dep.d4':'"Nunca tinha vivido nada assim. Entrei ansiosa, saí em paz. O espaço, o aroma, o toque — tudo pensado para desacelerar de verdade."',
    'loja.label':'A boutique',
    'loja.title':'Leve o ritual<br><em>para casa</em>',
    'loja.sub':'Produtos selecionados para prolongar os benefícios das suas sessões.',
    'res.label':'Agende a sua visita',
    'res.title':'Reserve<br>o seu<br><em>momento</em>',
    'res.desc':'Cada sessão começa com um diagnóstico personalizado. Preencha e entraremos em contato para confirmar.',
        'form.nome':'Nome','form.nome.ph':'Seu nome completo',
    'form.tel':'Telefone',
    'form.email':'E-mail','form.email.ph':'seu@email.com',
    'form.ritual':'Ritual desejado','form.ritual.ph':'Escolha um ritual',
    'form.group.headspa':'Head Spa','form.group.terapias':'Terapias','form.group.pacotes':'Pacotes',
    'form.opt.classico':'Ritual Clássico — R$ 180','form.opt.premium':'Ritual Premium — R$ 280',
    'form.opt.detox':'Detox Capilar — R$ 220','form.opt.massagem':'Massagem Craniana — R$ 130',
    'form.opt.aroma':'Aromaterapia Capilar — R$ 150','form.opt.serenidade':'Serenidade — R$ 390',
    'form.opt.duo':'Ritual Duo — R$ 320/dupla',
    'form.datahora':'Data & Horário',
    'form.obs':'Notas','form.obs.ph':'Conte-nos sobre as suas necessidades...',
    'form.submit':'Enviar pedido de reserva',
    'cal.pick':'Escolha uma data',
    'cal.free':'Disponível','cal.busy':'Ocupado','cal.sel':'Selecionado',
    'slot.none':'Nenhum horário disponível neste dia.',
    'footer.made':'Feito com cuidado',
  },
  en: {
    'nav.sobre':'About','nav.tratamentos':'Treatments','nav.espaco':'Space',
    'nav.dep':'Reviews','nav.loja':'Shop','nav.reservar':'Book',
    'hero.eyebrow':'Head Spa & Therapies — Beauty',
    'hero.l1':'where','hero.l2':'serenity','hero.l3':'awaits you',
    'hero.body':'A deep care ritual for the scalp, hair and mind.',
    'hero.cta':'Book a session',
    'sobre.label':'Our essence','sobre.tag':'years of ritual',
    'sobre.p1':'Uaná was born from a simple belief: true care does not happen in a hurry. Here, every detail — the water at just the right temperature, the aromas, the touch — exists so you can surrender completely.',
    'sobre.p2':'Inspired by Japanese Head Spa techniques, we combine ancestral rituals with natural ingredients to treat the scalp, hair and mind with the attention they deserve.',
    'sobre.pill1':'Natural ingredients','sobre.pill2':'Japanese technique','sobre.pill3':'Hair diagnosis',
    'sobre.cta':'See treatments',
    'sobre.title':'A slowdown<br><em>you deserve</em>',
    'trat.label':'What we offer',
    'trat.title':'Thoughtfully<br><em>curated rituals</em>',
    'trat.feat.label':'Head Spa — Featured',
    'trat.feat.desc':'Ozone steam, enzymatic scalp exfoliation, personalised ampoule, deep cranial massage and silky finish.',
    'trat.feat.cta':'Book this ritual',
    'tag.headspa':'Head Spa','tag.terapia':'Therapy','tag.beleza':'Beauty','tag.pacote':'Package',
    'trat.c1.name':'Classic Ritual','trat.c1.desc':'Deep cleansing, exfoliation and massage with essential oils.',
    'trat.c2.name':'Scalp Detox','trat.c2.desc':'Mineral clay, chromotherapy and nourishing hydration.',
    'trat.c3.name':'Scalp Aromatherapy','trat.c3.desc':'Exclusive essential oil blends applied to the scalp.',
    'trat.c4.name':'Intensive Hydration','trat.c4.desc':'Plant keratin, cuticle sealing and mirror shine.',
    'trat.c5.name':'Duo Ritual','trat.c5.desc':'Two simultaneous Head Spas with a welcome tea.',
    'trat.c6.name':'Serenity','trat.c6.desc':'Classic Head Spa + Aromatherapy + Hydration.',
    'quote':'"At Uaná we seek to <em>slow down the pace of life</em>,<br>dedicating every session to self-care, stillness,<br>and the quiet art of feeling well."',
    'espaco.label':'Our space','espaco.m1':'Ritual Room','espaco.m2':'Reception',
    'espaco.title':'A sanctuary<br><em>for the senses</em>',
    'espaco.p1t':'Natural ingredients','espaco.p1d':'Every product is selected for its purity.',
    'espaco.p2t':'Japanese technique','espaco.p2d':'Ancestral rituals with a Brazilian touch.',
    'espaco.p3t':'Personalised','espaco.p3d':'Every session is built for you.',
    'espaco.p4t':'Private space','espaco.p4d':'From the music to the water temperature.',
    'dep.label':'Love notes',
    'dep.title':'What they<br><em>say about us</em>',
    'dep.d1':'"The most comforting experience I have ever had. The Premium Ritual seems to reset the mind. I left completely renewed."',
    'dep.d2':'"I went with my sister for the Duo Ritual and it was incredible. We have been going back every month since."',
    'dep.d3':'"I had been experiencing heavy hair loss for months. Three sessions of Scalp Aromatherapy and the difference is visible."',
    'dep.d4':'"I had never experienced anything like this. I arrived anxious, I left at peace."',
    'loja.label':'The boutique',
    'loja.title':'Bring the ritual<br><em>home</em>',
    'loja.sub':'Carefully selected products to extend the benefits of your sessions.',
    'res.label':'Book your visit',
    'res.title':'Reserve<br>your<br><em>moment</em>',
    'res.desc':'Each session starts with a personalised diagnosis. Fill in and we will confirm everything for you.',
        'form.nome':'Name','form.nome.ph':'Your full name',
    'form.tel':'Phone',
    'form.email':'E-mail','form.email.ph':'your@email.com',
    'form.ritual':'Desired ritual','form.ritual.ph':'Choose a ritual',
    'form.group.headspa':'Head Spa','form.group.terapias':'Therapies','form.group.pacotes':'Packages',
    'form.opt.classico':'Classic Ritual — R$ 180','form.opt.premium':'Premium Ritual — R$ 280',
    'form.opt.detox':'Scalp Detox — R$ 220','form.opt.massagem':'Cranial Massage — R$ 130',
    'form.opt.aroma':'Scalp Aromatherapy — R$ 150','form.opt.serenidade':'Serenity Package — R$ 390',
    'form.opt.duo':'Duo Ritual — R$ 320/pair',
    'form.datahora':'Date & Time',
    'form.obs':'Notes','form.obs.ph':'Tell us about your needs...',
    'form.submit':'Send booking request',
    'cal.pick':'Choose a date',
    'cal.free':'Available','cal.busy':'Busy','cal.sel':'Selected',
    'slot.none':'No slots available on this day.',
    'footer.made':'Made with care',
  },
  es: {
    'nav.sobre':'Sobre','nav.tratamentos':'Tratamientos','nav.espaco':'Espacio',
    'nav.dep':'Testimonios','nav.loja':'Tienda','nav.reservar':'Reservar',
    'hero.eyebrow':'Head Spa & Terapias — Belleza',
    'hero.l1':'where','hero.l2':'serenity','hero.l3':'awaits you',
    'hero.body':'Un ritual de cuidado profundo para el cuero cabelludo, el cabello y la mente.',
    'hero.cta':'Reservar sesión',
    'sobre.label':'Nuestra esencia','sobre.tag':'años de ritual',
    'sobre.p1':'Uaná nació de una creencia simple: el verdadero cuidado no ocurre con prisa. Aquí, cada detalle — el agua a la temperatura correcta, los aromas, el tacto — existe para que te entregues por completo.',
    'sobre.p2':'Inspiradas en las técnicas japonesas de Head Spa, combinamos rituales ancestrales con ingredientes naturales para tratar el cuero cabelludo, el cabello y la mente.',
    'sobre.pill1':'Ingredientes naturales','sobre.pill2':'Técnica japonesa','sobre.pill3':'Diagnóstico capilar',
    'sobre.cta':'Ver tratamientos',
    'sobre.title':'Una pausa<br><em>que mereces</em>',
    'trat.label':'Lo que ofrecemos',
    'trat.title':'Rituales<br><em>con dedicación</em>',
    'trat.feat.label':'Head Spa — Destacado',
    'trat.feat.desc':'Vapor de ozono, exfoliación enzimática, ampolla personalizada, masaje craneal profundo y acabado sedoso.',
    'trat.feat.cta':'Reservar este ritual',
    'tag.headspa':'Head Spa','tag.terapia':'Terapia','tag.beleza':'Belleza','tag.pacote':'Paquete',
    'trat.c1.name':'Ritual Clásico','trat.c1.desc':'Limpieza profunda, exfoliación y masaje con aceites esenciales.',
    'trat.c2.name':'Detox Capilar','trat.c2.desc':'Arcilla mineral, cromoterapia e hidratación nutritiva.',
    'trat.c3.name':'Aromaterapia Capilar','trat.c3.desc':'Blends exclusivos de aceites esenciales.',
    'trat.c4.name':'Hidratación Intensiva','trat.c4.desc':'Queratina vegetal, sellado de cutículas y brillo espejado.',
    'trat.c5.name':'Ritual Dúo','trat.c5.desc':'Dos Head Spas simultáneos con té de bienvenida.',
    'trat.c6.name':'Serenidad','trat.c6.desc':'Head Spa Clásico + Aromaterapia + Hidratación.',
    'quote':'"En Uaná buscamos <em>desacelerar el ritmo de vida</em>,<br>dedicando cada sesión al autocuidado, la quietud<br>y el arte silencioso de sentirse bien."',
    'espaco.label':'Nuestro espacio','espaco.m1':'Sala de Rituales','espaco.m2':'Recepción',
    'espaco.title':'Un santuario<br><em>para los sentidos</em>',
    'espaco.p1t':'Ingredientes naturales','espaco.p1d':'Cada producto es seleccionado por su pureza.',
    'espaco.p2t':'Técnica japonesa','espaco.p2d':'Rituales ancestrales con toque brasileño.',
    'espaco.p3t':'Personalizado','espaco.p3d':'Cada sesión está construida para ti.',
    'espaco.p4t':'Espacio privado','espaco.p4d':'Desde la música hasta la temperatura del agua.',
    'dep.label':'Love notes',
    'dep.title':'Lo que dicen<br><em>de nosotros</em>',
    'dep.d1':'"La experiencia más reconfortante que he tenido. El Ritual Premium parece que reinicia la mente."',
    'dep.d2':'"Fui con mi hermana al Ritual Dúo y fue increíble. Volvemos cada mes desde entonces."',
    'dep.d3':'"Tenía caída intensa hace meses. Tres sesiones y la diferencia es visible."',
    'dep.d4':'"Nunca había vivido nada así. Entré ansiosa, salí en paz."',
    'loja.label':'La boutique',
    'loja.title':'Lleva el ritual<br><em>a casa</em>',
    'loja.sub':'Productos seleccionados para prolongar los beneficios de tus sesiones.',
    'res.label':'Agenda tu visita',
    'res.title':'Reserva<br><em>tu momento</em>',
    'res.desc':'Cada sesión comienza con un diagnóstico personalizado.',
        'form.nome':'Nombre','form.nome.ph':'Tu nombre completo',
    'form.tel':'Teléfono',
    'form.email':'E-mail','form.email.ph':'tu@email.com',
    'form.ritual':'Ritual deseado','form.ritual.ph':'Elige un ritual',
    'form.group.headspa':'Head Spa','form.group.terapias':'Terapias','form.group.pacotes':'Paquetes',
    'form.opt.classico':'Ritual Clásico — R$ 180','form.opt.premium':'Ritual Premium — R$ 280',
    'form.opt.detox':'Detox Capilar — R$ 220','form.opt.massagem':'Masaje Craneal — R$ 130',
    'form.opt.aroma':'Aromaterapia Capilar — R$ 150','form.opt.serenidade':'Serenidad — R$ 390',
    'form.opt.duo':'Ritual Dúo — R$ 320/pareja',
    'form.datahora':'Fecha & Hora',
    'form.obs':'Notas','form.obs.ph':'Cuéntanos sobre tus necesidades...',
    'form.submit':'Enviar solicitud de reserva',
    'cal.pick':'Elige una fecha',
    'cal.free':'Disponible','cal.busy':'Ocupado','cal.sel':'Seleccionado',
    'slot.none':'No hay horarios disponibles este día.',
    'footer.made':'Hecho con cuidado',
  }
};

/* helper */
function t(key) {
  var code = document.documentElement.getAttribute('data-lang') || 'pt';
  var dict = LANG[code] || LANG.pt;
  return dict[key] !== undefined ? dict[key] : (LANG.pt[key] || key);
}

function applyLang(code) {
  var dict = LANG[code] || LANG.pt;
  document.documentElement.setAttribute('data-lang', code);
  document.documentElement.lang = code === 'pt' ? 'pt-BR' : code;

  /* innerHTML translations */
  document.querySelectorAll('[data-i18n]').forEach(function(el) {
    var key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  /* placeholder translations */
  document.querySelectorAll('[data-i18n-ph]').forEach(function(el) {
    var key = el.getAttribute('data-i18n-ph');
    if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
  });

  /* optgroup label translations */
  document.querySelectorAll('[data-i18n-label]').forEach(function(el) {
    var key = el.getAttribute('data-i18n-label');
    if (dict[key] !== undefined) el.setAttribute('label', dict[key]);
  });

  /* option text translations (use textContent to avoid HTML injection) */
  document.querySelectorAll('option[data-i18n]').forEach(function(el) {
    var key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll('.lang-btn').forEach(function(btn) {
    btn.classList.toggle('active', btn.dataset.lang === code);
  });

  /* re-render calendar labels if open */
  if (calState.builtFor) renderSlots(calState.builtFor);
  try { localStorage.setItem('uana_lang', code); } catch(e) {}
}

/* ─────────────────────────────────────────────────────
   CALENDÁRIO — estado global
─────────────────────────────────────────────────────*/
var calState = {
  selectedDate: null,
  selectedSlot: null,
  builtFor: null,
  currentMonth: null,
};

var ALL_SLOTS = ['09:00','10:00','11:00','13:00','14:00','15:00','16:00','17:00','18:00'];

function isOccupied(dateStr, slot) {
  return CFG.ocupados.indexOf(dateStr + '|' + slot) !== -1;
}

function pad(n) { return n < 10 ? '0' + n : '' + n; }
function toDateStr(y, m, d) { return y + '-' + pad(m+1) + '-' + pad(d); }

function buildCalendar(container) {
  var today = new Date();
  today.setHours(0,0,0,0);

  if (!calState.currentMonth) {
    calState.currentMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  }

  var cm = calState.currentMonth;
  var year  = cm.getFullYear();
  var month = cm.getMonth();

  var months_pt = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
  var months_en = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  var months_es = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
  var monthNames = { pt: months_pt, en: months_en, es: months_es };
  var lang = document.documentElement.getAttribute('data-lang') || 'pt';
  var mName = (monthNames[lang] || monthNames.pt)[month];

  var firstDay = new Date(year, month, 1).getDay(); /* 0=Dom */
  var daysInMonth = new Date(year, month+1, 0).getDate();
  /* week starts Monday: shift Sunday(0)→6 */
  var startOffset = (firstDay + 6) % 7;

  var days_pt = ['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
  var days_en = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  var days_es = ['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'];
  var dayLabels = { pt: days_pt, en: days_en, es: days_es };
  var dl = (dayLabels[lang] || dayLabels.pt);

  var html = '<div class="cal-header">';
  html += '<button class="cal-nav" id="cal-prev">&#8592;</button>';
  html += '<span class="cal-month-label">' + mName + ' ' + year + '</span>';
  html += '<button class="cal-nav" id="cal-next">&#8594;</button>';
  html += '</div>';
  html += '<div class="cal-grid">';

  /* day-of-week headers */
  dl.forEach(function(d) { html += '<div class="cal-dow">' + d + '</div>'; });

  /* empty cells before start */
  for (var e = 0; e < startOffset; e++) html += '<div class="cal-cell cal-empty"></div>';

  /* day cells */
  for (var day = 1; day <= daysInMonth; day++) {
    var dateStr = toDateStr(year, month, day);
    var cellDate = new Date(year, month, day);
    var isPast   = cellDate < today;
    var isSun    = cellDate.getDay() === 0;
    var isSel    = calState.selectedDate === dateStr;
    var cls      = 'cal-cell';
    if (isPast || isSun) cls += ' cal-disabled';
    else if (isSel)      cls += ' cal-selected';
    html += '<div class="' + cls + '" data-date="' + dateStr + '">' + day + '</div>';
  }

  html += '</div>';
  /* slot area */
  html += '<div class="cal-slots" id="cal-slots"></div>';

  container.innerHTML = html;

  /* nav buttons */
  var prevBtn = container.querySelector('#cal-prev');
  var nextBtn = container.querySelector('#cal-next');
  if (prevBtn) prevBtn.addEventListener('click', function() {
    calState.currentMonth = new Date(year, month - 1, 1);
    buildCalendar(container);
  });
  if (nextBtn) nextBtn.addEventListener('click', function() {
    calState.currentMonth = new Date(year, month + 1, 1);
    buildCalendar(container);
  });

  /* day click */
  container.querySelectorAll('.cal-cell:not(.cal-empty):not(.cal-disabled)').forEach(function(cell) {
    cell.addEventListener('click', function() {
      calState.selectedDate = cell.dataset.date;
      calState.selectedSlot = null;
      calState.builtFor = container;
      container.querySelectorAll('.cal-cell').forEach(function(c) { c.classList.remove('cal-selected'); });
      cell.classList.add('cal-selected');
      renderSlots(container);
      /* update hidden field */
      var hDate = document.getElementById('f-data-hidden');
      if (hDate) hDate.value = calState.selectedDate;
      var hSlot = document.getElementById('f-slot-hidden');
      if (hSlot) hSlot.value = '';
    });
  });

  /* restore selection */
  if (calState.selectedDate) renderSlots(container);
  calState.builtFor = container;
}

function renderSlots(container) {
  var slotsEl = container.querySelector('#cal-slots');
  if (!slotsEl || !calState.selectedDate) return;

  var lang = document.documentElement.getAttribute('data-lang') || 'pt';
  var freeLabel = t('cal.free');
  var busyLabel = t('cal.busy');
  var selLabel  = t('cal.sel');

  var anyFree = false;
  var html = '<div class="slots-grid">';
  ALL_SLOTS.forEach(function(slot) {
    var occupied = isOccupied(calState.selectedDate, slot);
    var selected = calState.selectedSlot === slot;
    if (!occupied) anyFree = true;
    var cls = 'slot-btn' + (occupied ? ' slot-busy' : '') + (selected ? ' slot-sel' : '');
    var label = occupied ? busyLabel : (selected ? selLabel : freeLabel);
    html += '<button class="' + cls + '" data-slot="' + slot + '"' + (occupied ? ' disabled' : '') + '>';
    html += '<span class="slot-time">' + slot + '</span>';
    html += '<span class="slot-label">' + label + '</span>';
    html += '</button>';
  });
  html += '</div>';
  if (!anyFree) html = '<p class="slot-none">' + t('slot.none') + '</p>';
  slotsEl.innerHTML = html;

  slotsEl.querySelectorAll('.slot-btn:not(.slot-busy)').forEach(function(btn) {
    btn.addEventListener('click', function() {
      calState.selectedSlot = btn.dataset.slot;
      slotsEl.querySelectorAll('.slot-btn').forEach(function(b) {
        b.classList.remove('slot-sel');
        if (!b.classList.contains('slot-busy'))
          b.querySelector('.slot-label').textContent = freeLabel;
      });
      btn.classList.add('slot-sel');
      btn.querySelector('.slot-label').textContent = selLabel;
      var hSlot = document.getElementById('f-slot-hidden');
      if (hSlot) hSlot.value = calState.selectedSlot;
    });
  });
}

/* ─────────────────────────────────────────────────────
   TUDO NO DOMContentLoaded
─────────────────────────────────────────────────────*/
document.addEventListener('DOMContentLoaded', function() {

  /* ── i18n ── */
  document.querySelectorAll('.lang-btn').forEach(function(btn) {
    btn.addEventListener('click', function() { applyLang(btn.dataset.lang); });
  });
  var savedLang = 'pt';
  try { savedLang = localStorage.getItem('uana_lang') || 'pt'; } catch(e) {}
  applyLang(savedLang);

  /* ── CURSOR ── */
  var cur  = document.getElementById('cur');
  var ring = document.getElementById('cur-ring');
  var mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', function(e) {
    mx = e.clientX; my = e.clientY;
    if (cur) { cur.style.left = mx + 'px'; cur.style.top = my + 'px'; }
  });
  if (ring) {
    (function loop() {
      rx += (mx - rx) * 0.1; ry += (my - ry) * 0.1;
      ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
      requestAnimationFrame(loop);
    })();
  }

  /* ── PROGRESS ── */
  var bar = document.getElementById('progress-line');
  if (bar) window.addEventListener('scroll', function() {
    bar.style.width = Math.min(window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100, 100) + '%';
  }, { passive: true });

  /* ── NAV ── */
  var nav = document.getElementById('nav');
  if (nav) window.addEventListener('scroll', function() {
    nav.classList.toggle('solid', window.scrollY > 70);
  }, { passive: true });

  /* ── HERO PARALLAX ── */
  var heroImg = document.getElementById('hero-img');
  if (heroImg) {
    var onLoad = function() { heroImg.classList.add('loaded'); };
    if (heroImg.complete) onLoad(); else heroImg.addEventListener('load', onLoad);
    window.addEventListener('scroll', function() {
      if (window.scrollY < window.innerHeight)
        heroImg.style.transform = 'scale(1) translateY(' + (window.scrollY * 0.28) + 'px)';
    }, { passive: true });
  }

  /* ── MOBILE MENU ── */
  var burger  = document.getElementById('burger');
  var overlay = document.getElementById('mobile-overlay');
  var mClose  = document.getElementById('mobile-close');
  var menuOpen = false;
  function toggleMenu(s) {
    menuOpen = typeof s === 'boolean' ? s : !menuOpen;
    if (burger)  burger.classList.toggle('open', menuOpen);
    if (overlay) overlay.classList.toggle('open', menuOpen);
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  }
  if (burger)  burger.addEventListener('click', function() { toggleMenu(); });
  if (mClose)  mClose.addEventListener('click', function() { toggleMenu(false); });
  if (overlay) overlay.querySelectorAll('a').forEach(function(a) {
    a.addEventListener('click', function() { toggleMenu(false); });
  });

  /* ── FADE-UP REVEAL ── */
  var fadeEls = document.querySelectorAll('.fade-up');
  if (fadeEls.length && window.IntersectionObserver) {
    var io = new IntersectionObserver(function(entries) {
      entries.forEach(function(e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    fadeEls.forEach(function(el) { io.observe(el); });
  } else {
    fadeEls.forEach(function(el) { el.classList.add('in'); });
  }

  /* ── TRATAMENTOS CAROUSEL ── */
  var tCar  = document.getElementById('trat-carousel');
  var tPrev = document.getElementById('trat-prev');
  var tNext = document.getElementById('trat-next');
  if (tCar && tPrev && tNext) {
    var tCards = Array.from(tCar.querySelectorAll('.trat-card'));
    var tIdx = 0;
    function tVis() { return window.innerWidth <= 640 ? 1 : window.innerWidth <= 1100 ? 2 : 3; }
    function tUpdate() {
      var v = tVis(), max = Math.max(0, tCards.length - v);
      tIdx = Math.min(tIdx, max);
      tCar.style.transform = 'translateX(-' + ((100/v)*tIdx) + '%)';
      tCards.forEach(function(c) { c.style.flex = '0 0 calc(100% / ' + v + ')'; });
    }
    tPrev.addEventListener('click', function() { tIdx = Math.max(0,tIdx-1); tUpdate(); });
    tNext.addEventListener('click', function() { tIdx = Math.min(Math.max(0,tCards.length-tVis()),tIdx+1); tUpdate(); });
    window.addEventListener('resize', tUpdate, { passive:true });
    tUpdate();
  }

  /* ═══════════════════════════════════════════════════
     DEPOIMENTOS — INFINITE AUTO-CAROUSEL
     Usa requestAnimationFrame para garantir que o
     layout está pintado antes de calcular dimensões.
  ═══════════════════════════════════════════════════*/
  var depStage  = document.querySelector('.dep-stage');
  var depTrack  = document.getElementById('dep-track');
  var depDotRow = document.getElementById('dep-dots-row');

  if (depStage && depTrack) {

    /* Recolhe os cartões originais do HTML */
    var origCards = Array.from(depTrack.querySelectorAll('.dep-card'));
    var N    = origCards.length;  /* 6 */
    var SHOW = 3;
    var GAP  = 16;   /* px */
    var MS   = 3800; /* intervalo auto */
    var cur2 = 0;    /* posição lógica actual (0 … N-1) */
    var animating = false;

    /* largura de cada cartão em px */
    function cardW() {
      return (depStage.offsetWidth - GAP * (SHOW - 1)) / SHOW;
    }

    /* offset em px para uma posição lógica
       (os primeiros SHOW slots são clones do fim) */
    function offset(logPos) {
      return (SHOW + logPos) * (cardW() + GAP);
    }

    /* constrói a faixa com clones nos extremos */
    function buildDep() {
      depTrack.innerHTML = '';
      /* clones do fim antes */
      for (var i = N - SHOW; i < N; i++) {
        var c = origCards[i].cloneNode(true);
        c.setAttribute('aria-hidden','true');
        depTrack.appendChild(c);
      }
      /* originais */
      origCards.forEach(function(c) { depTrack.appendChild(c.cloneNode(true)); });
      /* clones do início depois */
      for (var j = 0; j < SHOW; j++) {
        var c2 = origCards[j].cloneNode(true);
        c2.setAttribute('aria-hidden','true');
        depTrack.appendChild(c2);
      }
    }

    /* aplica larguras e margens em px a todos os filhos */
    function sizeAll() {
      var w = cardW();
      var kids = Array.from(depTrack.children);
      kids.forEach(function(k, i) {
        k.style.width       = w + 'px';
        k.style.flexShrink  = '0';
        k.style.marginRight = i < kids.length - 1 ? GAP + 'px' : '0';
      });
    }

    /* move SEM animação */
    function jumpDep(logPos) {
      depTrack.style.transition = 'none';
      depTrack.style.transform  = 'translateX(-' + offset(logPos) + 'px)';
    }

    /* move COM animação */
    function slideDep(logPos) {
      if (animating) return;
      animating = true;
      depTrack.style.transition = 'transform 0.7s cubic-bezier(0.4,0,0.2,1)';
      depTrack.style.transform  = 'translateX(-' + offset(logPos) + 'px)';
    }

    /* após transição: faz loop silencioso */
    depTrack.addEventListener('transitionend', function() {
      if (cur2 >= N)  { cur2 = 0;   jumpDep(cur2); }
      if (cur2 < 0)   { cur2 = N-1; jumpDep(cur2); }
      animating = false;
      updateDepDots();
    });

    function advance() { cur2++; slideDep(cur2); }

    /* dots */
    function buildDepDots() {
      if (!depDotRow) return;
      depDotRow.innerHTML = '';
      for (var k = 0; k < N; k++) {
        var btn = document.createElement('button');
        btn.className = 'dep-dot' + (k === 0 ? ' active' : '');
        (function(idx) {
          btn.addEventListener('click', function() {
            cur2 = idx; animating = false; slideDep(cur2); updateDepDots();
          });
        })(k);
        depDotRow.appendChild(btn);
      }
    }
    function updateDepDots() {
      if (!depDotRow) return;
      var lp = ((cur2 % N) + N) % N;
      depDotRow.querySelectorAll('.dep-dot').forEach(function(d, i) {
        d.classList.toggle('active', i === lp);
      });
    }

    /* ── INICIALIZA depois do layout estar pronto ── */
    buildDep();
    buildDepDots();

    /* requestAnimationFrame garante que o browser já calculou offsetWidth */
    requestAnimationFrame(function() {
      requestAnimationFrame(function() {
        sizeAll();
        jumpDep(0);
        updateDepDots();

        /* auto-play só arranca depois do layout */
        var timer = setInterval(advance, MS);
        depStage.addEventListener('mouseenter', function() { clearInterval(timer); });
        depStage.addEventListener('mouseleave', function() { timer = setInterval(advance, MS); });

        /* resize */
        window.addEventListener('resize', function() {
          sizeAll(); jumpDep(cur2);
        }, { passive: true });

        /* swipe */
        var tx0 = 0;
        depTrack.addEventListener('touchstart', function(e) {
          tx0 = e.touches[0].clientX;
        }, { passive: true });
        depTrack.addEventListener('touchend', function(e) {
          var d = tx0 - e.changedTouches[0].clientX;
          if (Math.abs(d) > 40) { d > 0 ? (cur2++, slideDep(cur2)) : (cur2--, slideDep(cur2)); }
        }, { passive: true });
      });
    });
  }

  /* ── CALENDÁRIO ── */
  var calContainer = document.getElementById('calendar-container');
  if (calContainer) buildCalendar(calContainer);

  /* ── FORM — email via FormSubmit + WhatsApp ── */
  var form      = document.getElementById('reservar-form');
  var btnSubmit = document.getElementById('btn-submit');
  if (form && btnSubmit) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();

      /* valida data e slot */
      if (!calState.selectedDate) {
        alert('Por favor, escolha uma data no calendário.');
        return;
      }
      if (!calState.selectedSlot) {
        alert('Por favor, selecione um horário disponível.');
        return;
      }

      var nome    = form.querySelector('[name="nome"]').value.trim();
      var tel     = form.querySelector('[name="tel"]').value.trim();
      var email   = form.querySelector('[name="email"]').value.trim();
      var ritual  = form.querySelector('[name="ritual"]').value;
      var obs     = form.querySelector('[name="obs"]').value.trim();
      var data    = calState.selectedDate;
      var horario = calState.selectedSlot;

      /* ① Email via FormSubmit (substitui o action do form) */
      var emailAction = 'https://formsubmit.co/' + CFG.email;
      var tempForm = document.createElement('form');
      tempForm.method = 'POST';
      tempForm.action = emailAction;
      tempForm.style.display = 'none';
      var fields = {
        _subject: 'Nova reserva Uaná — ' + nome,
        _captcha: 'false',
        _template: 'table',
        nome: nome, telefone: tel, email: email,
        ritual: ritual, data: data, horario: horario, notas: obs
      };
      Object.keys(fields).forEach(function(k) {
        var inp = document.createElement('input');
        inp.type = 'hidden'; inp.name = k; inp.value = fields[k];
        tempForm.appendChild(inp);
      });
      document.body.appendChild(tempForm);
      tempForm.submit();
      document.body.removeChild(tempForm);

      /* ② WhatsApp */
      var msg = '🌿 *Nova reserva — Uaná Head Spa*\n\n'
        + '*Nome:* ' + nome + '\n'
        + '*Telefone:* ' + tel + '\n'
        + '*E-mail:* ' + email + '\n'
        + '*Ritual:* ' + ritual + '\n'
        + '*Data:* ' + data + '\n'
        + '*Horário:* ' + horario + '\n'
        + (obs ? '*Notas:* ' + obs : '');
      var waUrl = 'https://wa.me/' + CFG.whatsapp + '?text=' + encodeURIComponent(msg);
      window.open(waUrl, '_blank');

      /* feedback visual */
      var orig = btnSubmit.textContent;
      btnSubmit.disabled = true;
      btnSubmit.style.background = 'var(--sage)';
      btnSubmit.textContent = '✓ Enviado!';
      setTimeout(function() {
        btnSubmit.textContent = orig;
        btnSubmit.style.background = '';
        btnSubmit.disabled = false;
        form.reset();
        calState.selectedDate = null;
        calState.selectedSlot = null;
        if (calContainer) buildCalendar(calContainer);
      }, 3500);
    });
  }

  /* ── SMOOTH ANCHOR ── */
  document.querySelectorAll('a[href^="#"]').forEach(function(a) {
    a.addEventListener('click', function(e) {
      var tgt = document.querySelector(a.getAttribute('href'));
      if (tgt) { e.preventDefault(); tgt.scrollIntoView({ behavior:'smooth', block:'start' }); }
    });
  });

}); /* fim DOMContentLoaded */