import type { Lang } from './commands';

export interface Translations {
  metaTitle: string;
  nav: {
    features: string;
    commands: string;
    downloads: string;
    versions: string;
    support: string;
    downloadCta: string;
  };
  hero: {
    pill: string;
    titleStart: string;
    titleHighlight: string;
    titleEnd: string;
    subtitle: string;
    winBtn: string;
    winSub: string;
    andBtn: string;
    andSub: string;
    badges: string[];
  };
  simulator: {
    windowTitle: string;
    statusListening: (wakeWord: string) => string;
    statusProcessing: string;
    statusExecuted: string;
    engineTag: string;
    strictModeLabel: string;
    silentBadge: string;
    wakeWordLabel: string;
    wakeWordHint: string;
    wakeWordPlaceholder: string;
    tryChipsLabel: string;
    inputPlaceholderEs: (wakeWord: string) => string;
    inputPlaceholderEn: (wakeWord: string) => string;
    sendLabel: string;
    historyTitle: string;
    clearHistory: string;
    initialEntryCmd: (wakeWord: string) => string;
    initialEntryAction: string;
    initialEntryDetail: string;
    autoSwitchNotice: (targetLang: Lang) => string;
    genericAction: string;
    genericDetail: string;
  };
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: {
      whisper: {
        badge: string;
        title: string;
        desc: string;
        bullets: string[];
      };
      discord: {
        badge: string;
        title: string;
        desc: string;
        exampleNote: string;
        examples: string[];
      };
      mixer: {
        badge: string;
        title: string;
        desc: string;
        browsers: string;
      };
      bilingual: {
        badge: string;
        title: string;
        desc: string;
        esExample: string;
        enExample: string;
      };
      media: {
        badge: string;
        title: string;
        desc: string;
        chips: string[];
      };
      vocab: {
        badge: string;
        title: string;
        desc: string;
        fileTag: string;
      };
    };
    androidStrip: {
      badge: string;
      title: string;
      desc: string;
      pills: string[];
      cta: string;
    };
  };
  commandsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    wakeWordBanner: (wakeWord: string) => string;
    wakeWordSwitchLabel: string;
    searchPlaceholder: string;
    resultsCount: (n: number) => string;
    emptyState: string;
    tryInSim: string;
    copied: string;
    copy: string;
  };
  downloads: {
    eyebrow: string;
    title: string;
    subtitle: string;
    sourceLocalBadge: string;
    sourceRemoteBadge: string;
    versionLabel: string;
    sizeLabel: string;
    dateLabel: string;
    reqLabel: string;
    shaLabel: string;
    copySha: string;
    shaCopied: string;
    winCard: {
      badge: string;
      title: string;
      desc: string;
      downloadBtn: string;
      extBtn: string;
      stepsTitle: string;
      steps: { title: string; desc: string }[];
      smartScreenTitle: string;
      smartScreenDesc: string;
    };
    andCard: {
      badge: string;
      comingSoonTag: string;
      title: string;
      desc: string;
      downloadBtn: string;
      comingSoonBtn: string;
      comingSoonTitle: string;
      comingSoonDesc: string;
      highlights: string[];
      stepsTitle: string;
      steps: { title: string; desc: string }[];
    };
    extModal: {
      title: string;
      subtitle: string;
      close: string;
      browsers: {
        id: 'opera' | 'chrome' | 'edge' | 'firefox';
        name: string;
        url: string;
        folder: string;
        steps: string[];
      }[];
    };
  };
  roadmap: {
    eyebrow: string;
    title: string;
    subtitle: string;
    releasedLabel: string;
    upcomingLabel: string;
    currentTag: string;
    versions: {
      version: string;
      tag?: string;
      title: string;
      desc: string;
      current?: boolean;
    }[];
    upcoming: {
      title: string;
      desc: string;
      eta: string;
    }[];
  };
  support: {
    eyebrow: string;
    title: string;
    desc: string;
    philosophyPills: string[];
    donateBtn: string;
    copyBtn: string;
    copiedBtn: string;
    authorNote: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { q: string; a: string }[];
  };
  footer: {
    tagline: string;
    copyright: string;
    quickDownloads: string;
    winLink: string;
    andLink: string;
    navigation: string;
    supportTitle: string;
    supportLink: string;
  };
}

export const TRANSLATIONS: Record<Lang, Translations> = {
  es: {
    metaTitle: 'BarquinVozControl Pro (BVC Pro) — Control por voz 100% offline para Windows 11',
    nav: {
      features: 'Funciones',
      commands: 'Comandos',
      downloads: 'Descargas',
      versions: 'Versiones',
      support: 'Oferta',
      downloadCta: 'Descargar',
    },
    hero: {
      pill: 'BVC Pro v1.6.1 Windows 11 · Prueba gratis 72 h · CUDA + Vulkan',
      titleStart: 'Controla tu PC gaming con la voz. ',
      titleHighlight: '100% offline',
      titleEnd: ', instantáneo y en silencio.',
      subtitle:
        'BarquinVozControl Pro (BVC Pro) es el asistente de control por voz privado creado por Barquin. Aceleración automática en GPU NVIDIA (CUDA) y AMD/Intel (Vulkan), 553 formas de comandos verificadas (ES + EN), palabra clave personalizable (ej. «Jarvis») y 72 horas de prueba gratuita completa (luego 2,99 €/mes).',
      winBtn: 'Descargar BVC Pro (Windows 11)',
      winSub: 'v1.6.1 Pro · Prueba gratis 72 h · 129,8 MB',
      andBtn: 'Android APK · Próximamente',
      andSub: 'Llegará pronto · Aún necesita pulirse',
      badges: [
        '100% Offline',
        'Prueba gratis 72 h',
        'GPU CUDA + Vulkan',
        '553 Comandos ES/EN',
        'Nombre personalizable',
        'Discord Stream On',
      ],
    },
    simulator: {
      windowTitle: 'BarquinVozControl Pro v1.6.1',
      statusListening: (wakeWord) => `Escuchando «${wakeWord}»`,
      statusProcessing: 'Transcribiendo en GPU CUDA…',
      statusExecuted: 'Comando ejecutado',
      engineTag: 'Whisper large-v3-turbo · CUDA float16',
      strictModeLabel: 'Modo estricto',
      silentBadge: 'Sin TTS · Silencioso',
      wakeWordLabel: 'Palabra clave',
      wakeWordHint: '«Jarvis» es solo un ejemplo — puedes cambiarle el nombre a tu gusto:',
      wakeWordPlaceholder: 'Tu nombre…',
      tryChipsLabel: 'Prueba un comando de ejemplo:',
      inputPlaceholderEs: (wakeWord) => `Ej.: ${wakeWord}, pon Discord al 40`,
      inputPlaceholderEn: (wakeWord) => `e.g. ${wakeWord}, open YouTube`,
      sendLabel: 'Simular',
      historyTitle: 'Historial en vivo',
      clearHistory: 'Limpiar',
      initialEntryCmd: (wakeWord) => `${wakeWord}, stream on Aniimo`,
      initialEntryAction: 'Discord Live -> Aniimo (Overlay filtrado)',
      initialEntryDetail: 'Directo iniciado · Foco devuelto al juego en 0,16 s',
      autoSwitchNotice: (targetLang) =>
        targetLang === 'en'
          ? 'Perfil cambiado al instante a English (0 s de recarga)'
          : 'Perfil cambiado al instante a Español (0 s de recarga)',
      genericAction: 'Acción local interpretada por BVC',
      genericDetail: 'Procesado 100% offline · Ningún audio salió del PC',
    },
    features: {
      eyebrow: 'CAPACIDADES REALES EN WINDOWS 11 (v1.6.1 PRO)',
      title: 'Diseñado para jugar, streamear y trabajar sin soltar el teclado',
      subtitle:
        'Cada función está pensada para responder en milisegundos, respetar tu privacidad y adaptarse a tu forma natural de hablar.',
      cards: {
        whisper: {
          badge: 'MOTOR LOCAL CUDA + VULKAN',
          title: 'Whisper GPU automático (NVIDIA, AMD e Intel) adaptado al andaluz',
          desc: 'Aceleración automática en GPU NVIDIA (CUDA < 0,25 s), AMD RDNA2+ / Intel Arc (whisper.cpp Vulkan ~0,3 s) y respaldo automático a CPU (int8) con filtro anti-ruido y nivelación AGC. Adaptado al castellano del sur de España (seseo, ceceo y -s aspirada).',
          bullets: [
            'Ningún audio sale jamás de tu equipo',
            'Normalizador fonético andaluz integrado',
            'Sin respuestas habladas (cero TTS molesto)',
          ],
        },
        discord: {
          badge: 'DISCORD AUTOMÁTICO',
          title: 'Retransmisión con «stream on» sin perder foco',
          desc: 'Inicia, cambia o corta directos en tu canal de voz activo con cualquier juego, app o monitor. Filtra automáticamente el Overlay de Discord y devuelve el foco a tu juego.',
          exampleNote: 'Usando tu palabra clave elegida (ej. «Jarvis»):',
          examples: [
            'stream on Aniimo',
            'stream on Opera',
            'stream on pantalla 2',
            'stream off',
          ],
        },
        mixer: {
          badge: 'AUDIO INTELIGENTE',
          title: 'Mezclador Windows 11 (±35%) y volumen por pestaña',
          desc: 'Sube o baja el volumen de cualquier app en pasos de 35%, fija un porcentaje exacto («pon Discord al 40») o silencia apps y pestañas independientes.',
          browsers: 'Extensión multinavegador: Opera · Chrome · Edge · Firefox',
        },
        bilingual: {
          badge: '0 s DE RECARGA',
          title: 'Modo bilingüe estricto Español / English',
          desc: 'Selector instantáneo en la cabecera de la app. Cada idioma desactiva por completo los comandos del idioma opuesto para eliminar falsos positivos.',
          esExample: '«abre YouTube» · «cierra Opera»',
          enExample: '«open YouTube» · «close Opera»',
        },
        media: {
          badge: 'MULTIMEDIA, YOUTUBE & CLIPS',
          title: 'WinRT GSMTC, control fino de vídeo y gestión masiva',
          desc: 'Controla Spotify y YouTube de forma nativa, busca según la pestaña activa, cambia velocidad (1.5x), adelanta 30 s, activa subtítulos, limpia pestañas en lote y guarda clips o capturas.',
          chips: [
            'Spotify / YouTube WinRT',
            'Cierra pestañas de Amazon',
            'Silencia todo menos YouTube',
            'Guarda clip Alt+F10 / OBS',
          ],
        },
        vocab: {
          badge: 'NOMBRE Y APRENDIZAJE LOCAL',
          title: 'Palabra clave a tu gusto, apps y vocabulario adaptativo',
          desc: 'Cambia libremente el nombre o palabra clave de activación («Jarvis» es solo el ejemplo por defecto), abre/cierra apps, juegos de Steam o carpetas, salta entre ventanas y enseña pronunciaciones propias en local.',
          fileTag: 'learned_vocab.json · 100% en tu PC',
        },
      },
      androidStrip: {
        badge: 'PRÓXIMAMENTE · COMPAÑERO MÓVIL ANDROID',
        title: 'BarquinVozControl también llegará a Android 8.0+',
        desc: 'Reconocimiento de voz nativo es-ES con normalizador fonético andaluz y palabra clave personalizable (ej. «Jarvis» o el nombre que tú elijas). Abre cualquier app instalada, busca o reproduce en YouTube, Spotify, Google, Maps, Amazon y Wikipedia, controla volumen y reproducción, enciende la linterna, abre Wi-Fi/Bluetooth/Ajustes/Alarmas y enseña tus propios alias. Aún necesita pulirse antes de abrir la descarga.',
        pills: [
          'Android 8.0+',
          'Normalizador andaluz',
          'Palabra clave editable (ej. «Jarvis»)',
          'Linterna · Wi-Fi · Alarmas',
          'Alias personalizados',
        ],
        cta: 'Ver estado de Android',
      },
    },
    commandsSection: {
      eyebrow: 'EXPLORADOR DE COMANDOS',
      title: 'Habla con naturalidad, BVC ejecuta al instante',
      subtitle:
        'Filtra por categoría o busca cualquier comando. Pulsa «Probar» para verlo ejecutarse en el simulador en vivo.',
      wakeWordBanner: (wakeWord) =>
        `Nota: «${wakeWord}» es solo un ejemplo. En BVC puedes cambiar el nombre o palabra clave de activación al que prefieras.`,
      wakeWordSwitchLabel: 'Ver ejemplos con:',
      searchPlaceholder: 'Buscar comando… (ej. Discord, Spotify, Amazon, linterna, 40)',
      resultsCount: (n) => `${n} ${n === 1 ? 'comando' : 'comandos'}`,
      emptyState: 'No hay comandos que coincidan con tu búsqueda. Prueba con «Discord», «volumen» o «YouTube».',
      tryInSim: 'Probar',
      copied: 'Copiado',
      copy: 'Copiar',
    },
    downloads: {
      eyebrow: 'CENTRO DE DESCARGAS',
      title: 'Descarga BarquinVozControl Pro y pruébalo 72 horas gratis',
      subtitle:
        'Prueba completa durante 72 horas sin tarjeta previa y sin anuncios. Tras el periodo de prueba puedes activar tu suscripción (2,99 €/mes) desde la propia app.',
      sourceLocalBadge: 'Descarga directa local activa',
      sourceRemoteBadge: 'Servidor de releases en producción',
      versionLabel: 'Versión',
      sizeLabel: 'Peso',
      dateLabel: 'Fecha',
      reqLabel: 'Requisitos',
      shaLabel: 'Hash SHA-256',
      copySha: 'Copiar SHA-256',
      shaCopied: 'SHA-256 copiado',
      winCard: {
        badge: 'WINDOWS 11 · BVC PRO (72 H GRATIS)',
        title: 'BarquinVozControl Pro para Windows 11 (x64)',
        desc: 'Paquete portable todo-en-uno con motor Whisper CUDA/CPU, Discord Stream On, mezclador ±35% y extensión multinavegador. Incluye 72 horas de prueba gratuita completa; después 2,99 €/mes.',
        downloadBtn: 'Descargar BVC Pro — Prueba 72 h (.zip)',
        extBtn: 'Extensión multinavegador (Opera / Chrome / Edge / Firefox)',
        stepsTitle: 'Instalación rápida en 3 pasos',
        steps: [
          {
            title: 'Descomprime el ZIP',
            desc: 'Extrae la carpeta donde prefieras (por ejemplo, C:\\BarquinVozControlPro). No necesita Python.',
          },
          {
            title: 'Ejecuta BarquinVozControlPro.exe',
            desc: 'Incluye 72 horas de prueba gratuita completa. Después podrás activar tu clave de suscripción (2,99 €/mes) en la pestaña «Suscripción».',
          },
          {
            title: 'Personaliza tu palabra clave y autoarranque (opcional)',
            desc: 'Elige tu nombre en Configuración («Jarvis» viene como ejemplo). Tus ajustes, modelos y licencia se guardan en %LOCALAPPDATA%\\BarquinVozControlPro al actualizar.',
          },
        ],
        smartScreenTitle: 'Nota sobre el aviso de Windows SmartScreen',
        smartScreenDesc:
          'Al ser software independiente sin certificado comercial EV de pago, Windows puede mostrar «Windows protegió su PC» la primera vez. Pulsa «Más información» -> «Ejecutar de todas formas» y verifica si deseas el hash SHA-256 de arriba.',
      },
      andCard: {
        badge: 'MÓVIL · ANDROID APK',
        comingSoonTag: 'PRÓXIMAMENTE',
        title: 'BVC para Android (APK)',
        desc: 'Asistente ligero (~4,54 MB) con palabra clave personalizable (ej. «Jarvis»), normalizador fonético andaluz, control multimedia, linterna, ajustes y alias locales.',
        downloadBtn: 'Descargar APK Android (v1.0.1)',
        comingSoonBtn: 'Descarga anulada temporalmente · Llegará pronto',
        comingSoonTitle: 'Llegará pronto — aún necesita pulirse',
        comingSoonDesc:
          'La versión de Android está en fase final de ajustes y pruebas. Hemos pausado temporalmente la descarga pública para pulirla bien y ofrecerte una experiencia estable desde el primer día.',
        highlights: [
          'Voz nativa es-ES con soporte de acento andaluz',
          'YouTube, Spotify, Google, Maps, Amazon y Wikipedia',
          'Linterna, volumen, reproducción, Wi-Fi, Bluetooth y Alarmas',
        ],
        stepsTitle: 'Instalación rápida en 3 pasos',
        steps: [
          {
            title: 'Descarga el archivo APK',
            desc: 'Toca el botón de descarga desde tu móvil Android 8.0 o superior.',
          },
          {
            title: 'Activa orígenes desconocidos',
            desc: 'Si Android lo solicita, concede permiso «Instalar aplicaciones desconocidas» a tu navegador o gestor de archivos.',
          },
          {
            title: 'Instala y elige tu palabra clave',
            desc: 'Acepta el permiso de micrófono, usa «Jarvis» como ejemplo o cámbiale el nombre al que tú prefieras en ajustes.',
          },
        ],
      },
      extModal: {
        title: 'Extensión multinavegador de BVC',
        subtitle:
          'Activa volumen independiente por pestaña, cierre masivo por dominio y silencio selectivo en menos de 20 segundos.',
        close: 'Cerrar',
        browsers: [
          {
            id: 'opera',
            name: 'Opera / Opera GX',
            url: 'opera://extensions',
            folder: 'opera_extension (o browser_extensions/chromium)',
            steps: [
              'Abre Opera y entra en opera://extensions en la barra de direcciones.',
              'Activa «Modo de desarrollador» en la esquina superior derecha.',
              'Pulsa «Cargar descomprimida» y selecciona la carpeta opera_extension dentro de tu carpeta de BVC.',
            ],
          },
          {
            id: 'chrome',
            name: 'Google Chrome',
            url: 'chrome://extensions',
            folder: 'browser_extensions/chromium',
            steps: [
              'Abre Chrome y visita chrome://extensions.',
              'Activa «Modo de desarrollador» arriba a la derecha.',
              'Haz clic en «Cargar descomprimida» y elige la subcarpeta browser_extensions/chromium de BVC.',
            ],
          },
          {
            id: 'edge',
            name: 'Microsoft Edge',
            url: 'edge://extensions',
            folder: 'browser_extensions/chromium',
            steps: [
              'Abre Edge y ve a edge://extensions.',
              'Activa «Modo de desarrollador» en el panel izquierdo.',
              'Pulsa «Cargar desempaquetada» y selecciona browser_extensions/chromium dentro de BVC.',
            ],
          },
          {
            id: 'firefox',
            name: 'Mozilla Firefox',
            url: 'about:debugging#/runtime/this-firefox',
            folder: 'browser_extensions/firefox',
            steps: [
              'Abre Firefox y escribe about:debugging#/runtime/this-firefox.',
              'Pulsa «Cargar complemento temporal…».',
              'Selecciona el archivo manifest.json dentro de browser_extensions/firefox en tu carpeta de BVC.',
            ],
          },
        ],
      },
    },
    roadmap: {
      eyebrow: 'EVOLUCIÓN Y HOJA DE RUTA',
      title: 'Desarrollo constante, transparente e independiente',
      subtitle:
        'Desde los cimientos offline en v1.0.0 hasta la latencia sub-200 ms con modo bilingüe estricto y Android.',
      releasedLabel: 'Historial de versiones',
      upcomingLabel: 'Próximas novedades previstas',
      currentTag: 'ACTUAL',
      versions: [
        {
          version: 'v1.0.0',
          title: 'Fundación 100% offline para Windows 11',
          desc: 'Primer motor local sin nube ni TTS para abrir aplicaciones, carpetas, discos y ejecutar comandos básicos con palabra clave personalizable (ej. «Jarvis»).',
        },
        {
          version: 'v1.1.0',
          title: 'Aceleración GPU NVIDIA CUDA (< 0,2 s)',
          desc: 'Integración de Whisper large-v3-turbo en float16 con respaldo automático a CPU (int8), filtro anti-ruido y nivelación AGC.',
        },
        {
          version: 'v1.2.0',
          title: 'Mezclador de volumen ±35% y WinRT GSMTC',
          desc: 'Control independiente del Mezclador de Windows 11, primera extensión para pestañas de Opera y control multimedia nativo para Spotify y YouTube.',
        },
        {
          version: 'v1.3.0',
          title: 'Acento andaluz y vocabulario adaptativo local',
          desc: 'Normalizador fonético para seseo, ceceo y -s aspirada junto al aprendizaje de pronunciaciones propias en learned_vocab.json.',
        },
        {
          version: 'v1.4.0',
          title: 'Discord «stream on», clips y multinavegador',
          desc: 'Retransmisión automática en Discord filtrando el Overlay, guardado de clips (Alt+F10 / Xbox / OBS), gestión masiva de pestañas y soporte Opera/Chrome/Edge/Firefox.',
        },
        {
          version: 'v1.5.0',
          title: 'Modo bilingüe estricto ES / EN y edición BVC Pro',
          desc: 'Cambio instantáneo de idioma en 0 s bloqueando comandos cruzados, retorno de foco perfeccionado para juegos y lanzamiento de BVC Pro con 72 h de prueba gratuita.',
        },
        {
          version: 'v1.6.1',
          title: 'GPU automática NVIDIA CUDA + AMD/Intel Vulkan y 553 comandos',
          desc: 'Motor whisper.cpp Vulkan automático para GPUs AMD RDNA2+ e Intel Arc (~0,3 s), CUDA bajo demanda (< 0,25 s), catálogo ampliado con 39 grupos y 553 formas verificadas (409 ES + 144 EN) y mejoras de estabilidad en v1.6.1.',
          current: true,
        },
      ],
      upcoming: [
        {
          title: 'Rutinas y macros por voz',
          desc: 'Encadena múltiples acciones con una sola frase, como «Jarvis, modo juego» (usando la palabra clave que prefieras) para abrir Discord, ajustar volúmenes y lanzar tu partida.',
          eta: 'En diseño',
        },
        {
          title: 'Mini-HUD flotante para juegos',
          desc: 'Indicador ultra-ligero y discreto sobre pantalla completa para confirmar comandos sin sacar los ojos de la partida.',
          eta: 'Planificado',
        },
        {
          title: 'Puente Wi-Fi local PC ↔ Android',
          desc: 'Controla tu PC Windows 11 desde el micrófono de tu Android por red local (LAN), sin servidores externos ni nube.',
          eta: 'Planificado',
        },
        {
          title: 'Instalador .exe con actualizador automático',
          desc: 'Instalación asistida en un clic y comprobación automática de nuevas versiones verificadas con SHA-256.',
          eta: 'Planificado',
        },
      ],
    },
    support: {
      eyebrow: 'APOYA EL PROYECTO',
      title: 'Software independiente y sin anuncios, creado por Barquin',
      desc: 'BarquinVozControl Pro es un proyecto 100% independiente, privado y sin anuncios. Además de la suscripción de 2,99 €/mes tras las 72 horas de prueba gratuita, si quieres dar un impulso extra al desarrollo de nuevas funciones (rutinas, mini-HUD, app Android y puente Wi-Fi), puedes invitarme a un café por PayPal.',
      philosophyPills: ['Prueba gratis 72 h', 'Solo 2,99 €/mes', 'Sin anuncios', '100% independiente'],
      donateBtn: 'Donar con PayPal',
      copyBtn: 'Copiar enlace',
      copiedBtn: '¡Enlace copiado!',
      authorNote: 'Toda aportación extra es voluntaria y va directa al desarrollo continuo de BarquinVozControl Pro.',
    },
    faq: {
      eyebrow: 'PREGUNTAS FRECUENTES',
      title: 'Resolvemos tus dudas antes de instalar',
      subtitle: 'Todo lo que necesitas saber sobre la prueba de 72 h, privacidad, rendimiento, acento andaluz e instalación.',
      items: [
        {
          q: '¿Cómo funciona la prueba gratuita de 72 horas y la suscripción Pro?',
          a: 'Puedes descargar BarquinVozControl Pro directamente sin introducir tarjeta ni crear cuenta y disfrutar de 72 horas de prueba gratuita con todas las funciones desbloqueadas. Cuando termine la prueba, si quieres seguir usándolo, puedes activar tu clave de suscripción (2,99 €/mes) desde la pestaña «Suscripción» dentro de la propia app. Tus ajustes, modelos Whisper y licencia se conservan en %LOCALAPPDATA%\\BarquinVozControlPro al actualizar.',
        },
        {
          q: '¿Tengo que llamarlo «Jarvis» o puedo cambiarle el nombre?',
          a: 'Puedes ponerle el nombre o palabra clave que quieras. «Jarvis» aparece en la web y viene de inicio únicamente como ejemplo por defecto. Tanto en Windows 11 como en Android puedes cambiar la palabra clave de activación en Configuración (por ejemplo «Barquin», «Asistente», «Nova», «PC» o cualquier nombre propio).',
        },
        {
          q: '¿De verdad es 100% offline y privado? ¿Sale algún audio de mi PC?',
          a: 'Sí, al 100%. Todo el reconocimiento de voz se ejecuta localmente en tu propio ordenador mediante Whisper (CUDA o CPU) y las reglas locales de BVC. Ninguna grabación se envía a servidores externos, no hay cuentas de usuario, no hay telemetría ni respuestas habladas (TTS). La única conexión opcional ocurre la primera vez para descargar el modelo Whisper a tu carpeta local.',
        },
        {
          q: '¿Necesito una tarjeta gráfica NVIDIA o funciona con AMD, Intel y CPU?',
          a: 'Funciona en prácticamente cualquier PC con Windows 11. Desde v1.6.0, BVC Pro detecta automáticamente tu hardware: GPU NVIDIA (CUDA < 0,25 s, descarga automática la 1.ª vez), GPU AMD RDNA2+ o Intel Arc (motor whisper.cpp Vulkan ~0,3 s) y respaldo automático en CPU (int8) con filtro anti-ruido y nivelación AGC.',
        },
        {
          q: '¿Cómo funciona la adaptación al acento andaluz?',
          a: 'BVC incluye un normalizador fonético pensado específicamente para los rasgos del castellano del sur de España (seseo, ceceo y -s aspirada), evitando que expresiones cotidianas fallen al transcribirse. Además, puedes guardar tus propias pronunciaciones o nombres de juegos y apps en learned_vocab.json para mejorar la precisión aún más.',
        },
        {
          q: '¿Cómo cargo la extensión multinavegador para el volumen por pestaña?',
          a: 'Dentro de la carpeta descomprimida de BVC encontrarás las carpetas opera_extension y browser_extensions. Solo tienes que abrir el panel de extensiones de Opera, Chrome, Edge o Firefox, activar el modo desarrollador y cargar la carpeta descomprimida en menos de 20 segundos. Tienes la guía paso a paso en el botón del Centro de Descargas.',
        },
        {
          q: '¿Por qué aparece el aviso de Windows SmartScreen al ejecutar BarquinVozControlPro.exe?',
          a: 'Windows SmartScreen muestra una advertencia preventiva ante cualquier ejecutable independiente que no esté firmado con un certificado corporativo EV (de pago anual elevado). Es totalmente normal en software indie. Puedes comprobar que el archivo es auténtico verificando su hash SHA-256 y luego pulsar «Más información» -> «Ejecutar de todas formas».',
        },
        {
          q: '¿Cómo instalo el APK de BarquinVozControl en Android?',
          a: 'Descarga BarquinVozControl-v1.0.1-Android.apk (~4,54 MB) en cualquier teléfono con Android 8.0 o superior. Al abrir el archivo, Android te pedirá habilitar «Instalar aplicaciones desconocidas» para tu navegador o gestor de archivos. Una vez instalado, otorga el permiso de micrófono y empieza a usar tu palabra clave (por ejemplo «Jarvis» o el nombre que elijas) para abrir apps, búsquedas, linterna y ajustes.',
        },
      ],
    },
    footer: {
      tagline: 'Asistente de control por voz 100% offline para Windows 11 y Android.',
      copyright: '© 2026 BarquinVozControl (BVC) · Creado por Barquin',
      quickDownloads: 'Descargas rápidas',
      winLink: 'Windows 11 x64 — BVC Pro (v1.6.1)',
      andLink: 'Android APK (Próximamente)',
      navigation: 'Navegación',
      supportTitle: 'Apoyar el proyecto',
      supportLink: 'Donar vía PayPal',
    },
  },

  en: {
    metaTitle: 'BarquinVozControl Pro (BVC Pro) — 100% Offline Voice Control for Windows 11',
    nav: {
      features: 'Features',
      commands: 'Commands',
      downloads: 'Downloads',
      versions: 'Versions',
      support: 'Launch Offer',
      downloadCta: 'Download',
    },
    hero: {
      pill: 'BVC Pro v1.6.1 Windows 11 · 72h Free Trial · CUDA + Vulkan',
      titleStart: 'Control your gaming PC by voice. ',
      titleHighlight: '100% offline',
      titleEnd: ', instant, and silent.',
      subtitle:
        'BarquinVozControl Pro (BVC Pro) is the private voice control assistant created by Barquin. Automatic GPU acceleration on NVIDIA (CUDA) and AMD/Intel (Vulkan), 553 verified command forms (ES + EN), customizable wake word (e.g. "Jarvis"), and a full 72-hour free trial (then €2.99/month).',
      winBtn: 'Download BVC Pro (Windows 11)',
      winSub: 'v1.6.1 Pro · 72h Free Trial · 129.8 MB',
      andBtn: 'Android APK · Coming Soon',
      andSub: 'Arriving soon · Still being polished',
      badges: [
        '100% Offline',
        '72h Free Trial',
        'CUDA + Vulkan GPU',
        '553 ES/EN Commands',
        'Custom Wake Word',
        'Discord Stream On',
      ],
    },
    simulator: {
      windowTitle: 'BarquinVozControl Pro v1.6.1',
      statusListening: (wakeWord) => `Listening for "${wakeWord}"`,
      statusProcessing: 'Transcribing on GPU CUDA…',
      statusExecuted: 'Command executed',
      engineTag: 'Whisper large-v3-turbo · CUDA float16',
      strictModeLabel: 'Strict mode',
      silentBadge: 'No TTS · Silent',
      wakeWordLabel: 'Wake word',
      wakeWordHint: '"Jarvis" is just an example — rename it to whatever you want:',
      wakeWordPlaceholder: 'Your name…',
      tryChipsLabel: 'Try an example command:',
      inputPlaceholderEs: (wakeWord) => `Ej.: ${wakeWord}, pon Discord al 40`,
      inputPlaceholderEn: (wakeWord) => `e.g. ${wakeWord}, open YouTube`,
      sendLabel: 'Simulate',
      historyTitle: 'Live History',
      clearHistory: 'Clear',
      initialEntryCmd: (wakeWord) => `${wakeWord}, stream on Aniimo`,
      initialEntryAction: 'Discord Live -> Aniimo (Overlay filtered)',
      initialEntryDetail: 'Stream live · Game focus restored in 0.16 s',
      autoSwitchNotice: (targetLang) =>
        targetLang === 'en'
          ? 'Profile switched instantly to English (0 s reload)'
          : 'Profile switched instantly to Español (0 s reload)',
      genericAction: 'Local action parsed by BVC',
      genericDetail: 'Processed 100% offline · No audio left your PC',
    },
    features: {
      eyebrow: 'REAL WINDOWS 11 CAPABILITIES (v1.6.1 PRO)',
      title: 'Built for gaming, streaming, and productivity hands-free',
      subtitle:
        'Every feature is engineered for sub-second latency, complete local privacy, and natural everyday speech.',
      cards: {
        whisper: {
          badge: 'LOCAL CUDA + VULKAN ENGINE',
          title: 'Automatic Whisper GPU (NVIDIA, AMD & Intel) tuned for Southern Spanish',
          desc: 'Automatic GPU acceleration on NVIDIA (CUDA < 0.25 s), AMD RDNA2+ / Intel Arc (whisper.cpp Vulkan ~0.3 s), and automatic CPU fallback (int8) with noise reduction and AGC leveling. Tuned for Andalusian Spanish phonetics (seseo, ceceo, aspirated -s).',
          bullets: [
            'No audio ever leaves your computer',
            'Built-in Andalusian phonetic normalizer',
            'Silent execution (zero annoying TTS)',
          ],
        },
        discord: {
          badge: 'AUTOMATIC DISCORD',
          title: 'Hands-free "stream on" without losing focus',
          desc: 'Start, switch, or stop live streams in your active voice channel for any game, app, or monitor. Automatically filters out Discord Overlay and returns focus to your game.',
          exampleNote: 'Using your chosen wake word (e.g. "Jarvis"):',
          examples: [
            'stream on Aniimo',
            'stream on Opera',
            'stream on pantalla 2',
            'stream off',
          ],
        },
        mixer: {
          badge: 'SMART AUDIO',
          title: 'Windows 11 Mixer (±35%) & Per-Tab Browser Volume',
          desc: 'Raise or lower any app in 35% increments, set exact volume percentages ("set Discord to 40"), or mute individual apps and browser tabs.',
          browsers: 'Multi-browser extension: Opera · Chrome · Edge · Firefox',
        },
        bilingual: {
          badge: '0 s RELOAD',
          title: 'Strict Bilingual Español / English Mode',
          desc: 'Instant header toggle with zero reload time. Each language completely disables commands from the opposite language to prevent accidental triggers.',
          esExample: '"abre YouTube" · "cierra Opera"',
          enExample: '"open YouTube" · "close Opera"',
        },
        media: {
          badge: 'MEDIA, YOUTUBE & CLIPS',
          title: 'WinRT GSMTC, Fine Video Control & Bulk Tabs',
          desc: 'Native Spotify and YouTube playback, context-aware search, speed control (1.5x), 30 s skip, captions toggle, bulk domain tab closing, and instant replay clips or screenshots.',
          chips: [
            'Spotify / YouTube WinRT',
            'Close all Amazon tabs',
            'Mute all except YouTube',
            'Save clip Alt+F10 / OBS',
          ],
        },
        vocab: {
          badge: 'CUSTOM NAME & LOCAL LEARNING',
          title: 'Custom Wake Word, Apps & Local Adaptive Vocabulary',
          desc: 'Rename the assistant wake word freely ("Jarvis" is just the default example), open/close any program, Steam game, or folder, switch windows, and teach custom pronunciations locally.',
          fileTag: 'learned_vocab.json · 100% on-device',
        },
      },
      androidStrip: {
        badge: 'COMING SOON · ANDROID MOBILE COMPANION',
        title: 'BarquinVozControl is coming to Android 8.0+ too',
        desc: 'Native es-ES speech recognition with Andalusian phonetic normalization and customizable wake word (e.g. "Jarvis" or any name you like). Launch any installed app, search or play on YouTube, Spotify, Google, Maps, Amazon & Wikipedia, control volume & playback, toggle flashlight, open Wi-Fi/Bluetooth/Settings/Alarms, and teach custom aliases. Still being polished before public download.',
        pills: [
          'Android 8.0+',
          'Andalusian Normalizer',
          'Editable Wake Word (e.g. "Jarvis")',
          'Flashlight · Wi-Fi · Alarms',
          'Custom Aliases',
        ],
        cta: 'Check Android status',
      },
    },
    commandsSection: {
      eyebrow: 'COMMAND EXPLORER',
      title: 'Speak naturally, BVC acts immediately',
      subtitle:
        'Browse by category or search any command. Click "Try" to watch it run live in the interactive simulator.',
      wakeWordBanner: (wakeWord) =>
        `Note: "${wakeWord}" is just an example. In BVC you can rename the assistant or wake word to anything you want.`,
      wakeWordSwitchLabel: 'Preview with:',
      searchPlaceholder: 'Search commands… (e.g. Discord, Spotify, Amazon, flashlight, 40)',
      resultsCount: (n) => `${n} ${n === 1 ? 'command' : 'commands'}`,
      emptyState: 'No commands matched your search. Try "Discord", "volume", or "YouTube".',
      tryInSim: 'Try',
      copied: 'Copied',
      copy: 'Copy',
    },
    downloads: {
      eyebrow: 'DOWNLOAD CENTER',
      title: 'Download BarquinVozControl Pro — 72-hour free trial',
      subtitle:
        'Enjoy a full 72-hour free trial with no card required upfront and zero ads. After the trial, activate your subscription (€2.99/month) right inside the app.',
      sourceLocalBadge: 'Local direct download active',
      sourceRemoteBadge: 'Production release server',
      versionLabel: 'Version',
      sizeLabel: 'Size',
      dateLabel: 'Date',
      reqLabel: 'Requirements',
      shaLabel: 'SHA-256 Hash',
      copySha: 'Copy SHA-256',
      shaCopied: 'SHA-256 copied',
      winCard: {
        badge: 'WINDOWS 11 · BVC PRO (72H FREE TRIAL)',
        title: 'BarquinVozControl Pro for Windows 11 (x64)',
        desc: 'All-in-one portable package with Whisper CUDA/CPU engine, Discord Stream On, ±35% volume mixer, and multi-browser extension. Includes a full 72-hour free trial; then €2.99/month.',
        downloadBtn: 'Download BVC Pro — 72h Trial (.zip)',
        extBtn: 'Multi-browser extension guide (Opera / Chrome / Edge / Firefox)',
        stepsTitle: 'Quick 3-step setup',
        steps: [
          {
            title: 'Extract the ZIP archive',
            desc: 'Unzip anywhere you like (e.g. C:\\BarquinVozControlPro). No Python installation needed.',
          },
          {
            title: 'Launch BarquinVozControlPro.exe',
            desc: 'Includes a full 72-hour free trial. Afterwards, activate your subscription key (€2.99/month) inside the "Subscription" tab.',
          },
          {
            title: 'Customize your wake word & autostart (optional)',
            desc: 'Pick any assistant name in Settings ("Jarvis" is just the default example). Your settings, Whisper models, and license are preserved in %LOCALAPPDATA%\\BarquinVozControlPro across updates.',
          },
        ],
        smartScreenTitle: 'Note about Windows SmartScreen warning',
        smartScreenDesc:
          'Because BVC Pro is independent software without a costly commercial EV certificate, Windows may show "Windows protected your PC" on first launch. Click "More info" -> "Run anyway", and feel free to verify the SHA-256 hash above.',
      },
      andCard: {
        badge: 'MOBILE · ANDROID APK',
        comingSoonTag: 'COMING SOON',
        title: 'BVC for Android (APK)',
        desc: 'Lightweight assistant (~4.54 MB) with customizable wake word (e.g. "Jarvis"), Andalusian phonetic normalizer, media controls, flashlight, system toggles, and local aliases.',
        downloadBtn: 'Download Android APK (v1.0.1)',
        comingSoonBtn: 'Download paused · Coming soon',
        comingSoonTitle: 'Coming soon — still being polished',
        comingSoonDesc:
          'The Android version is currently undergoing final polish and testing. Public downloads are temporarily disabled so we can deliver a rock-solid experience from day one.',
        highlights: [
          'Native es-ES voice with Andalusian phonetic support',
          'YouTube, Spotify, Google, Maps, Amazon & Wikipedia',
          'Flashlight, volume, playback, Wi-Fi, Bluetooth & Alarms',
        ],
        stepsTitle: 'Quick 3-step setup',
        steps: [
          {
            title: 'Download the APK file',
            desc: 'Tap the download button directly from your Android 8.0+ device.',
          },
          {
            title: 'Allow unknown sources',
            desc: 'If prompted by Android, enable "Install unknown apps" for your browser or file manager.',
          },
          {
            title: 'Install and pick your wake word',
            desc: 'Grant microphone permission, use "Jarvis" as an example or rename the wake word to anything you like in settings.',
          },
        ],
      },
      extModal: {
        title: 'BVC Multi-Browser Extension',
        subtitle:
          'Unlock independent per-tab volume, bulk domain closing, and selective muting in under 20 seconds.',
        close: 'Close',
        browsers: [
          {
            id: 'opera',
            name: 'Opera / Opera GX',
            url: 'opera://extensions',
            folder: 'opera_extension (or browser_extensions/chromium)',
            steps: [
              'Open Opera and navigate to opera://extensions in the address bar.',
              'Toggle "Developer mode" in the top-right corner.',
              'Click "Load unpacked" and pick the opera_extension folder inside your BVC directory.',
            ],
          },
          {
            id: 'chrome',
            name: 'Google Chrome',
            url: 'chrome://extensions',
            folder: 'browser_extensions/chromium',
            steps: [
              'Open Chrome and visit chrome://extensions.',
              'Enable "Developer mode" at the top right.',
              'Click "Load unpacked" and select the browser_extensions/chromium subfolder inside BVC.',
            ],
          },
          {
            id: 'edge',
            name: 'Microsoft Edge',
            url: 'edge://extensions',
            folder: 'browser_extensions/chromium',
            steps: [
              'Open Edge and go to edge://extensions.',
              'Turn on "Developer mode" on the left sidebar.',
              'Click "Load unpacked" and choose browser_extensions/chromium inside BVC.',
            ],
          },
          {
            id: 'firefox',
            name: 'Mozilla Firefox',
            url: 'about:debugging#/runtime/this-firefox',
            folder: 'browser_extensions/firefox',
            steps: [
              'Open Firefox and enter about:debugging#/runtime/this-firefox.',
              'Click "Load Temporary Add-on…".',
              'Select the manifest.json file inside browser_extensions/firefox in your BVC folder.',
            ],
          },
        ],
      },
    },
    roadmap: {
      eyebrow: 'EVOLUTION & ROADMAP',
      title: 'Continuous, transparent, independent development',
      subtitle:
        'From the 100% offline foundation in v1.0.0 to sub-200 ms CUDA inference, strict bilingual mode, and Android.',
      releasedLabel: 'Version History',
      upcomingLabel: 'Planned Upcoming Features',
      currentTag: 'CURRENT',
      versions: [
        {
          version: 'v1.0.0',
          title: '100% Offline Foundation for Windows 11',
          desc: 'Initial local voice engine with zero cloud or TTS to open apps, folders, drives, and core system commands using a customizable wake word (e.g. "Jarvis").',
        },
        {
          version: 'v1.1.0',
          title: 'NVIDIA GPU CUDA Acceleration (< 0.2 s)',
          desc: 'Whisper large-v3-turbo running on float16 with automatic CPU (int8) fallback, anti-noise filter, and AGC leveling.',
        },
        {
          version: 'v1.2.0',
          title: '±35% Volume Mixer & WinRT GSMTC',
          desc: 'Independent Windows 11 mixer control, first Opera per-tab extension, and native media control for Spotify & YouTube.',
        },
        {
          version: 'v1.3.0',
          title: 'Andalusian Accent & Local Adaptive Vocabulary',
          desc: 'Phonetic normalizer for seseo, ceceo, and aspirated -s paired with local custom pronunciation learning in learned_vocab.json.',
        },
        {
          version: 'v1.4.0',
          title: 'Discord "stream on", Clips & Multi-Browser',
          desc: 'Automatic Discord streaming with Overlay filtering, instant replay clips (Alt+F10 / Xbox / OBS), bulk tab management, and Opera/Chrome/Edge/Firefox support.',
        },
        {
          version: 'v1.5.0',
          title: 'Strict ES / EN Bilingual Mode & BVC Pro Edition',
          desc: '0 s language switching with cross-language command lock, improved game focus return, and BVC Pro launch with 72-hour free trial.',
        },
        {
          version: 'v1.6.1',
          title: 'Automatic NVIDIA CUDA + AMD/Intel Vulkan GPU & 553 Commands',
          desc: 'Automatic whisper.cpp Vulkan acceleration for AMD RDNA2+ & Intel Arc GPUs (~0.3 s), on-demand CUDA (< 0.25 s), expanded catalog with 39 groups & 553 verified command forms (409 ES + 144 EN), and v1.6.1 stability fixes.',
          current: true,
        },
      ],
      upcoming: [
        {
          title: 'Voice Routines & Macros',
          desc: 'Trigger multi-step workflows with one phrase—like "Jarvis, game mode" (using whichever wake word you set) to open Discord, balance volumes, and launch your game.',
          eta: 'In design',
        },
        {
          title: 'Floating Mini-HUD for Games',
          desc: 'Ultra-light, unobtrusive overlay indicator over fullscreen games so you get visual confirmation without losing focus.',
          eta: 'Planned',
        },
        {
          title: 'Local Wi-Fi Bridge PC ↔ Android',
          desc: 'Control your Windows 11 PC directly from your Android phone over local LAN—zero cloud servers required.',
          eta: 'Planned',
        },
        {
          title: '.exe Installer with Auto-Updater',
          desc: 'One-click guided setup and automatic SHA-256 verified update checks for effortless upgrades.',
          eta: 'Planned',
        },
      ],
    },
    support: {
      eyebrow: 'SUPPORT THE PROJECT',
      title: 'Ad-free independent software crafted by Barquin',
      desc: 'BarquinVozControl Pro is 100% independent, private, and ad-free. Beyond the €2.99/month subscription after your 72-hour free trial, if you want to give extra support to upcoming features like voice routines, the gaming mini-HUD, and the Android app, you can buy me a coffee via PayPal.',
      philosophyPills: ['72h free trial', 'Only €2.99/mo', 'No ads', '100% independent'],
      donateBtn: 'Donate with PayPal',
      copyBtn: 'Copy link',
      copiedBtn: 'Link copied!',
      authorNote: 'Every extra contribution is completely optional and goes straight into BarquinVozControl Pro development.',
    },
    faq: {
      eyebrow: 'FREQUENTLY ASKED QUESTIONS',
      title: 'Answers before you download',
      subtitle: 'Everything you need to know about the 72h trial, privacy, GPU/CPU support, Andalusian accent, and setup.',
      items: [
        {
          q: 'How do the 72-hour free trial and Pro subscription work?',
          a: 'You can download BarquinVozControl Pro directly with no credit card or account required and enjoy a full 72-hour free trial with every feature unlocked. Once the trial ends, you can activate a subscription key (€2.99/month) right inside the app\'s "Subscription" tab. Your settings, Whisper models, and license stay safely preserved in %LOCALAPPDATA%\\BarquinVozControlPro when updating.',
        },
        {
          q: 'Do I have to call it "Jarvis", or can I change its name?',
          a: 'You can give it any name or wake word you like. "Jarvis" is shown across the site and pre-filled solely as a default example. On both Windows 11 and Android, you can change the wake word anytime in Settings (for example "Barquin", "Nova", "Computer", or your own custom name).',
        },
        {
          q: 'Is it truly 100% offline and private? Does any audio leave my PC?',
          a: 'Yes, 100%. All speech recognition runs locally on your own computer via Whisper (CUDA or CPU) and local BVC parsers. No recording is ever uploaded, there are no user accounts, no telemetry, and no spoken TTS replies. The only optional network fetch happens on first run to download the Whisper model to your local folder.',
        },
        {
          q: 'Do I need an NVIDIA graphics card, or does AMD, Intel & CPU work too?',
          a: 'It runs on virtually any Windows 11 PC. Starting in v1.6.0, BVC Pro automatically detects your hardware: NVIDIA GPUs (CUDA < 0.25 s, auto-downloaded on first run), AMD RDNA2+ & Intel Arc GPUs (whisper.cpp Vulkan ~0.3 s), and automatic CPU (int8) fallback with noise filtering and AGC leveling.',
        },
        {
          q: 'How does the Andalusian Spanish accent adaptation work?',
          a: 'BVC includes a phonetic normalizer tailored for Southern Spanish speech patterns (seseo, ceceo, and aspirated -s) so natural speech matches reliably. On top of that, you can teach your own pronunciations and game names locally in learned_vocab.json.',
        },
        {
          q: 'How do I install the multi-browser extension for per-tab volume?',
          a: 'Inside your extracted BVC folder you will find opera_extension and browser_extensions. Open the extensions page in Opera, Chrome, Edge, or Firefox, enable Developer Mode, and load the unpacked folder in under 20 seconds. See the step-by-step guide in the Download Center.',
        },
        {
          q: 'Why does Windows SmartScreen warn when opening BarquinVozControlPro.exe?',
          a: 'Windows SmartScreen displays a preventive warning for any independent executable that is not signed with an expensive annual EV corporate certificate. This is completely normal for indie software. You can verify file authenticity with the SHA-256 hash above and click "More info" -> "Run anyway".',
        },
        {
          q: 'How do I install the BVC APK on Android?',
          a: 'Download BarquinVozControl-v1.0.1-Android.apk (~4.54 MB) on any Android 8.0+ phone. When tapping the file, Android may ask you to allow "Install unknown apps" for your browser or file manager. Once installed, grant microphone access and use your wake word (e.g. "Jarvis" or any name you choose) for apps, searches, flashlight, and settings.',
        },
      ],
    },
    footer: {
      tagline: '100% offline voice control assistant for Windows 11 and Android.',
      copyright: '© 2026 BarquinVozControl (BVC) · Created by Barquin',
      quickDownloads: 'Quick Downloads',
      winLink: 'Windows 11 x64 — BVC Pro (v1.6.1)',
      andLink: 'Android APK (Coming soon)',
      navigation: 'Navigation',
      supportTitle: 'Support the project',
      supportLink: 'Donate via PayPal',
    },
  },
};
