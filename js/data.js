/* ==========================================================
   CONFIGURACIÓN Y DATOS DEL PORTAFOLIO
   Edita SOLO este archivo para agregar proyectos, diseños,
   videos, estudios o cambiar tus datos de contacto.
   ========================================================== */
window.PF = {
  contact: {
    phone: "573173960713",
    phoneLabel: "317 396 0713",
    email: "davidsantiagomedina922@gmail.com",
    linkedin: "https://www.linkedin.com/in/david-medina-63662b1b3",
    instagram: "https://www.instagram.com/graphermediina",
    github: "https://github.com/S-TecDesing",
    githubUser: "S-TecDesing",
    facebook: "https://www.facebook.com/photographermediina",
    whatsappMsg: "Hola Santiago, vi tu portafolio y quiero cotizar un proyecto.",
  },

  /* ---- GOOGLE DRIVE ----
     1) Sube tus diseños / videos a una carpeta de Drive.
     2) Clic derecho > Compartir > "Cualquier persona con el enlace" (Lector).
     3) Copia el ID de la carpeta (lo que va después de /folders/ en la URL)
        y pégalo aquí abajo. Con el ID vacío, el botón muestra un aviso. */
  drive: {
    disenos: "1oWWa6iJegWhR8MCCJKnE6uDEmBa4JlTJ", // ← ID de la carpeta de Drive con tus diseños
    videos: "17c0YlXiaJZJDUC_NsP8pE2R7egnNWJ9Y", // ← ID de la carpeta de Drive con tus videos
  },

  /* ---- PROYECTOS DE DESARROLLO (se abren en ventana flotante) ---- */
  desarrollo: [
    {
      t: "Mis Servicos",
      d: "Se muestra los servicios que ofrezco, integrado con un sistema de notificaciones y automatización.",
      url: "https://s-tecdesing.github.io/Servicios/",
      tags: ["Framer", "UI/UX"],
    },
    {
      t: "Apartamentos",
      d: "Se muestra los apartamentos disponibles en la ciudad de Girardot con sus planos y dimenciones en manera 2D y 3D.",
      url: "https://s-tecdesing.github.io/Apartamento/",
      tags: ["HTML", "CSS, JS"],
    },
    {
      t: "NoticiasMinuto",
      d: "Los estudiantes reciben novedades de la universidad, integrado con un sistema de notificaciones.",
      url: "https://fulfilled-closet-408365.framer.app",
      tags: ["Framer", "UI/UX"],
    },
    {
      t: "PlanSEO",
      d: "Reportes Semanales y Mensuales de la pagina empresarial añadiendo atomatizaciones y mejoras.",
      url: "PaginasWeb/Seo/index.html",
      tags: ["WordPress", "UI/UX"],
    },
    {
      t: "Blog 4 de Julio",
      d: "Blogs para la pagina de Wonder Yachting, Mantener mejores y buenos numeros en WordPress.",
      url: "PaginasWeb/4Julio/index.html",
      tags: ["WordPress", "UI/UX"],
    },
    {
      t: "Blog Miami to Bahamas",
      d: "Blogs para la pagina de Wonder Yachting, Mantener mejores y buenos numeros en WordPress.",
      url: "PaginasWeb/Miami/index.html",
      tags: ["WordPress", "UI/UX"],
    },
    {
      t: "Blog Wonder Yachting",
      d: "Blogs para la pagina de Wonder Yachting, Mantener mejores y buenos numeros en WordPress.",
      url: "PaginasWeb/Yates/index.html",
      tags: ["WordPress", "UI/UX"],
    },
    {
      t: "Registro Uniminuto",
      d: "Los estudiantes y administrativos se registran en la universidad, integrado con un BSD.",
      url: "PaginasWeb/prueba_marco/index.html",
      tags: ["HTML, CSS Y JS", "MySQL"],
    },
    {
      t: "MYA Creators",
      d: "Agencia de arketing y publicidad, se realizo la pagina principal con video incluido.",
      url: "https://s-tecdesing.github.io/mya-creators-landing/",
      tags: ["HTML", "CSS"],
    },
    {
      t: "Turismo GT",
      d: "Historia y turismo de la ciudad de Girardot, Cundinamarca.",
      url: "PaginasWeb/TurismoGT/index.html",
      tags: ["HTML", "CSS"],
    },
    {
      t: "Formularios Empresariales",
      d: "Fomulario para la realizacion e automatizacion de procesos con IA para empresas.",
      url: "PaginasWeb/Formularios Erwin/index.html",
      tags: ["HTML, CSS Y JS", "Groq"],
    },
    {
      t: "Registros Notaría",
      d: "Sistema que visualiza y registra los formatos y los responsables de cada área.",
      url: "PaginasWeb/Proyecto Final Notaria/index.html",
      tags: ["JavaScript", "Chart.js"],
    },
    {
      t: "Google Chart · COVID-19",
      d: "Visualización de casos de COVID-19 a nivel Colombia, consumiendo datos de una API.",
      url: "PaginasWeb/Google Chart/index.html",
      tags: ["API", "Leaflet"],
    },

    {
      t: "Proyecto Dinámico",
      d: "Dinámicas para invertir y recreación de videos.",
      url: "https://s-tecdesing.github.io/Dinamicas/",
      tags: ["JavaScript", "Interactivo"],
    },
    {
      t: "Zuluaga y Zoto",
      d: "Sistema web con roles donde el cliente visualiza y contacta con la empresa (Scrum).",
      url: "https://s-tecdesing.github.io/Zuluaga.github.io/",
      tags: ["Scrum", "Roles"],
    },
    // Para agregar uno nuevo copia una línea y cambia los datos.
  ],

  /* ---- DISEÑOS ----
     img = imagen en calidad completa (modal) · thumb = miniatura ligera
     cats = nichos (el filtro los usa automáticamente) */
  disenos: [
    {
      t: "Camiseta Colombia · Tienda",
      img: "Imagenes/disenos/d1.webp",
      thumb: "Imagenes/disenos/d1-t.webp",
      cats: ["Publicidad", "Deportivo"],
      ratio: "4/5",
    },
    {
      t: "Constructoras Camapañas Publicitarias",
      img: "Imagenes/disenos/d16.webp",
      thumb: "Imagenes/disenos/d16-t.webp",
      cats: ["Publicidad", "Eventos"],
      ratio: "1/1",
    },
    {
      t: "Constructoras en tu lote · Publicidad",
      img: "Imagenes/disenos/d13.webp",
      thumb: "Imagenes/disenos/d13-t.webp",
      cats: ["Publicidad", "Eventos"],
      ratio: "1/1",
    },
    {
      t: "Constructoras Conoce De Nosotros · Publicidad",
      img: "Imagenes/disenos/d14.webp",
      thumb: "Imagenes/disenos/d14-t.webp",
      cats: ["Publicidad", "Eventos"],
      ratio: "1/1",
    },
    {
      t: "Constructoras Venta De Lotes · Publicidad",
      img: "Imagenes/disenos/d15.webp",
      thumb: "Imagenes/disenos/d15-t.webp",
      cats: ["Publicidad", "Eventos"],
      ratio: "1/1",
    },
    {
      t: "Constructoras Inversiones · Publicidad",
      img: "Imagenes/disenos/d17.webp",
      thumb: "Imagenes/disenos/d17-t.webp",
      cats: ["Publicidad", "Eventos"],
      ratio: "1/1",
    },
    {
      t: "Constructoras Oportunidad De Inversión · Publicidad",
      img: "Imagenes/disenos/d18.webp",
      thumb: "Imagenes/disenos/d18-t.webp",
      cats: ["Publicidad", "Eventos"],
      ratio: "1/1",
    },
    {
      t: "Constructoras Tu Casa",
      img: "Imagenes/disenos/d19.webp",
      thumb: "Imagenes/disenos/d19-t.webp",
      cats: ["Publicidad", "Eventos"],
      ratio: "1/1",
    },
    {
      t: "Club Deportivo · Publicidad",
      img: "Imagenes/disenos/d20.webp",
      thumb: "Imagenes/disenos/d20-t.webp",
      cats: ["Deportivo", "Eventos"],
      ratio: "1/1",
    },
    {
      t: "Constructoras Disfruta De Tu Hogar · Publicidad",
      img: "Imagenes/disenos/d12.webp",
      thumb: "Imagenes/disenos/d12-t.webp",
      cats: ["Publicidad", "Eventos"],
      ratio: "1/1",
    },
    {
      t: "Constructoras Dia De La Mujer",
      img: "Imagenes/disenos/d10.webp",
      thumb: "Imagenes/disenos/d10-t.webp",
      cats: ["Publicidad", "Eventos"],
      ratio: "1/1",
    },
    {
      t: "Empresa Cleaning",
      img: "Imagenes/disenos/d11.webp",
      thumb: "Imagenes/disenos/d11-t.webp",
      cats: ["Publicidad", "Eventos"],
      ratio: "1/1",
    },
    {
      t: "Campaña publicitaria META",
      img: "Imagenes/disenos/d9.webp",
      thumb: "Imagenes/disenos/d9-t.webp",
      cats: ["Publicidad", "Publicidad"],
      ratio: "4/5",
    },
    {
      t: "Caja exclusiva · Promoción",
      img: "Imagenes/disenos/d4.webp",
      thumb: "Imagenes/disenos/d4-t.webp",
      cats: ["Publicidad", "Deportivo"],
      ratio: "9/16",
    },
    {
      t: "Pieza deportiva · Fútbol",
      img: "Imagenes/disenos/d6.webp",
      thumb: "Imagenes/disenos/d6-t.webp",
      cats: ["Deportivo"],
      ratio: "3/4",
    },
    {
      t: "Batalla de Barberos · Evento",
      img: "Imagenes/disenos/d7.webp",
      thumb: "Imagenes/disenos/d7-t.webp",
      cats: ["Barbería", "Eventos"],
      ratio: "9/16",
    },
    {
      t: "Servicio Limpieza · Empresa",
      img: "Imagenes/disenos/d8.webp",
      thumb: "Imagenes/disenos/d8-t.webp",
      cats: ["Barbería", "Eventos"],
      ratio: "9/16",
    },
    // Nuevo diseño: sube la imagen a Imagenes/disenos/ y agrega una línea igual.
  ],

  /* ---- VIDEOS (opcional) ----
     Pega el ID de un archivo de Drive en "drive" para mostrarlo en la galería.
     { t:"Reel barbería", drive:"ID_DEL_ARCHIVO", cats:["Barbería"] } */
  videos: [
    {
      t: "Reel Salud",
      drive: "1iSVjmod3qc2X3yNnUvkQs5_AZ1CYKpmB",
      cats: ["Salud"],
    },
    {
      t: "Reel Barbería",
      drive: "1ZqXndqpDm4hjMvnXV0N80blJ0tLgJv8o",
      cats: ["Barbería"],
    },
    {
      t: "Reel Barbería 2",
      drive: "14cyUY-qKNOSH8gFj-kUtrBMEY3EeMiFd",
      cats: ["Barbería"],
    },
    {
      t: "Reel Ventas",
        drive: "1lN0lcT6k5Db68nUCIkC1tYy_xbVT6CXR",
      cats: ["Ventas"],
    },
    {
      t: "Reel Lotes",
        drive: "1vPLnJjnAsdoRxm9N663Flv6jcTmCZeSW", 
      cats: ["Lotes"],
    },
    {
      t: "Reel Entrevista",
        drive: "1tkqPr9IsIcOrFpJrmaoOfkzEzEmSHDdG",
      cats: ["Entrevista"],
    },
  ],
  nichosVideo: ["Barbería", "Lotes", "Salud", "Entrevista", "Ventas",],

  experiencia: [
    {
      r: "Desarrollador Web y Gestor de Plataformas Digitales",
      c: "Independiente / Profesional",
      f: "Ene 2026 – Jun 2026",
      tag: "dev",
      p: "Sitios y blogs corporativos en WordPress, maquetación HTML/JavaScript e integración con CRM (webhooks, campos ocultos, UTM). Mantenimiento en producción, caché y optimización de formularios.",
      logro:
        "Automaticé la captación de leads entre web y CRM, mejorando la trazabilidad comercial.",
    },
    {
      r: "Marketing Digital",
      c: "BarberKing",
      f: "Oct 2025 – Ene 2026",
      tag: "dis",
      p: "Cobertura de redes sociales, publicidad y gestión de contenidos digitales.",
    },
    {
      r: "Publicidad y Creación de Contenido",
      c: "Independiente",
      f: "Ene 2025 – Jun 2025",
      tag: "edi",
      p: "Piezas publicitarias y edición para redes sociales, con campañas orientadas a captar leads.",
    },
    {
      r: "Docente",
      c: "Divino Niño",
      f: "Feb 2024 – Abr 2024",
      tag: "otro",
      p: "Clases de matemáticas, política y ética de sexto a 11, planes de refuerzo y atención a padres de familia.",
    },
    {
      r: "Auxiliar de Soporte Técnico",
      c: "Independiente",
      f: "Jun 2023 – Feb 2024",
      tag: "dev",
      p: "Bases de datos (Excel, Access, Oracle), instalación de redes, soporte técnico, informes y logística de eventos.",
    },
    {
      r: "Analista de Datos",
      c: "Redes Eléctricas",
      f: "Jun 2022 – Oct 2022",
      tag: "dev",
      p: "Reportes de ventas e inventario diario con Excel, Power BI y otras herramientas.",
    },
    {
      r: "Atención al Cliente",
      c: "Club Militar Melgar",
      f: "Jul 2021 – Mar 2022",
      tag: "otro",
      p: "Atención de alta calidad a los comensales.",
    },
  ],

  formacion: [
    {
      t: "Ingeniería de Sistemas",
      s: "Corporación Universitaria Minuto de Dios · Girardot",
      y: "Cursando X semestre (último semestre)",
      main: true,
    },
    {
      t: "Técnico en Recursos Humanos",
      s: "SENA · Centro de la Tecnología y Productividad Empresarial",
      y: "2021",
    },
    { t: "Bachiller Académico", s: "Colegio Cooperativo · Girardot", y: "2021" },
  ],
  otros: [
    { i: "🚀", t: "Transformación Digital", s: "Uniminuto", h: "48 h", y: "2022" },
    { i: "📊", t: "Excel para el Análisis de Datos", s: "Uniminuto", h: "50 h", y: "2022" },
    {
      i: "☁️",
      t: "Business Transformation with Google Cloud",
      s: "Google Cloud",
      h: "42 h",
      y: "2022",
    },
    { i: "💡", t: "Mentalidad Emprendedora", s: "Tecnológico de Monterrey", h: "40 h", y: "2023" },
    {
      i: "🤝",
      t: "Voluntariado: sistemas para adultos mayores",
      s: "Uniminuto · Responsabilidad Social",
      h: "",
      y: "2025",
    },
  ],

  /* ---- HERRAMIENTAS (carrusel infinito) ---- */
  tools: {
    prog: [
      ["React", "devicon:react/react-original"],
      ["WordPress", "devicon:wordpress/wordpress-plain"],
      ["JavaScript", "devicon:javascript/javascript-original"],
      ["HTML5", "devicon:html5/html5-original"],
      ["CSS3", "devicon:css3/css3-original"],
      ["Node.js", "devicon:nodejs/nodejs-original"],
      ["VS Code", "devicon:vscode/vscode-original"],
      ["Git", "devicon:git/git-original"],
      ["GitHub", "devicon:github/github-original"],
      ["Python", "devicon:python/python-original"],
      ["Java", "devicon:java/java-original"],
      ["MongoDB", "devicon:mongodb/mongodb-original"],
      ["Firebase", "devicon:firebase/firebase-plain"],
      ["Figma", "devicon:figma/figma-original"],
      ["Framer", "simple:framer/ffffff"],
      ["Linux", "devicon:linux/linux-original"],
      ["npm", "devicon:npm/npm-original-wordmark"],
      ["Jira", "devicon:jira/jira-original"],
      ["Trello", "devicon:trello/trello-plain"],
      ["Power BI", "local:powerbi.svg"],
      ["Excel", "local:excel.svg"],
    ],
    edit: [
      ["Photoshop", "devicon:photoshop/photoshop-plain"],
      ["Illustrator", "devicon:illustrator/illustrator-plain"],
      ["Premiere Pro", "devicon:premierepro/premierepro-plain"],
      ["After Effects", "devicon:aftereffects/aftereffects-plain"],
      ["Canva", "devicon:canva/canva-original"],
      ["CapCut", "local:capcut.svg"],
      ["DaVinci Resolve", "simple:davinciresolve/ffffff"],
      ["PixelLab", "text:Pl"],
      ["FL Studio", "local:flstudio.svg"],
    ],
  },
};
