/*
  ==========================================================
  BODA TEMPLATE PREMIUM - CONFIGURACIÓN CENTRAL
  ==========================================================
  EDITA SOLO ESTE ARCHIVO para reutilizar la plantilla.

  DÓNDE PONER LOS ARCHIVOS MULTIMEDIA:

  1) Imagen principal del hero:
     /assets/hero.jpg

  2) Imagen secundaria para sección historia:
     /assets/story.jpg

  3) Imagen para sección dress code:
     /assets/dresscode.jpg

  4) Imágenes de galería:
     /img/foto1.jpg
     /img/foto2.jpg
     /img/foto3.jpg
     etc.

  5) Música de fondo:
     /music/song.mp3

  Puedes cambiar todas esas rutas en el bloque media.
*/

window.WEDDING_CONFIG = {
  branding: {
    siteTitle: "Invitación de Boda Premium",
    monogram: "A & D"
  },

  couple: {
    bride: "Andrea",
    groom: "Daniel",
    displayNames: "Andrea & Daniel"
  },

  intro: {
    overline: "Nos casamos",
    message: "Con mucha alegría queremos compartir contigo este día inolvidable."
  },

  hero: {
    kicker: "Con la bendición de Dios y de nuestras familias",
    phrase: "Queremos compartir contigo el día más especial de nuestras vidas."
  },

  countdown: {
    message: "Cada día nos acerca más a este momento tan esperado."
  },

  event: {
    // Formato recomendado: YYYY-MM-DDTHH:MM:SS
    date: "2026-10-18T17:00:00",
    readableDate: "Sábado 18 de octubre de 2026",
    readableHeroDate: "18 • Octubre • 2026"
  },

  story: {
    kicker: "Nuestra historia",
    title: "Un nuevo capítulo comienza",
    text: "Después de tantos momentos compartidos, queremos celebrar el amor, la complicidad y la alegría de comenzar una nueva etapa juntos."
  },

  eventIntroText: "Nos encantará contar con tu presencia en esta celebración tan especial.",

  events: [
    {
      badge: "Ceremonia",
      title: "Templo San José",
      datetime: "Sábado 18 de octubre de 2026 · 5:00 PM",
      address: "Av. Principal 123, Centro, Aguascalientes, México",
      description: "Acompáñanos a celebrar nuestra unión en una ceremonia llena de amor y gratitud.",
      mapsLink: "https://www.google.com/maps?q=Av.+Principal+123,+Centro,+Aguascalientes,+México",
      mapEmbedUrl: "https://www.google.com/maps?q=Av.+Principal+123,+Centro,+Aguascalientes,+México&output=embed",
      showMap: true,
      buttonLabel: "Ver ubicación"
    },
    {
      badge: "Recepción",
      title: "Jardín Las Camelias",
      datetime: "Sábado 18 de octubre de 2026 · 7:00 PM",
      address: "Blvd. de la Fiesta 456, Aguascalientes, México",
      description: "Después de la ceremonia, celebremos juntos con cena, brindis y una noche inolvidable.",
      mapsLink: "https://www.google.com/maps?q=Blvd.+de+la+Fiesta+456,+Aguascalientes,+México",
      mapEmbedUrl: "https://www.google.com/maps?q=Blvd.+de+la+Fiesta+456,+Aguascalientes,+México&output=embed",
      showMap: false,
      buttonLabel: "Abrir Google Maps"
    }
  ],

  timeline: [
    {
      time: "5:00 PM",
      title: "Ceremonia",
      description: "Comenzamos esta celebración con la ceremonia religiosa."
    },
    {
      time: "6:30 PM",
      title: "Sesión y traslado",
      description: "Momento para fotografías y traslado a la recepción."
    },
    {
      time: "7:00 PM",
      title: "Recepción",
      description: "Inicio de la recepción, cóctel de bienvenida y brindis."
    },
    {
      time: "9:00 PM",
      title: "Cena y fiesta",
      description: "Cena, baile y una noche para celebrar juntos."
    }
  ],

  dressCode: {
    kicker: "Dress code",
    title: "Código de vestimenta",
    text: "Formal elegante",
    note: "Agradecemos evitar tonos similares al blanco.",
    palette: ["#d8c2a4", "#b79a77", "#5b4634", "#23303d", "#9a7c57"]
  },

  gallery: {
    introText: "Un vistazo a los recuerdos que han marcado nuestra historia."
  },

  gifts: {
    introText: "Si deseas hacernos un obsequio, aquí encontrarás algunas opciones.",
    items: [
      {
        badge: "Mesa de regalos",
        title: "Liverpool",
        description: "Encuentra nuestra mesa de regalos en tienda o en línea.",
        buttonLabel: "Ver mesa",
        buttonUrl: "https://www.liverpool.com.mx"
      },
      {
        badge: "Transferencia",
        title: "Lluvia de sobres",
        description: "Tu cariño y buenos deseos son suficientes, pero si prefieres un detalle adicional, esta opción también nos hará muy felices.",
        buttonLabel: "Ver detalles",
        buttonUrl: "#"
      },
      {
        badge: "Viaje",
        title: "Luna de miel",
        description: "Puedes contribuir a nuestro viaje con el regalo que tú elijas.",
        buttonLabel: "Aportar",
        buttonUrl: "#"
      }
    ]
  },

  family: [
    {
      role: "Padres de la novia",
      name: "María López & Ricardo Hernández",
      copy: "Con amor y gratitud por su apoyo incondicional."
    },
    {
      role: "Padres del novio",
      name: "Patricia Ruiz & Alberto Gómez",
      copy: "Gracias por acompañarnos en cada paso de esta historia."
    },
    {
      role: "Padrinos",
      name: "Fernanda y Mauricio",
      copy: "Con cariño especial por compartir este momento con nosotros."
    }
  ],

  contact: {
    whatsappNumber: "524491234567",
    whatsappMessage: "Hola, quiero confirmar mi asistencia a su boda. ✨"
  },

  rsvp: {
    text: "Esta plantilla está preparada para integrar en el futuro un formulario RSVP conectado a WhatsApp, Google Sheets o backend propio."
  },

  footer: {
    text: "Gracias por acompañarnos en este momento tan importante."
  },

  media: {
    /*
      CAMBIA AQUÍ LAS RUTAS DE LAS IMÁGENES Y MÚSICA
    */
    heroImage: "assets/hero.jpg",
    storyImage: "assets/story.jpg",
    dressCodeImage: "assets/dresscode.jpg",
    music: "music/song.mp3",
    gallery: [
      "img/foto1.jpg",
      "img/foto2.jpg",
      "img/foto3.jpg",
      "img/foto4.jpg",
      "img/foto5.jpg",
      "img/foto6.jpg"
    ]
  },

  sections: {
    showStory: true,
    showTimeline: true,
    showDressCode: true,
    showGallery: true,
    showGifts: true,
    showFamily: true,
    showRsvpPlaceholder: true
  }
};
