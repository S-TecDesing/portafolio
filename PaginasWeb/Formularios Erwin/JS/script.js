(function () {
  "use strict";

  /* ---------------- THEME ---------------- */
  var body = document.body;
  var themeToggle = document.getElementById('themeToggle');
  var themeIcon = document.getElementById('themeIcon');
  var themeLabel = document.getElementById('themeLabel');

  function setTheme(mode) {
    body.setAttribute('data-theme', mode);
    if (mode === 'light') {
      themeIcon.textContent = '☀';
      themeLabel.textContent = 'Modo claro';
    } else {
      themeIcon.textContent = '☾';
      themeLabel.textContent = 'Modo neón';
    }
  }
  themeToggle.addEventListener('click', function () {
    var current = body.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
  });
  setTheme('dark');

  /* ---------------- ACCORDION ---------------- */
  var cards = { 1: document.getElementById('card1'), 2: document.getElementById('card2'), 3: document.getElementById('card3') };
  var navs = { 1: document.getElementById('nav1'), 2: document.getElementById('nav2'), 3: document.getElementById('nav3') };
  var unlocked = { 1: true, 2: false, 3: false };

  function openCard(n) {
    if (!unlocked[n]) return;
    Object.keys(cards).forEach(function (k) {
      cards[k].classList.toggle('open', Number(k) === n);
      navs[k].classList.toggle('active', Number(k) === n);
    });
  }

  document.querySelectorAll('[data-toggle]').forEach(function (head) {
    head.addEventListener('click', function () {
      var n = Number(head.getAttribute('data-toggle'));
      if (cards[n].classList.contains('open')) {
        cards[n].classList.remove('open');
        navs[n].classList.remove('active');
      } else {
        openCard(n);
      }
    });
  });

  function markDone(n) {
    navs[n].classList.add('done');
  }

  /* ---------------- VALIDATION HELPERS ---------------- */
  var PROFANITY = ["mierda","puta","pendejo","idiota","estupido","estúpido","imbecil","imbécil","cabron","cabrón","huevon","huevón","gilipollas","joder","carajo","verga","culero","pinche","malparido"];

  function containsProfanity(text) {
    var t = text.toLowerCase();
    return PROFANITY.some(function (w) { return t.indexOf(w) !== -1; });
  }
  function isEmailValid(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  }
  function isRutValid(v) {
    // Accepts formats like 77.123.456-K or 77123456-K, digits + optional K checksum
    return /^\d{1,3}(\.?\d{3}){1,2}-[0-9kK]$/.test(v.trim());
  }
  function onlyLettersSpaces(v) {
    return /^[a-zA-ZÀ-ÿ0-9\s.,&'-]{2,}$/.test(v.trim());
  }

  function setFieldError(id, msg) {
    var wrap = document.getElementById(id);
    wrap.classList.add('error');
    wrap.querySelector('.field-msg').textContent = msg;
  }
  function clearFieldError(id) {
    var wrap = document.getElementById(id);
    wrap.classList.remove('error');
    wrap.querySelector('.field-msg').textContent = '';
  }

  /* ---------------- STEP 1: FORM ---------------- */
  var companyForm = document.getElementById('companyForm');
  var submitStep1 = document.getElementById('submitStep1');
  var companyData = {};

  // live feedback as the user types, plus auto-formatting for the RUT field
  var nombreInput = document.getElementById('nombreEmpresa');
  var rutInput = document.getElementById('rut');
  var rubroInput = document.getElementById('rubro');
  var emailInput = document.getElementById('email');

  nombreInput.addEventListener('input', function () { clearFieldError('f-nombre'); });
  rubroInput.addEventListener('input', function () { clearFieldError('f-rubro'); });
  emailInput.addEventListener('input', function () { clearFieldError('f-email'); });

  rutInput.addEventListener('input', function (e) {
    var raw = e.target.value.replace(/[^0-9kK]/g, '').toUpperCase();
    if (raw.length > 9) raw = raw.slice(0, 9);
    var dv = raw.slice(-1);
    var body = raw.slice(0, -1);
    var formattedBody = body.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    e.target.value = raw.length > 1 ? (formattedBody + '-' + dv) : raw;
    clearFieldError('f-rut');
  });

  companyForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var valid = true;

    var nombre = document.getElementById('nombreEmpresa').value.trim();
    var rut = document.getElementById('rut').value.trim();
    var rubro = document.getElementById('rubro').value.trim();
    var tamano = document.getElementById('tamano').value;
    var email = document.getElementById('email').value.trim();

    if (nombre.length < 2) { setFieldError('f-nombre', 'Ingresa el nombre de tu empresa.'); valid = false; }
    else if (containsProfanity(nombre) || !onlyLettersSpaces(nombre)) { setFieldError('f-nombre', 'Usa solo un nombre válido, sin símbolos ni palabras inapropiadas.'); valid = false; }
    else clearFieldError('f-nombre');

    if (!isRutValid(rut)) { setFieldError('f-rut', 'Formato inválido. Ej: 77.123.456-K'); valid = false; }
    else clearFieldError('f-rut');

    if (rubro.length < 2) { setFieldError('f-rubro', 'Ingresa el rubro o sector.'); valid = false; }
    else if (containsProfanity(rubro) || !onlyLettersSpaces(rubro)) { setFieldError('f-rubro', 'Usa solo texto válido, sin palabras inapropiadas.'); valid = false; }
    else clearFieldError('f-rubro');

    if (!isEmailValid(email)) { setFieldError('f-email', 'Ingresa un correo corporativo válido.'); valid = false; }
    else clearFieldError('f-email');

    if (!valid) {
      submitStep1.classList.remove('shake');
      void submitStep1.offsetWidth;
      submitStep1.classList.add('shake');
      return;
    }

    companyData = { nombre: nombre, rut: rut, rubro: rubro, tamano: tamano, email: email };
    unlocked[2] = true;
    markDone(1);
    openCard(2);
    runGeneration();
  });

  /* ---------------- STEP 2: GENERATION (simulated) ---------------- */
  var genIdle = document.getElementById('genIdle');
  var genLoading = document.getElementById('genLoading');
  var genActions = document.getElementById('genActions');
  var goStep3 = document.getElementById('goStep3');
  var generatedQuestions = [];

  var TEMPLATE_BANK = [
    function (r) { return { q: "¿Qué tan satisfecho estás con los servicios de " + r + " que ofrece nuestra empresa?", o: ["Muy satisfecho", "Satisfecho", "Neutral", "Insatisfecho"] }; },
    function (r) { return { q: "¿Con qué frecuencia utilizas productos relacionados con " + r + "?", o: ["A diario", "Semanalmente", "Ocasionalmente", "Casi nunca"] }; },
    function (r) { return { q: "¿Qué aspecto de nuestro sector (" + r + ") valoras más?", o: ["Calidad", "Precio", "Atención al cliente", "Rapidez"] }; },
    function (r) { return { q: "¿Recomendarías nuestra empresa a otras personas del rubro " + r + "?", o: ["Definitivamente sí", "Probablemente sí", "No estoy seguro", "No"] }; }
  ];

  function buildQuestions(rubro) {
    var base = rubro || "nuestro sector";
    return TEMPLATE_BANK.map(function (fn) { return fn(base); });
  }

  function runGeneration() {
    genIdle.style.display = 'none';
    genActions.style.display = 'none';
    genLoading.classList.add('active');

    var checklist = document.getElementById('genChecklist');
    var steps = [
      'Leyendo los datos de <strong>' + escapeHtml(companyData.nombre) + '</strong>',
      'Analizando el rubro: <strong>' + escapeHtml(companyData.rubro) + '</strong>',
      'Evaluando el tamaño de la empresa: <strong>' + escapeHtml(companyData.tamano) + '</strong>',
      'Cruzando el RUT y el correo de contacto',
      'Generando preguntas relevantes para tu sector'
    ];
    checklist.innerHTML = steps.map(function (label) {
      return '<li><span class="check-dot">✓</span><span>' + label + '</span></li>';
    }).join('');

    var items = checklist.querySelectorAll('li');
    items.forEach(function (li, i) {
      setTimeout(function () { li.classList.add('show'); }, i * 90);
      setTimeout(function () { li.classList.add('done'); }, 480 + i * 430);
    });

    var totalTime = 480 + items.length * 430 + 400;
    setTimeout(function () {
      generatedQuestions = buildQuestions(companyData.rubro);
      genLoading.classList.remove('active');
      genActions.style.display = 'flex';
      markDone(2);
    }, totalTime);
  }

  function escapeHtml(str) {
    var div = document.createElement('div');
    div.textContent = str || '';
    return div.innerHTML;
  }

  goStep3.addEventListener('click', function () {
    unlocked[3] = true;
    renderQuestions();
    openCard(3);
  });

  /* ---------------- STEP 3: RESULTS (interactive) ---------------- */
  var qList = document.getElementById('qList');

  var COUNTRY_CODES = [
    { code: '+56', label: '🇨🇱 +56', name: 'Chile' },
    { code: '+54', label: '🇦🇷 +54', name: 'Argentina' },
    { code: '+57', label: '🇨🇴 +57', name: 'Colombia' },
    { code: '+51', label: '🇵🇪 +51', name: 'Perú' },
    { code: '+52', label: '🇲🇽 +52', name: 'México' },
    { code: '+55', label: '🇧🇷 +55', name: 'Brasil' },
    { code: '+598', label: '🇺🇾 +598', name: 'Uruguay' },
    { code: '+593', label: '🇪🇨 +593', name: 'Ecuador' },
    { code: '+591', label: '🇧🇴 +591', name: 'Bolivia' },
    { code: '+595', label: '🇵🇾 +595', name: 'Paraguay' },
    { code: '+58', label: '🇻🇪 +58', name: 'Venezuela' },
    { code: '+507', label: '🇵🇦 +507', name: 'Panamá' },
    { code: '+506', label: '🇨🇷 +506', name: 'Costa Rica' },
    { code: '+34', label: '🇪🇸 +34', name: 'España' },
    { code: '+1', label: '🇺🇸 +1', name: 'EE. UU. / Canadá' }
  ];
  var DEFAULT_COUNTRY_CODE = '+56'; // prefijo que se preselecciona automáticamente (Chile)

  function renderQuestions() {
    qList.innerHTML = '';

    // item 1: base contact data — phone number with auto-filled country prefix
    var phoneItem = document.createElement('div');
    phoneItem.className = 'q-item';
    phoneItem.id = 'qPhoneItem';
    phoneItem.style.animationDelay = '0s';
    var codeOptions = COUNTRY_CODES.map(function (c) {
      return '<option value="' + c.code + '"' + (c.code === DEFAULT_COUNTRY_CODE ? ' selected' : '') + '>' + c.label + '</option>';
    }).join('');
    phoneItem.innerHTML =
      '<div class="q-head"><span class="q-num">1</span><span class="q-text">Déjanos tu número de celular de contacto</span></div>' +
      '<div class="q-phone-row">' +
        '<div class="q-phone-inputs">' +
          '<select id="surveyPhoneCode" aria-label="Prefijo de país">' + codeOptions + '</select>' +
          '<input type="tel" id="surveyPhone" placeholder="Ej: 912345678" inputmode="numeric" autocomplete="off">' +
        '</div>' +
        '<div class="q-item-msg"></div>' +
      '</div>';
    qList.appendChild(phoneItem);

    document.getElementById('surveyPhone').addEventListener('input', function (e) {
      e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 12);
      phoneItem.classList.remove('error');
      phoneItem.querySelector('.q-item-msg').textContent = '';
    });
    document.getElementById('surveyPhoneCode').addEventListener('change', function () {
      phoneItem.classList.remove('error');
      phoneItem.querySelector('.q-item-msg').textContent = '';
    });

    // items 2-5: generated multiple-choice questions
    generatedQuestions.forEach(function (item, idx) {
      var div = document.createElement('div');
      div.className = 'q-item';
      div.dataset.qIndex = idx;
      div.style.animationDelay = ((idx + 1) * 0.08) + 's';
      var optsHtml = item.o.map(function (opt, oi) {
        var inputId = 'q' + idx + '_o' + oi;
        return '<label for="' + inputId + '"><input type="radio" id="' + inputId + '" name="q' + idx + '" value="' + opt + '">' + opt + '</label>';
      }).join('');
      div.innerHTML =
        '<div class="q-head"><span class="q-num">' + (idx + 2) + '</span><span class="q-text">' + item.q + '</span></div>' +
        '<div class="q-opts">' + optsHtml + '</div>' +
        '<div class="q-item-msg"></div>';
      qList.appendChild(div);

      div.querySelectorAll('input[type="radio"]').forEach(function (radio) {
        radio.addEventListener('change', function () {
          div.classList.remove('error');
          div.querySelector('.q-item-msg').textContent = '';
        });
      });
    });

    markDone(3);
  }

  /* ---------------- STEP 3: SUBMIT ---------------- */
  document.getElementById('submitSurvey').addEventListener('click', function () {
    var valid = true;
    var firstErrorEl = null;

    var phoneEl = document.getElementById('surveyPhone');
    var phoneCodeEl = document.getElementById('surveyPhoneCode');
    var phoneItem = document.getElementById('qPhoneItem');
    var phoneVal = phoneEl.value.trim();
    var fullPhone = phoneCodeEl.value + ' ' + phoneVal;
    if (phoneVal.length < 8) {
      phoneItem.classList.add('error');
      phoneItem.querySelector('.q-item-msg').textContent = 'Ingresa un número de celular válido (solo números).';
      valid = false;
      firstErrorEl = firstErrorEl || phoneItem;
    }

    qList.querySelectorAll('.q-item[data-q-index]').forEach(function (item) {
      var idx = item.dataset.qIndex;
      var checked = item.querySelector('input[name="q' + idx + '"]:checked');
      if (!checked) {
        item.classList.add('error');
        item.querySelector('.q-item-msg').textContent = 'Selecciona una alternativa para continuar.';
        valid = false;
        firstErrorEl = firstErrorEl || item;
      }
    });

    if (!valid) {
      if (firstErrorEl) firstErrorEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    showThanks();
  });

  function showThanks() {
    var el = document.getElementById('thanksOverlay');
    el.classList.remove('closing');
    el.classList.add('show');
    setTimeout(function () {
      el.classList.add('closing');
      setTimeout(function () {
        el.classList.remove('show', 'closing');
        resetFlow();
      }, 320);
    }, 3400);
  }

  function resetFlow() {
    companyForm.reset();
    ['f-nombre', 'f-rut', 'f-rubro', 'f-email'].forEach(clearFieldError);
    companyData = {};
    generatedQuestions = [];
    unlocked = { 1: true, 2: false, 3: false };
    Object.keys(navs).forEach(function (k) { navs[k].classList.remove('done'); });
    genIdle.style.display = 'block';
    genActions.style.display = 'none';
    genLoading.classList.remove('active');
    document.getElementById('genChecklist').innerHTML = '';
    qList.innerHTML = '';
    openCard(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.getElementById('restartBtn').addEventListener('click', resetFlow);

  /* ---------------- MODAL: LOGIN / REGISTER ---------------- */
  var overlay = document.getElementById('modalOverlay');
  var modalClose = document.getElementById('modalClose');
  var tabLogin = document.getElementById('tabLogin');
  var tabRegister = document.getElementById('tabRegister');
  var tabHighlight = document.getElementById('tabHighlight');
  var loginPanel = document.getElementById('loginPanel');
  var registerPanel = document.getElementById('registerPanel');
  var modalTitle = document.getElementById('modalTitle');
  var modalSubtitle = document.getElementById('modalSubtitle');
  var skipAuth = document.getElementById('skipAuth');
  var authSuccess = document.getElementById('authSuccess');
  var authSuccessTitle = document.getElementById('authSuccessTitle');
  var authSuccessSub = document.getElementById('authSuccessSub');

  var modalCard = document.querySelector('.modal-card');
  var isClosing = false;

  function openModal() {
    overlay.classList.remove('closing');
    overlay.classList.add('show');
    tabLogin.classList.add('active');
    tabRegister.classList.remove('active');
    tabHighlight.classList.remove('to-register');
    modalTitle.textContent = 'Bienvenido de nuevo';
    modalSubtitle.textContent = 'Inicia sesión para guardar tus encuestas';
    // always resets to the login entrance when the modal opens
    registerPanel.classList.add('hidden-left');
    registerPanel.classList.remove('enter-left', 'enter-right');
    registerPanel.style.display = 'none';
    loginPanel.classList.remove('hidden-left');
    loginPanel.style.display = 'flex';
    loginPanel.classList.remove('enter-left', 'enter-right');
    void loginPanel.offsetWidth;
    loginPanel.classList.add('enter-left');
  }

  function closeModal() {
    if (isClosing || !overlay.classList.contains('show')) return;
    isClosing = true;
    overlay.classList.add('closing');
    setTimeout(function () {
      overlay.classList.remove('show', 'closing');
      isClosing = false;
    }, 320);
  }

  window.addEventListener('load', function () {
    setTimeout(openModal, 350);
  });

  modalClose.addEventListener('click', closeModal);
  skipAuth.addEventListener('click', closeModal);
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });

  function switchPanel(target) {
    var showPanel = target === 'login' ? loginPanel : registerPanel;
    var hidePanel = target === 'login' ? registerPanel : loginPanel;
    var enterClass = target === 'login' ? 'enter-left' : 'enter-right';

    hidePanel.classList.add('hidden-left');
    hidePanel.classList.remove('enter-left', 'enter-right');
    hidePanel.style.display = 'none';

    showPanel.classList.remove('hidden-left');
    showPanel.classList.remove('enter-left', 'enter-right');
    showPanel.style.display = 'flex';
    void showPanel.offsetWidth; // restart animation
    showPanel.classList.add(enterClass);

    authSuccess.classList.remove('show');
  }

  function showLogin() {
    tabLogin.classList.add('active');
    tabRegister.classList.remove('active');
    tabHighlight.classList.remove('to-register');
    switchPanel('login');
    modalTitle.textContent = 'Bienvenido de nuevo';
    modalSubtitle.textContent = 'Inicia sesión para guardar tus encuestas';
  }
  function showRegister() {
    tabRegister.classList.add('active');
    tabLogin.classList.remove('active');
    tabHighlight.classList.add('to-register');
    switchPanel('register');
    modalTitle.textContent = 'Crea tu cuenta';
    modalSubtitle.textContent = 'Regístrate para empezar a generar encuestas';
  }
  tabLogin.addEventListener('click', showLogin);
  tabRegister.addEventListener('click', showRegister);

  ['loginId', 'loginPass', 'regUser', 'regEmail', 'regPass'].forEach(function (id) {
    var input = document.getElementById(id);
    if (!input) return;
    input.addEventListener('input', function () { clearAuthError('af-' + id); });
  });

  function setAuthError(id, msg) {
    var wrap = document.getElementById(id);
    wrap.classList.add('error');
    wrap.querySelector('.auth-msg').textContent = msg;
  }
  function clearAuthError(id) {
    var wrap = document.getElementById(id);
    wrap.classList.remove('error');
    wrap.querySelector('.auth-msg').textContent = '';
  }

  loginPanel.addEventListener('submit', function (e) {
    e.preventDefault();
    var valid = true;
    var idVal = document.getElementById('loginId').value.trim();
    var passVal = document.getElementById('loginPass').value;

    if (idVal.length < 3) { setAuthError('af-loginId', 'Ingresa tu usuario o correo.'); valid = false; }
    else clearAuthError('af-loginId');

    if (passVal.length < 4) { setAuthError('af-loginPass', 'Contraseña demasiado corta.'); valid = false; }
    else clearAuthError('af-loginPass');

    if (!valid) return;

    loginPanel.style.display = 'none';
    authSuccessTitle.textContent = '¡Bienvenido de nuevo!';
    authSuccessSub.textContent = 'Sesión iniciada correctamente.';
    authSuccess.classList.add('show');
    setTimeout(closeModal, 1100);
  });

  registerPanel.addEventListener('submit', function (e) {
    e.preventDefault();
    var valid = true;
    var user = document.getElementById('regUser').value.trim();
    var email = document.getElementById('regEmail').value.trim();
    var pass = document.getElementById('regPass').value;

    if (user.length < 3 || containsProfanity(user)) { setAuthError('af-regUser', 'Elige un nombre de usuario válido.'); valid = false; }
    else clearAuthError('af-regUser');

    if (!isEmailValid(email)) { setAuthError('af-regEmail', 'Correo inválido.'); valid = false; }
    else clearAuthError('af-regEmail');

    if (pass.length < 8) { setAuthError('af-regPass', 'Usa al menos 8 caracteres.'); valid = false; }
    else clearAuthError('af-regPass');

    if (!valid) return;

    registerPanel.style.display = 'none';
    authSuccessTitle.textContent = '¡Cuenta creada!';
    authSuccessSub.textContent = 'Ya puedes iniciar sesión cuando quieras.';
    authSuccess.classList.add('show');
    setTimeout(closeModal, 1100);
  });

  /* ---------------- FLOATING WHATSAPP BUTTON ---------------- */
  // Reemplaza este número por el número real de contacto (formato: código país + número, sin +, sin espacios).
  var WHATSAPP_NUMBER = '56912345678';

  document.getElementById('waFloat').addEventListener('click', function () {
    var nombreEmp = (typeof companyData !== 'undefined' && companyData.nombre) ? companyData.nombre : '';
    var mensaje = nombreEmp
      ? 'Hola, vengo directamente del formulario de OpenCloud.cl. Mi empresa es "' + nombreEmp + '" y me gustaría más información.'
      : 'Hola, vengo directamente del formulario de OpenCloud.cl y me gustaría más información.';
    var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(mensaje);
    window.open(url, '_blank', 'noopener');
  });

  var waTooltip = document.getElementById('waTooltip');
  var waFloatBtn = document.getElementById('waFloat');
  waFloatBtn.addEventListener('mouseenter', function () { waTooltip.classList.add('show'); });
  waFloatBtn.addEventListener('mouseleave', function () { waTooltip.classList.remove('show'); });

})();
