/* ==========================================================================
   PORTAFOLIO · S-TecDesing
   Lógica principal (comparte las 4 páginas del sitio).

   ÍNDICE
    1. Referencias y utilidades
    2. Enlaces de contacto
    3. Aviso emergente (toast) y copiar al portapapeles
    4. Scroll: barra de progreso, parallax y volver arriba
    5. Menú móvil
    6. Render: carrusel de herramientas
    7. Render: experiencia y formación
    8. Carrusel en arco: otros estudios
    9. Animaciones al hacer scroll (reveal)
    10. Contadores animados
   11. Texto que se escribe (roles)
   12. Efecto 3D en tarjetas
   13. Menú: sección activa
   14. Pie de página dinámico y disponibilidad
   15. GitHub en vivo
   16. Ventana flotante (modal)
   17. Motor de carrusel en anillo (compartido)
   18. Carrusel en órbita: proyectos web
   19. Página: proyectos de desarrollo
   20. Carrusel 3D de diseños
   21. Página: galería con filtros (diseños / videos)
   ========================================================================== */

(function () {
  "use strict";

  /* ======================================================================
     1. REFERENCIAS Y UTILIDADES
     ====================================================================== */

  const D = window.PF; // datos (js/data.js)
  const C = D.contact; // datos de contacto
  const B = document.body.dataset.base || ""; // prefijo de ruta ("" o "../")
  const reduce = false; // el sitio siempre anima

  /** Selecciona un elemento. */
  const $ = (selector, root) => (root || document).querySelector(selector);

  /** Selecciona varios elementos y los devuelve como arreglo. */
  const $$ = (selector, root) =>
    Array.prototype.slice.call((root || document).querySelectorAll(selector));

  /** Escapa caracteres peligrosos para insertar texto en HTML. */
  const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
  const esc = (text) => String(text).replace(/[&<>"]/g, (char) => ESCAPES[char]);

  /** Ícono del sprite SVG inline. */
  const ico = (name) => `<svg class="ico" aria-hidden="true"><use href="#i-${name}"/></svg>`;

  /** Convierte una ruta relativa en la correcta según la página (las URLs http se dejan igual). */
  const abs = (url) => (/^https?:/.test(url) ? url : B + encodeURI(url));

  /** Enlace externo en pestaña nueva. */
  const openExternal = (a, href) => {
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
  };

  /** Observa un elemento con el observer de reveal (o lo muestra directo si no hay soporte). */
  const watchReveal = (el) => {
    if (reveal) reveal.observe(el);
    else el.classList.add("in");
  };

  /* ======================================================================
     2. ENLACES DE CONTACTO
     Todos los botones usan atributos data-* y aquí se les asigna el enlace real.
     ====================================================================== */

  const whatsappUrl = "https://wa.me/" + C.phone + "?text=" + encodeURIComponent(C.whatsappMsg);
  const mailUrl =
    "mailto:" + C.email + "?subject=" + encodeURIComponent("Quiero cotizar un proyecto");

  $$("[data-wa]").forEach((a) => openExternal(a, whatsappUrl));
  $$("[data-tel]").forEach((a) => (a.href = "tel:+" + C.phone));
  $$("[data-mail]").forEach((a) => (a.href = mailUrl));
  $$("[data-in]").forEach((a) => openExternal(a, C.linkedin));
  $$("[data-ig]").forEach((a) => openExternal(a, C.instagram));
  $$("[data-fb]").forEach((a) => openExternal(a, C.facebook));

  /* ======================================================================
     3. AVISO EMERGENTE (TOAST) Y COPIAR AL PORTAPAPELES
     ====================================================================== */

  let toastEl;

  function toast(message) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      document.body.appendChild(toastEl);
    }

    toastEl.textContent = message;
    toastEl.classList.add("show");

    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  $$("[data-copy]").forEach((el) => {
    el.addEventListener("click", () => {
      const value = el.dataset.copy === "mail" ? C.email : C.phoneLabel;
      const copied = navigator.clipboard ? navigator.clipboard.writeText(value) : Promise.reject();

      copied.then(
        () => toast("Copiado: " + value),
        () => toast(value),
      );
    });
  });

  /* ======================================================================
     4. SCROLL: BARRA DE PROGRESO, PARALLAX Y VOLVER ARRIBA
     ====================================================================== */

  const parallaxImages = $$("[data-parallax] img");
  const progressEls = $$("[data-prog]");
  const progressBar = $("#progress");
  const toTop = $("#toTop");
  let ticking = false;

  /** Mueve la imagen de fondo según la posición de su sección (efecto parallax). */
  function updateParallax(vh) {
    parallaxImages.forEach((img) => {
      const section = img.parentNode.getBoundingClientRect();

      // Solo se calcula mientras la sección está (casi) visible
      if (section.bottom < -50 || section.top > vh + 50) return;

      const progress =
        (vh / 2 - (section.top + section.height / 2)) / (section.height / 2 + vh / 2);
      const offset = Math.max(-1, Math.min(1, progress)) * section.height * 0.17;

      img.style.setProperty("--py", offset.toFixed(1) + "px");
    });
  }

  /** Actualiza la variable --prog (0 a 1) de las líneas que se llenan al bajar. */
  function updateProgressLines(vh) {
    progressEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (vh * 0.62 - rect.top) / rect.height));

      el.style.setProperty("--prog", progress.toFixed(3));
    });
  }

  function onScroll() {
    const html = document.documentElement;
    const maxScroll = html.scrollHeight - html.clientHeight;
    const vh = innerHeight;

    if (progressBar) {
      progressBar.style.transform =
        "scaleX(" + (maxScroll > 0 ? html.scrollTop / maxScroll : 0) + ")";
    }
    if (toTop) toTop.classList.toggle("show", html.scrollTop > 600);

    updateParallax(vh);
    updateProgressLines(vh);
    ticking = false;
  }

  // requestAnimationFrame evita recalcular más de una vez por cuadro
  addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(onScroll);
    },
    { passive: true },
  );

  onScroll();

  if (toTop) {
    toTop.addEventListener("click", () => {
      scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });
  }

  /* ======================================================================
     5. MENÚ MÓVIL
     ====================================================================== */

  const burger = $(".burger");
  const menu = $(".menu");

  if (burger) {
    burger.addEventListener("click", () => {
      const isOpen = menu.classList.toggle("open");
      burger.setAttribute("aria-expanded", isOpen);
    });

    // Al elegir una opción el menú se cierra
    $$("a", menu).forEach((a) => {
      a.addEventListener("click", () => {
        menu.classList.remove("open");
        burger.setAttribute("aria-expanded", false);
      });
    });
  }

  /* ======================================================================
     6. RENDER: CARRUSEL DE HERRAMIENTAS
     Formato en data.js: "origen:ruta" → devicon | simple | local | text
     ====================================================================== */

  function toolImageUrl(source) {
    const parts = source.split(":");
    const kind = parts[0];
    const value = parts.slice(1).join(":");

    if (kind === "devicon") {
      return "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/" + value + ".svg";
    }
    if (kind === "simple") {
      const [slug, color] = value.split("/");
      return "https://cdn.simpleicons.org/" + slug + "/" + color;
    }
    if (kind === "local") return B + "Imagenes/tools/" + value;

    return "";
  }

  function toolCard([name, source]) {
    const url = toolImageUrl(source);

    const visual = url
      ? `<img src="${url}" alt="${esc(name)}" loading="lazy" decoding="async" width="46" height="46">`
      : `<div class="fb">${esc(source.replace("text:", ""))}</div>`;

    return `<div class="tool">${visual}<span>${esc(name)}</span></div>`;
  }

  function fillMarquee(id, tools) {
    const track = document.getElementById(id);
    if (!track) return;

    const cards = tools.map(toolCard).join("");

    // Se duplica el contenido para que el loop infinito no tenga saltos
    track.innerHTML = cards + cards;

    // Si un logo no carga, se reemplaza por las iniciales
    $$("img", track).forEach((img) => {
      img.addEventListener("error", () => {
        const fallback = document.createElement("div");
        fallback.className = "fb";
        fallback.textContent = img.alt.slice(0, 2);
        img.replaceWith(fallback);
      });
    });
  }

  fillMarquee("tools-prog", D.tools.prog);
  fillMarquee("tools-edit", D.tools.edit);

  /* ======================================================================
     7. RENDER: EXPERIENCIA Y FORMACIÓN
     ====================================================================== */

  const TAG_NAMES = { dev: "Desarrollo", dis: "Diseño", edi: "Edición", otro: "Otros" };

  function experienceCard(job, index) {
    const side = index % 2 ? "r" : "l"; // las tarjetas entran alternando lado
    const achievement = job.logro ? `<div class="logro">★ ${esc(job.logro)}</div>` : "";

    return [
      `<div class="ti rv ${side}"><div class="tc">`,
      `<h3>${esc(job.r)}</h3>`,
      `<div class="meta"><span>${esc(job.c)}</span><span>${esc(job.f)}</span>`,
      `<span class="pill">${TAG_NAMES[job.tag]}</span></div>`,
      `<p>${esc(job.p)}</p>`,
      achievement,
      `</div></div>`,
    ].join("");
  }

  function educationCard(item, index) {
    return [
      `<div class="card rv z${item.main ? " main" : ""}" style="--d:${index * 0.1}s">`,
      `<div class="ic">🎓</div><h3>${esc(item.t)}</h3><p>${esc(item.s)}</p>`,
      `<small>${esc(item.y)}</small></div>`,
    ].join("");
  }

  const timeline = $("#timeline");
  if (timeline) timeline.innerHTML = D.experiencia.map(experienceCard).join("");

  const education = $("#edu");
  if (education) education.innerHTML = D.formacion.map(educationCard).join("");

  /* ======================================================================
     8. CARRUSEL EN ARCO: OTROS ESTUDIOS
     Las tarjetas giran sin parar sobre un semicírculo (izquierda → derecha).
     Al tocar una: onda de clic en el punto exacto + detalle en el centro.
     Solo anima mientras la sección está visible (ahorra batería y CPU).
     ====================================================================== */

  function initStudiesArc() {
    const stage = $("#arc");
    const info = $("#arc-info");
    const studies = D.otros;
    if (!stage || !info || !studies.length) return;

    const GRADIENTS = [
      ["#7c3aed", "#a855f7"],
      ["#c026d3", "#7c3aed"],
      ["#2563eb", "#7c3aed"],
      ["#4f46e5", "#c026d3"],
      ["#e11d48", "#c026d3"],
    ];
    const SPEED = 6; // grados por segundo sobre el arco
    const FADE_ZONE = 22; // grados donde la tarjeta aparece / desaparece en los extremos

    let tiles = []; // { el, rot, scale, study }
    let size = { width: 0, tile: 0, radius: 0, height: 0 };
    let offset = 0; // avance acumulado del carrusel
    let speedFactor = 1; // 1 = velocidad normal, ~0 = casi detenido
    let slowUntil = 0; // marca de tiempo hasta la que va lento (después de tocar)
    let hovering = false;
    let selected = -1;
    let running = false;
    let lastFrame = 0;

    /* ---- Panel central ---- */
    function showInfo(study) {
      info.innerHTML = study
        ? [
            "<small>Estudio seleccionado</small>",
            `<h3>${esc(study.t)}</h3>`,
            `<p>${esc(study.s)}</p>`,
            `<span class="pill">${esc(study.y)}${study.h ? " · " + esc(study.h) : ""}</span>`,
          ].join("")
        : [
            "<small>Otros estudios</small>",
            "<h3>Toca una tarjeta</h3>",
            "<p>Cursos y certificaciones que complementan mi formación.</p>",
          ].join("");

      // Reinicia la animación de cambio
      info.classList.remove("swap");
      void info.offsetWidth;
      info.classList.add("swap");
    }

    /* ---- Medidas según el ancho disponible ---- */
    function measure() {
      const width = stage.clientWidth;
      const tile = width >= 900 ? 112 : width >= 640 ? 96 : 64;
      const radius = Math.min(width / 2 - tile / 2 - 6, 400);
      const height = Math.round(radius + tile + 24);

      return { width, tile, radius, height };
    }

    /* ---- Onda de clic en el punto exacto donde se tocó ---- */
    function ripple(tileData, event) {
      const inner = $(".atile-in", tileData.el);
      const rect = tileData.el.getBoundingClientRect();
      let x = size.tile / 2;
      let y = size.tile / 2;

      // clientX = 0 significa activación por teclado: onda en el centro
      if (event.detail !== 0) {
        // Se deshace la rotación y escala de la tarjeta para ubicar el punto en su propio espacio
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        const angle = (-tileData.rot * Math.PI) / 180;

        x = (dx * Math.cos(angle) - dy * Math.sin(angle)) / tileData.scale + size.tile / 2;
        y = (dx * Math.sin(angle) + dy * Math.cos(angle)) / tileData.scale + size.tile / 2;
      }

      const wave = document.createElement("span");
      wave.className = "rip";
      wave.style.cssText = `left:${x}px;top:${y}px;width:${size.tile * 2.4}px;height:${size.tile * 2.4}px`;
      inner.appendChild(wave);
      setTimeout(() => wave.remove(), 800);
    }

    function select(tileData, event) {
      selected = tileData.index;
      slowUntil = performance.now() + 2500; // se frena un momento tras tocar

      tiles.forEach((t) => t.el.classList.toggle("sel", t.index === selected));

      tileData.el.classList.remove("pop");
      void tileData.el.offsetWidth;
      tileData.el.classList.add("pop");

      ripple(tileData, event);
      showInfo(studies[selected]);
    }

    /* ---- Crear las tarjetas (se repite al cambiar el tamaño de pantalla) ---- */
    function build() {
      size = measure();
      stage.style.height = size.height + "px";
      stage.style.setProperty("--tile", size.tile + "px");
      stage.innerHTML = "";

      // Cuántas caben en el arco sin amontonarse (mínimo: todas las del listado)
      const pitchWanted = ((size.tile * 1.12) / size.radius) * (180 / Math.PI);
      const total = Math.min(16, Math.max(studies.length, Math.floor(180 / pitchWanted)));

      tiles = [];
      for (let i = 0; i < total; i++) {
        const index = i % studies.length;
        const study = studies[index];
        const [c1, c2] = GRADIENTS[index % GRADIENTS.length];

        const el = document.createElement("button");
        el.type = "button";
        el.className = "atile" + (index === selected ? " sel" : "");
        el.setAttribute("aria-label", `${study.t}, ${study.s}`);
        el.style.cssText = `--c1:${c1};--c2:${c2}`;
        el.innerHTML = `<span class="atile-in"><b>${study.i || "📜"}</b><small>${esc(study.y)}</small></span>`;

        const tileData = { el, index, rot: 0, scale: 1 };
        el.addEventListener("click", (e) => select(tileData, e));

        stage.appendChild(el);
        tiles.push(tileData);
      }

      place();
    }

    /* ---- Posicionar cada tarjeta sobre el arco (solo transform y opacity) ---- */
    function place() {
      const pitch = 180 / tiles.length;
      const centerX = size.width / 2;
      const centerY = size.height - size.tile / 2 - 8;

      tiles.forEach((tileData, i) => {
        // Ángulo 0–180°; al restar el avance las tarjetas viajan de izquierda a derecha
        const angle = (((i * pitch - offset) % 180) + 180) % 180;
        const radians = (angle * Math.PI) / 180;

        const x = centerX + size.radius * Math.cos(radians) - size.tile / 2;
        const y = centerY - size.radius * Math.sin(radians) - size.tile / 2;

        const edge = Math.min(angle, 180 - angle);
        const visibility = Math.min(edge / FADE_ZONE, 1); // 0 en los extremos, 1 en el centro
        const scale = 0.55 + 0.45 * visibility;
        const rot = (90 - angle) * 0.45; // se inclinan hacia afuera, como un abanico

        tileData.rot = rot;
        tileData.scale = scale;

        const style = tileData.el.style;
        style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${rot.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        style.opacity = visibility.toFixed(3);
        style.zIndex = Math.round(100 - Math.abs(90 - angle));
        style.pointerEvents = visibility < 0.3 ? "none" : "auto";
      });
    }

    /* ---- Bucle de animación ---- */
    function frame(now) {
      if (!running) return;

      const dt = Math.min((now - lastFrame) / 1000, 0.1);
      lastFrame = now;

      // Frena suavemente al pasar el mouse o justo después de tocar
      const target = hovering || now < slowUntil ? 0.12 : 1;
      speedFactor += (target - speedFactor) * Math.min(dt * 6, 1);

      offset += SPEED * speedFactor * dt;
      place();
      requestAnimationFrame(frame);
    }

    function start() {
      if (running || document.hidden) return;
      running = true;
      lastFrame = performance.now();
      requestAnimationFrame(frame);
    }

    function stop() {
      running = false;
    }

    /* ---- Eventos ---- */
    stage.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse") hovering = true;
    });
    stage.addEventListener("pointerleave", () => {
      hovering = false;
    });
    stage.addEventListener("pointerdown", () => {
      slowUntil = performance.now() + 2500; // en móvil: se frena mientras toca
    });

    let resizeTimer;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (stage.clientWidth !== size.width) build();
      }, 120);
    };
    if ("ResizeObserver" in window) new ResizeObserver(onResize).observe(stage);
    else addEventListener("resize", onResize);

    // Solo corre cuando la sección se ve en pantalla
    let inView = false;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        inView = entries[0].isIntersecting;
        if (inView) start();
        else stop();
      }).observe(stage);
    } else {
      inView = true;
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop();
      else if (inView) start();
    });

    showInfo(null);
    build();
    if (!("IntersectionObserver" in window)) start();
  }

  initStudiesArc();

  /* ======================================================================
     9. ANIMACIONES AL HACER SCROLL (REVEAL)
     Los elementos .rv aparecen al entrar en pantalla y vuelven a animarse al salir y entrar.
     ====================================================================== */

  const reveal =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => entry.target.classList.toggle("in", entry.isIntersecting));
          },
          { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
        )
      : null;

  // Los hijos de [data-stagger] aparecen uno tras otro
  $$("[data-stagger]").forEach((group) => {
    $$(".rv", group).forEach((child, i) => {
      child.style.setProperty("--d", (i * 0.09).toFixed(2) + "s");
    });
  });

  $$(".rv").forEach(watchReveal);

  /* ======================================================================
     10. CONTADORES ANIMADOS
     ====================================================================== */

  /** Anima el número de 0 al valor final con una curva de desaceleración. */
  function animateCounter(el) {
    const end = +el.dataset.count;
    const suffix = el.dataset.suf || "";
    const start = performance.now();

    if (reduce) {
      el.textContent = end + suffix;
      return;
    }

    (function frame(now) {
      const t = Math.min((now - start) / 1200, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - t, 3))) + suffix;
      if (t < 1) requestAnimationFrame(frame);
    })(start);
  }

  const counters =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              counters.unobserve(entry.target);
              animateCounter(entry.target);
            });
          },
          { threshold: 0.6 },
        )
      : null;

  $$("[data-count]").forEach((el) => {
    if (counters) counters.observe(el);
    else el.textContent = el.dataset.count + (el.dataset.suf || "");
  });

  /* ======================================================================
     11. TEXTO QUE SE ESCRIBE (ROLES DEL HERO)
     ====================================================================== */

  const typedEl = $("#typed");

  if (typedEl) {
    const roles = ["Desarrollador Web", "Diseñador Gráfico", "Editor de Video"];
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    if (reduce) {
      typedEl.textContent = roles.join(" · ");
    } else {
      (function tick() {
        const word = roles[roleIndex];

        charIndex += deleting ? -1 : 1;
        typedEl.textContent = word.slice(0, charIndex);

        let delay = deleting ? 35 : 80;

        if (!deleting && charIndex === word.length) {
          deleting = true; // palabra completa: pausa y empieza a borrar
          delay = 1500;
        } else if (deleting && charIndex === 0) {
          deleting = false; // palabra borrada: pasa a la siguiente
          roleIndex = (roleIndex + 1) % roles.length;
          delay = 350;
        }

        setTimeout(tick, delay);
      })();
    }
  }

  /* ======================================================================
     12. EFECTO 3D EN TARJETAS (solo dispositivos con mouse)
     ====================================================================== */

  if (!reduce && matchMedia("(hover:hover)").matches) {
    $$(".gcard").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        // La inclinación se suma al abanico mediante variables CSS (--rx / --ry)
        card.classList.add("tilting");
        card.style.setProperty("--rx", -y * 8 + "deg");
        card.style.setProperty("--ry", x * 10 + "deg");
      });

      card.addEventListener("pointerleave", () => {
        card.classList.remove("tilting");
        card.style.removeProperty("--rx");
        card.style.removeProperty("--ry");
      });
    });
  }

  /* ======================================================================
     13. MENÚ: SECCIÓN ACTIVA
     ====================================================================== */

  const menuLinks = $$(".menu a[href^='#']");

  if (menuLinks.length && "IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          menuLinks.forEach((a) => {
            a.classList.toggle("on", a.getAttribute("href") === "#" + entry.target.id);
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    menuLinks.forEach((a) => {
      const section = $(a.getAttribute("href"));
      if (section) sectionObserver.observe(section);
    });
  }

  /* ======================================================================
     14. PIE DE PÁGINA DINÁMICO Y DISPONIBILIDAD
     ====================================================================== */

  $$("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  /** Muestra "Disponible ahora" entre 7:00 y 22:00 (hora de Colombia). */
  function updateAvailability() {
    const hour =
      +new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        hour12: false,
        timeZone: "America/Bogota",
      }).format(new Date()) % 24;

    const online = hour >= 7 && hour < 22;

    const message = online
      ? "Disponible ahora · respondo en minutos"
      : "Fuera de horario · te respondo temprano";

    $$("[data-status]").forEach((el) => {
      el.innerHTML = `<i class="dot${online ? "" : " off"}"></i>${message}`;
    });
  }

  updateAvailability();
  setInterval(updateAvailability, 60000);

  // El botón flotante de WhatsApp muestra su mensaje unos segundos
  const whatsappFloat = $(".wa-float");

  if (whatsappFloat) {
    setTimeout(() => {
      whatsappFloat.classList.add("hint");
      setTimeout(() => whatsappFloat.classList.remove("hint"), 4500);
    }, 5000);
  }

  /* ======================================================================
     15. GITHUB EN VIVO
     Consulta los repositorios públicos y guarda el resultado 10 min en sessionStorage.
     ====================================================================== */

  const LANGUAGE_COLORS = {
    JavaScript: "#f1e05a",
    HTML: "#e34c26",
    CSS: "#563d7c",
    Python: "#3572A5",
    Java: "#b07219",
    TypeScript: "#3178c6",
    PHP: "#4F5D95",
    "C#": "#178600",
    Dart: "#00B4AB",
  };

  /** Entrega la lista de repos (sin forks, más recientes primero) o null si falla. */
  function getRepos(callback) {
    const cacheKey = "pf_repos_v1";

    try {
      const cache = JSON.parse(sessionStorage.getItem(cacheKey));
      if (cache && Date.now() - cache.t < 6e5) return callback(cache.d);
    } catch (e) {}

    fetch("https://api.github.com/users/" + C.githubUser + "/repos?per_page=100&sort=pushed")
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((all) => {
        const repos = all
          .filter((repo) => !repo.fork)
          .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at));

        try {
          sessionStorage.setItem(cacheKey, JSON.stringify({ t: Date.now(), d: repos }));
        } catch (e) {}

        callback(repos);
      })
      .catch(() => callback(null));
  }

  function repoCard(repo, index) {
    const color = LANGUAGE_COLORS[repo.language] || "#a855f7";
    const date = new Date(repo.pushed_at).toLocaleDateString("es-CO", {
      month: "short",
      year: "numeric",
    });

    const language = repo.language
      ? `<span><i class="ld" style="background:${color}"></i>${esc(repo.language)}</span>`
      : "";

    const demo = repo.homepage
      ? `<a href="${esc(repo.homepage)}" target="_blank" rel="noopener">Demo</a>`
      : "";

    return [
      `<article class="repo rv" style="--d:${(index % 3) * 0.1}s">`,
      `<h3>${ico("gh")}${esc(repo.name)}</h3>`,
      `<p>${esc(repo.description || "Proyecto de desarrollo en GitHub.")}</p>`,
      `<div class="rm">${language}<span>★ ${repo.stargazers_count}</span><span>${date}</span></div>`,
      `<div class="rl"><a href="${repo.html_url}" target="_blank" rel="noopener">Ver código ↗</a>${demo}</div>`,
      `</article>`,
    ].join("");
  }

  const reposBox = $("#gh-repos");
  const repoCounters = $$("[data-gh-count]");

  if (reposBox || repoCounters.length) {
    const maxRepos = reposBox ? +reposBox.dataset.max || 6 : 0;

    // Mientras carga se muestran 3 esqueletos
    if (reposBox) {
      reposBox.innerHTML = '<div class="sk"></div><div class="sk"></div><div class="sk"></div>';
    }

    getRepos((repos) => {
      repoCounters.forEach((el) => {
        el.textContent = repos ? repos.length : "+";
      });

      if (!reposBox) return;

      // Si la consulta falla (o no hay repos) se muestra un mensaje alternativo
      if (!repos || !repos.length) {
        reposBox.innerHTML = [
          '<div class="empty" style="grid-column:1/-1">',
          "<h3>Mira mis repositorios en GitHub</h3>",
          "<p>Ahí está la mayoría de mis proyectos de desarrollo.</p>",
          "</div>",
        ].join("");
        return;
      }

      reposBox.innerHTML = repos.slice(0, maxRepos).map(repoCard).join("");
      $$(".rv", reposBox).forEach(watchReveal);
    });
  }

  $$("[data-gh]").forEach((a) => openExternal(a, C.github));

  /* ======================================================================
     16. VENTANA FLOTANTE (MODAL)
     Una sola ventana reutilizable para: proyectos web, Drive e imágenes.
     ====================================================================== */

  let modal;
  let modalTitle;
  let modalBody;
  let modalNavigate; // función de flechas (solo en el visor de imágenes)
  let modalKeyHandler;

  function buildModal() {
    modal = document.createElement("div");
    modal.className = "modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");

    modal.innerHTML = [
      '<div class="mbox">',
      '<div class="mhead"><h3></h3><div class="mact">',
      '<a class="ib" id="mext" target="_blank" rel="noopener" title="Abrir en pestaña nueva" aria-label="Abrir en pestaña nueva">↗</a>',
      '<button class="ib" id="mx" aria-label="Cerrar">✕</button>',
      "</div></div>",
      '<div class="mbody"></div>',
      "</div>",
    ].join("");

    document.body.appendChild(modal);

    modalTitle = $("h3", modal);
    modalBody = $(".mbody", modal);

    $("#mx", modal).addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal(); // clic en el fondo oscuro
    });
  }

  /** Abre la ventana vacía con título y (opcional) enlace "abrir en pestaña nueva". */
  function openShell(title, externalUrl) {
    if (!modal) buildModal();
    if (modalKeyHandler) document.removeEventListener("keydown", modalKeyHandler);

    modalTitle.textContent = title;

    const externalLink = $("#mext", modal);
    if (externalUrl) {
      externalLink.href = externalUrl;
      externalLink.style.display = "";
    } else {
      externalLink.style.display = "none";
    }

    modalBody.className = "mbody";
    modalBody.innerHTML = "";
    modal.classList.add("open");
    document.body.style.overflow = "hidden";

    // Teclado: Esc cierra, flechas navegan
    modalKeyHandler = (e) => {
      if (e.key === "Escape") closeModal();
      if (modalNavigate) {
        if (e.key === "ArrowRight") modalNavigate(1);
        if (e.key === "ArrowLeft") modalNavigate(-1);
      }
    };
    document.addEventListener("keydown", modalKeyHandler);
  }

  function closeModal() {
    if (!modal) return;

    modal.classList.remove("open");
    modalBody.innerHTML = "";
    modalNavigate = null;
    document.body.style.overflow = "";
    document.removeEventListener("keydown", modalKeyHandler);
  }

  /** Muestra una página web (o carpeta/archivo de Drive) dentro de la ventana. */
  function openFrame(src, title, externalUrl) {
    openShell(title, externalUrl || src);

    modalBody.innerHTML = [
      '<div class="spin"></div>',
      `<iframe title="${esc(title)}" loading="lazy" allow="autoplay; fullscreen" allowfullscreen></iframe>`,
    ].join("");

    const frame = $("iframe", modalBody);
    const spinner = $(".spin", modalBody);

    frame.addEventListener("load", () => spinner.classList.add("done"));
    frame.src = src;
  }

  /** Abre la carpeta de Drive configurada en data.js (o un aviso si aún no hay ID). */
  function openDrive(kind) {
    const folderId = D.drive[kind];
    const name = kind === "videos" ? "Videos editados" : "Diseños";

    if (!folderId) {
      openShell(name + " · Google Drive");
      modalBody.innerHTML = [
        '<div class="mnote"><h3>Carpeta de Drive pendiente</h3>',
        `<p>Abre <code>js/data.js</code> y pega el ID de tu carpeta en <code>drive.${kind}</code>.`,
        "<br>Recuerda compartirla como «Cualquier persona con el enlace».</p></div>",
      ].join("");
      return;
    }

    openFrame(
      "https://drive.google.com/embeddedfolderview?id=" + folderId + "#grid",
      name + " · Google Drive",
      "https://drive.google.com/drive/folders/" + folderId,
    );
  }

  /* ======================================================================
     17. MOTOR DE CARRUSEL EN ANILLO (compartido)
     Lo usan el carrusel 3D de diseños y el de proyectos web (órbita).
     Se encarga de: avance automático (izquierda → derecha), arrastre con
     mouse/dedo con inercia, flechas, teclado, clic en tarjetas laterales,
     pausa al pasar el mouse y de animar solo cuando el carrusel se ve.
     Cada carrusel define cómo se ve: medidas (measure) y posición (place).
     ====================================================================== */

  /** Cuántas casillas tiene el anillo: con 2-4 elementos se repiten para llenar el arco. */
  function ringSlots(count) {
    return count === 1 || count >= 5 ? count : count * Math.ceil(6 / count);
  }

  /**
   * cfg.stage       elemento que recibe arrastre y teclado
   * cfg.cards       tarjetas (una por casilla)
   * cfg.slots       número de casillas
   * cfg.single      true si solo hay un elemento (no se desliza)
   * cfg.measure()   calcula medidas → { spacing, maxDistance }
   * cfg.place(el, p, abs, slot)  coloca una tarjeta (p = distancia al centro, en tarjetas)
   * cfg.onCenter(slot)     avisa cuál quedó en el centro
   * cfg.onOpen(slot)       clic en la tarjeta central
   * cfg.ignoreClick        selector de elementos internos que no cuentan como clic de tarjeta
   */
  function createRingCarousel(cfg) {
    const { stage, cards, slots, single, measure, place, onCenter, onOpen } = cfg;
    const AUTOPLAY_MS = cfg.autoplayMs || 3200; // cada cuánto avanza solo
    const IDLE_MS = cfg.idleMs || 2500; // espera tras una interacción antes de volver a avanzar

    /* ---- Estado ---- */
    let pos = 0; // posición actual (decimal mientras se desliza)
    let target = 0; // posición a la que se dirige
    let spacing = 0;
    let maxDistance = 3; // hasta qué distancia del centro se ve una tarjeta
    let hovering = false;
    let dragging = false;
    let dragMoved = false;
    let suppressClick = false;
    let dragStartX = 0;
    let dragStartPos = 0;
    let lastX = 0;
    let lastTime = 0;
    let velocity = 0;
    let lastInteraction = 0;
    let lastFrame = 0;
    let frameId = 0;
    let inView = false;
    let activeSlot = -1;
    let alive = true;

    /** Distancia (en tarjetas) entre una casilla y el centro, dentro del anillo. */
    function distance(slot) {
      const p = (((slot - pos) % slots) + slots) % slots;
      return p >= slots / 2 ? p - slots : p;
    }

    function applyMeasure() {
      const m = measure();
      spacing = m.spacing;
      maxDistance = single ? 2 : Math.min(m.maxDistance, slots / 2 - 0.4);
    }

    /* ---- Posicionar todas las tarjetas ---- */
    function render() {
      cards.forEach((el, slot) => {
        const p = distance(slot);
        const abs = Math.abs(p);
        const visibility = Math.max(0, Math.min(1, (maxDistance - abs) / 1.1));

        place(el, p, abs, slot);

        el.style.opacity = visibility.toFixed(3);
        el.style.zIndex = Math.round(100 - abs * 10);
        el.style.pointerEvents = visibility < 0.25 ? "none" : "auto";
      });

      const center = ((Math.round(pos) % slots) + slots) % slots;
      if (center !== activeSlot) {
        activeSlot = center;
        cards.forEach((el, slot) => el.classList.toggle("on", slot === center));
        onCenter(center);
      }
    }

    /* ---- Animación: solo corre mientras hay movimiento ---- */
    function frame(now) {
      frameId = 0;

      const dt = Math.min((now - lastFrame) / 1000, 0.1);
      lastFrame = now;

      if (!dragging) {
        pos += (target - pos) * (1 - Math.exp(-dt * 5)); // desliza suave hacia el destino
        if (Math.abs(target - pos) < 0.0005) pos = target;
      }

      render();
      if (dragging || pos !== target) frameId = requestAnimationFrame(frame);
    }

    function kick() {
      if (frameId || !alive) return;
      lastFrame = performance.now();
      frameId = requestAnimationFrame(frame);
    }

    /** Mueve el carrusel: +1 = siguiente, -1 = anterior. */
    function go(step) {
      if (single) return;
      lastInteraction = performance.now();
      target = Math.round(target) + step;
      kick();
    }

    /** Lleva una casilla al centro por el camino más corto. */
    function goTo(slot) {
      let offset = (((slot - Math.round(target)) % slots) + slots) % slots;
      if (offset >= slots / 2) offset -= slots;

      lastInteraction = performance.now();
      target = Math.round(target) + offset;
      kick();
    }

    /* ---- Avance automático (izquierda → derecha) ---- */
    const autoplay = setInterval(() => {
      const idle = performance.now() - lastInteraction > IDLE_MS;
      if (single || !inView || document.hidden || hovering || dragging || !idle) return;

      target -= 1; // posición menor = las tarjetas se mueven hacia la derecha
      kick();
    }, AUTOPLAY_MS);

    /* ---- Botones y teclado ---- */
    $(".ring-nav.pv", stage).addEventListener("click", () => go(-1));
    $(".ring-nav.nx", stage).addEventListener("click", () => go(1));

    stage.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    });

    /* ---- Arrastrar con mouse o dedo ---- */
    stage.addEventListener("pointerdown", (e) => {
      if (single || e.target.closest(".ring-nav")) return;

      dragging = true;
      dragMoved = false;
      dragStartX = lastX = e.clientX;
      dragStartPos = pos;
      lastTime = performance.now();
      velocity = 0;
    });

    stage.addEventListener("pointermove", (e) => {
      if (e.pointerType === "mouse") hovering = true;
      if (!dragging) return;

      const dx = e.clientX - dragStartX;

      if (!dragMoved && Math.abs(dx) > 6) {
        dragMoved = true;
        stage.setPointerCapture(e.pointerId);
      }
      if (!dragMoved) return;

      const now = performance.now();
      velocity = (e.clientX - lastX) / Math.max(now - lastTime, 1); // px por ms
      lastX = e.clientX;
      lastTime = now;

      pos = dragStartPos - dx / spacing;
      target = pos;
      kick();
    });

    function endDrag() {
      if (!dragging) return;
      dragging = false;

      if (dragMoved) {
        suppressClick = true; // el arrastre no cuenta como clic
        lastInteraction = performance.now();

        // Un poco de inercia según la velocidad del gesto
        const inertia = Math.max(-2, Math.min(2, (-velocity * 220) / spacing));
        target = Math.round(pos + inertia);
        kick();
      }
    }

    stage.addEventListener("pointerup", endDrag);
    stage.addEventListener("pointercancel", endDrag);
    stage.addEventListener("pointerleave", (e) => {
      if (e.pointerType === "mouse") hovering = false;
    });

    /* ---- Clic en una tarjeta ---- */
    stage.addEventListener(
      "click",
      (e) => {
        if (suppressClick) {
          suppressClick = false;
          e.stopPropagation();
          e.preventDefault();
        }
      },
      true,
    );

    stage.addEventListener("click", (e) => {
      if (cfg.ignoreClick && e.target.closest(cfg.ignoreClick)) return;

      const card = cards.find((el) => el.contains(e.target));
      if (!card) return;

      const slot = cards.indexOf(card);

      if (Math.round(distance(slot)) === 0)
        onOpen(slot); // la del centro
      else goTo(slot); // una lateral: se trae al centro
    });

    /* ---- Tamaño, visibilidad y limpieza ---- */
    let resizeObserver;
    if ("ResizeObserver" in window) {
      resizeObserver = new ResizeObserver(() => {
        applyMeasure();
        render();
      });
      resizeObserver.observe(stage);
    }

    let viewObserver;
    if ("IntersectionObserver" in window) {
      viewObserver = new IntersectionObserver((entries) => {
        inView = entries[0].isIntersecting;
      });
      viewObserver.observe(stage);
    } else {
      inView = true;
    }

    applyMeasure();
    render();

    return {
      goTo,
      destroy() {
        alive = false;
        clearInterval(autoplay);
        cancelAnimationFrame(frameId);
        if (resizeObserver) resizeObserver.disconnect();
        if (viewObserver) viewObserver.disconnect();
      },
    };
  }

  /* ======================================================================
     18. CARRUSEL EN ÓRBITA: PROYECTOS WEB
     Tarjetas grandes sobre un arco (como una rueda): la central de frente
     con toda su descripción y el botón "Ver proyecto"; las demás inclinadas.
     ====================================================================== */

  // Colores de la "vista previa" de cada proyecto
  const ORBIT_GRADIENTS = [
    ["#7c3aed", "#c026d3"],
    ["#2563eb", "#7c3aed"],
    ["#0ea5e9", "#6366f1"],
    ["#f59e0b", "#ef4444"],
    ["#10b981", "#0ea5e9"],
    ["#ec4899", "#8b5cf6"],
  ];

  /** Texto corto que aparece como "dirección" en la vista previa. */
  function projectHost(url) {
    return /^https?:/.test(url) ? new URL(url).hostname : "proyecto-local";
  }

  function orbitCard(project, slot, count) {
    const index = slot % count; // posición real del proyecto en data.js
    const [c1, c2] = ORBIT_GRADIENTS[index % ORBIT_GRADIENTS.length];
    const tags = project.tags.map((tag) => `<span class="pill">${esc(tag)}</span>`).join("");
    const number = String(index + 1).padStart(2, "0");

    return [
      `<article class="ob" style="--g1:${c1};--g2:${c2}">`,
      `<div class="ob-shot">`,
      `<div class="ob-bar"><i></i><i></i><i></i><span>${esc(projectHost(project.url))}</span></div>`,
      `<div class="ob-art"><b>${number}</b><strong>${esc(project.t)}</strong></div>`,
      `</div>`,
      `<div class="ob-body">`,
      `<span class="num">Proyecto ${number}</span>`,
      `<h3>${esc(project.t)}</h3>`,
      `<p>${esc(project.d)}</p>`,
      `<div class="tags">${tags}</div>`,
      `<button class="btn b-main" data-i="${index}">Ver proyecto ${ico("arrow")}</button>`,
      `</div>`,
      `<span class="ob-shade"></span>`,
      `</article>`,
    ].join("");
  }

  function createOrbit(container, projects) {
    const count = projects.length;
    const slots = ringSlots(count);
    const single = count === 1;

    /* ---- Estructura ---- */
    const cardsHtml = Array.from({ length: slots }, (_, slot) =>
      orbitCard(projects[slot % count], slot, count),
    );
    const dotsHtml = projects
      .map(
        (p, i) =>
          `<button type="button" class="ob-dot" data-dot="${i}" aria-label="Ir a ${esc(p.t)}"></button>`,
      )
      .join("");

    container.innerHTML = [
      '<div class="ob-stage" tabindex="0" role="group" aria-roledescription="carrusel" aria-label="Carrusel de proyectos web">',
      '<button type="button" class="ring-nav pv" aria-label="Anterior">‹</button>',
      `<div class="ob-track">${cardsHtml.join("")}</div>`,
      '<button type="button" class="ring-nav nx" aria-label="Siguiente">›</button>',
      "</div>",
      `<div class="ob-meta"><span class="ob-count" aria-live="polite"></span><div class="ob-dots">${dotsHtml}</div></div>`,
    ].join("");

    const stage = $(".ob-stage", container);
    const cards = $$(".ob", container);
    const shades = cards.map((el) => $(".ob-shade", el));
    const buttons = cards.map((el) => $(".btn", el));
    const dots = $$(".ob-dot", container);
    const countEl = $(".ob-count", container);

    if (single) $$(".ring-nav", stage).forEach((nav) => (nav.style.display = "none"));

    /* ---- Geometría: las tarjetas siguen un círculo grande ---- */
    let radius = 0;
    let stepRad = 0; // ángulo (rad) entre una tarjeta y la siguiente

    function measure() {
      const width = stage.clientWidth;
      const cardWidth = width >= 900 ? 300 : width >= 600 ? 280 : Math.min(260, width - 90);
      const cardHeight = width >= 600 ? 440 : 450;
      const spacing = cardWidth * 0.9;

      radius = cardWidth * 2.7;
      stepRad = Math.asin(Math.min(spacing / radius, 0.99));

      stage.style.height = cardHeight + 150 + "px";
      stage.style.setProperty("--cw", cardWidth + "px");
      stage.style.setProperty("--ch", cardHeight + "px");

      return { spacing, maxDistance: Math.min(width / 2 / spacing + 0.8, 3) };
    }

    /** Coloca una tarjeta sobre el arco (solo transform): se desplaza y se inclina. */
    function place(el, p, abs, slot) {
      const angle = Math.max(-1.2, Math.min(1.2, p * stepRad)); // radianes
      const x = radius * Math.sin(angle);
      const y = radius * (1 - Math.cos(angle));
      const scale = 1.06 - Math.min(abs, 2.5) * 0.07; // la central es un poco más grande

      el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${((angle * 180) / Math.PI).toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      shades[slot].style.opacity = Math.min(abs * 0.3, 0.7).toFixed(2);
    }

    /** Actualiza contador, puntos y foco cuando cambia la tarjeta central. */
    function onCenter(slot) {
      const index = slot % count;

      countEl.textContent = `${String(index + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`;
      dots.forEach((dot, i) => dot.classList.toggle("on", i === index));
      buttons.forEach((btn, i) => (btn.tabIndex = i === slot ? 0 : -1)); // solo el central se enfoca con Tab
    }

    const ring = createRingCarousel({
      stage,
      cards,
      slots,
      single,
      measure,
      place,
      onCenter,
      onOpen: () => {}, // el botón "Ver proyecto" abre la página (lo maneja la sección 19)
      ignoreClick: "button[data-i]",
      autoplayMs: 3800,
    });

    dots.forEach((dot, i) => dot.addEventListener("click", () => ring.goTo(i)));

    return ring;
  }

  /* ======================================================================
     19. PÁGINA: PROYECTOS DE DESARROLLO
     ====================================================================== */

  const devGrid = $("#dev-grid");

  if (devGrid) {
    createOrbit(devGrid, D.desarrollo);

    // Un solo listener para todos los botones "Ver proyecto"
    devGrid.addEventListener("click", (e) => {
      const button = e.target.closest("button[data-i]");
      if (!button) return;

      const project = D.desarrollo[+button.dataset.i];
      openFrame(abs(project.url), project.t);
    });
  }

  /* ======================================================================
     20. CARRUSEL 3D DE DISEÑOS
     Tarjetas en perspectiva (estilo coverflow): la central de frente y las
     laterales giradas hacia atrás. Usa el motor de la sección 17.
     Clic en la tarjeta central = abre el visor; en una lateral = la trae al centro.
     ====================================================================== */

  function createCover3D(container, list, openImage) {
    const slots = ringSlots(list.length);
    const single = list.length === 1;

    /* ---- Estructura ---- */
    const cardsHtml = Array.from({ length: slots }, (_, slot) => {
      const item = list[slot % list.length];

      return [
        `<button type="button" class="cv" aria-label="${esc(item.t)}" style="--img:url('${B + item.thumb}')">`,
        `<span class="cv-bg"></span>`,
        `<img src="${B + item.thumb}" alt="${esc(item.t)}" draggable="false" decoding="async">`,
        `<span class="cv-shade"></span>`,
        `</button>`,
      ].join("");
    });

    container.innerHTML = [
      '<div class="cv-stage" tabindex="0" role="group" aria-roledescription="carrusel" aria-label="Carrusel 3D de diseños">',
      '<button type="button" class="ring-nav pv" aria-label="Anterior">‹</button>',
      `<div class="cv-track">${cardsHtml.join("")}</div>`,
      '<button type="button" class="ring-nav nx" aria-label="Siguiente">›</button>',
      "</div>",
      '<div class="cv-cap" aria-live="polite"></div>',
    ].join("");

    const stage = $(".cv-stage", container);
    const caption = $(".cv-cap", container);
    const cards = $$(".cv", container);
    const shades = cards.map((el) => $(".cv-shade", el));

    // Con un solo diseño no hay nada que deslizar: se ocultan las flechas
    if (single) $$(".ring-nav", stage).forEach((nav) => (nav.style.display = "none"));

    /* ---- Medidas según el ancho disponible ---- */
    let spacing = 0;

    function measure() {
      const width = stage.clientWidth;
      const cardWidth = width >= 900 ? 280 : width >= 600 ? 230 : 190;
      const cardHeight = Math.round((cardWidth * 4) / 3);

      spacing = cardWidth * 0.78 + 14;

      stage.style.height = cardHeight + 80 + "px";
      stage.style.setProperty("--cw", cardWidth + "px");
      stage.style.setProperty("--ch", cardHeight + "px");

      return { spacing, maxDistance: Math.min(width / 2 / spacing + 0.7, 3.2) };
    }

    /** Coloca una tarjeta en 3D (solo transform): se aleja, gira hacia el centro y se oscurece. */
    function place(el, p, abs, slot) {
      const x = p * spacing;
      const z = -Math.min(abs, 3) * 120;
      const rotateY = Math.max(-58, Math.min(58, -p * 40));
      const scale = 1 - Math.min(abs, 2.5) * 0.07;

      el.style.transform = `translate3d(${x.toFixed(1)}px,0,${z.toFixed(1)}px) rotateY(${rotateY.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      shades[slot].style.opacity = Math.min(abs * 0.3, 0.75).toFixed(2);
    }

    /* ---- Pie con el nombre del diseño central ---- */
    function onCenter(slot) {
      const item = list[slot % list.length];

      caption.innerHTML = [
        `<strong>${esc(item.t)}</strong>`,
        `<small>${item.cats.join(" · ")}</small>`,
        "<span>Toca la imagen central para verla completa</span>",
      ].join("");

      caption.classList.remove("swap");
      void caption.offsetWidth;
      caption.classList.add("swap");
    }

    return createRingCarousel({
      stage,
      cards,
      slots,
      single,
      measure,
      place,
      onCenter,
      onOpen: (slot) => openImage(slot % list.length),
    });
  }

  /* ======================================================================
     21. PÁGINA: GALERÍA CON FILTROS (DISEÑOS / VIDEOS)
     ====================================================================== */

  const gallery = $("#gallery");

  if (gallery) {
    const kind = gallery.dataset.kind; // "disenos" | "videos"
    const items = kind === "videos" ? D.videos : D.disenos;
    const filtersBox = $("#filters");
    const countBox = $("#count");
    let activeFilter = "Todos";

    /* ---- Nichos disponibles (en diseños se calculan solos desde los datos) ---- */
    const categories = kind === "videos" && items.length ? D.nichosVideo : [];

    if (kind !== "videos") {
      items.forEach((item) => {
        item.cats.forEach((cat) => {
          if (categories.indexOf(cat) < 0) categories.push(cat);
        });
      });
    }

    /* ---- Tarjetas ---- */
    const categoryLabel = (item) => `<small>${item.cats.join(" · ")}</small>`;

    function videoCard(item, index) {
      return [
        `<button class="dz" data-v="${items.indexOf(item)}" style="--i:${index}">`,
        '<div class="empty" style="border:0;aspect-ratio:16/10;display:grid;place-content:center;font-size:2.4rem">▶</div>',
        `<div class="ov">${esc(item.t)}${categoryLabel(item)}</div>`,
        `</button>`,
      ].join("");
    }

    /* ---- Dibujar la galería según el filtro activo ---- */
    function renderGallery() {
      const visible = items.filter(
        (item) => activeFilter === "Todos" || item.cats.indexOf(activeFilter) > -1,
      );

      countBox.textContent = items.length
        ? "Selección destacada · " +
          visible.length +
          (activeFilter === "Todos" ? " trabajos" : " en " + activeFilter) +
          " (hay muchos más en Drive)"
        : "";

      if (!items.length) {
        gallery.innerHTML = [
          '<div class="empty"><h3>Muy pronto</h3>',
          "<p>Mientras tanto, mira todos los videos directamente en la carpeta de Drive.</p></div>",
        ].join("");
        return;
      }

      // Se limpia el carrusel anterior (si lo había) antes de dibujar de nuevo
      if (gallery._cover) {
        gallery._cover.destroy();
        gallery._cover = null;
      }

      if (kind === "videos") {
        gallery.className = "pgrid";
        gallery.innerHTML = visible.map(videoCard).join("");
      } else {
        gallery.className = "cover";
        gallery._cover = createCover3D(gallery, visible, (index) => showImage(visible, index));
      }
    }

    /* ---- Botones de filtro ---- */
    if (categories.length && filtersBox) {
      filtersBox.innerHTML = ["Todos"]
        .concat(categories)
        .map((cat) => {
          const total =
            cat === "Todos" ? items.length : items.filter((i) => i.cats.indexOf(cat) > -1).length;

          return `<button class="fbtn${cat === "Todos" ? " on" : ""}" data-c="${esc(cat)}">${esc(cat)}<em>${total}</em></button>`;
        })
        .join("");

      filtersBox.addEventListener("click", (e) => {
        const button = e.target.closest("[data-c]");
        if (!button) return;

        activeFilter = button.dataset.c;
        $$(".fbtn", filtersBox).forEach((b) => b.classList.toggle("on", b === button));
        renderGallery();
      });
    }

    renderGallery();

    /* ---- Visor de imágenes con flechas ---- */
    function showImage(list, index) {
      const total = list.length;
      const current = (index + total) % total;
      const item = list[current];

      openShell(item.t + "  (" + (current + 1) + "/" + total + ")", B + item.img);

      modalBody.className = "mbody img";
      modalBody.innerHTML = [
        `<img alt="${esc(item.t)}" src="${B + item.img}">`,
        '<button class="mnav pv" aria-label="Anterior">‹</button>',
        '<button class="mnav nx" aria-label="Siguiente">›</button>',
      ].join("");

      $(".pv", modalBody).onclick = () => showImage(list, current - 1);
      $(".nx", modalBody).onclick = () => showImage(list, current + 1);
      modalNavigate = (step) => showImage(list, current + step);
    }

    /* ---- Clic en un video: se abre en una ventana flotante de Drive ---- */
    gallery.addEventListener("click", (e) => {
      const card = e.target.closest(".dz");
      if (!card) return;

      const video = items[+card.dataset.v];

      openFrame(
        "https://drive.google.com/file/d/" + video.drive + "/preview",
        video.t,
        "https://drive.google.com/file/d/" + video.drive + "/view",
      );
    });

    /* ---- Botones "Abrir carpeta de Drive" ---- */
    $$("[data-drive]").forEach((button) => {
      button.addEventListener("click", () => openDrive(button.dataset.drive));
    });
  }
})();
