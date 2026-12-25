export type Lang = 'es' | 'en';

export type CommandCategoryId =
  | 'apps'
  | 'discord'
  | 'volume'
  | 'media'
  | 'english'
  | 'android';

export interface VoiceCommand {
  id: string;
  category: CommandCategoryId;
  phrase: string;
  description: Record<Lang, string>;
  tag: Record<Lang, string>;
  simResponse: Record<Lang, string>;
  simAction: Record<Lang, string>;
  simLang: Lang;
  latencyMs: number;
}

export const COMMAND_CATEGORIES: {
  id: CommandCategoryId;
  label: Record<Lang, string>;
}[] = [
  { id: 'apps', label: { es: 'Apps y Ventanas', en: 'Apps & Windows' } },
  { id: 'discord', label: { es: 'Discord', en: 'Discord' } },
  { id: 'volume', label: { es: 'Volumen y Navegador', en: 'Volume & Browser' } },
  { id: 'media', label: { es: 'Spotify y YouTube', en: 'Spotify & YouTube' } },
  { id: 'english', label: { es: 'Modo English', en: 'English Mode' } },
  { id: 'android', label: { es: 'Android', en: 'Android' } },
];

export const VOICE_COMMANDS: VoiceCommand[] = [
  // Apps & Ventanas
  {
    id: 'apps-open-opera',
    category: 'apps',
    phrase: 'Jarvis, abre Opera',
    description: {
      es: 'Inicia Opera al instante o lo trae al frente si ya está abierto.',
      en: 'Launches Opera instantly or brings it to focus if already open.',
    },
    tag: { es: 'Aplicación', en: 'Application' },
    simAction: { es: 'Ventana activada: Opera GX', en: 'Focused window: Opera GX' },
    simResponse: {
      es: 'Ejecutado en local · Foco restaurado en Opera',
      en: 'Executed locally · Focus restored to Opera',
    },
    simLang: 'es',
    latencyMs: 132,
  },
  {
    id: 'apps-close-opera',
    category: 'apps',
    phrase: 'Jarvis, cierra Opera',
    description: {
      es: 'Cierra limpiamente el proceso del navegador o programa indicado.',
      en: 'Cleanly closes the specified browser or application process.',
    },
    tag: { es: 'Proceso', en: 'Process' },
    simAction: { es: 'Proceso cerrado: opera.exe', en: 'Closed process: opera.exe' },
    simResponse: {
      es: 'Ventana cerrada correctamente sin diálogos molestos',
      en: 'Window closed cleanly without annoying prompts',
    },
    simLang: 'es',
    latencyMs: 145,
  },
  {
    id: 'apps-switch-aniimo',
    category: 'apps',
    phrase: 'Jarvis, cambia a Aniimo',
    description: {
      es: 'Salta directamente a la ventana del juego o app sin usar Alt+Tab.',
      en: 'Jumps directly to the game or app window without touching Alt+Tab.',
    },
    tag: { es: 'Ventanas', en: 'Windows' },
    simAction: { es: 'Cambio de foco -> Aniimo.exe', en: 'Focus switched -> Aniimo.exe' },
    simResponse: {
      es: 'Foco entregado a Aniimo en primer plano',
      en: 'Foreground focus handed to Aniimo',
    },
    simLang: 'es',
    latencyMs: 118,
  },
  {
    id: 'apps-open-steam',
    category: 'apps',
    phrase: 'Jarvis, abre Steam',
    description: {
      es: 'Abre Steam o cualquier juego instalado en tu biblioteca local.',
      en: 'Opens Steam or any game installed in your local library.',
    },
    tag: { es: 'Gaming', en: 'Gaming' },
    simAction: { es: 'Iniciando Steam Client', en: 'Launching Steam Client' },
    simResponse: {
      es: 'Steam iniciado desde acceso directo local',
      en: 'Steam launched from local shortcut',
    },
    simLang: 'es',
    latencyMs: 138,
  },
  {
    id: 'apps-open-downloads',
    category: 'apps',
    phrase: 'Jarvis, abre Descargas',
    description: {
      es: 'Abre carpetas del sistema (Descargas, Documentos, disco C/D) en el Explorador.',
      en: 'Opens system folders (Downloads, Documents, C/D drives) in File Explorer.',
    },
    tag: { es: 'Carpetas', en: 'Folders' },
    simAction: { es: 'Explorador -> C:\\Users\\Barquin\\Downloads', en: 'Explorer -> C:\\Users\\Barquin\\Downloads' },
    simResponse: {
      es: 'Carpeta Descargas abierta en primer plano',
      en: 'Downloads folder opened in foreground',
    },
    simLang: 'es',
    latencyMs: 121,
  },
  {
    id: 'apps-clip',
    category: 'apps',
    phrase: 'Jarvis, guarda clip',
    description: {
      es: 'Guarda la repetición instantánea con Alt+F10 (NVIDIA), Xbox Game Bar u OBS.',
      en: 'Saves an instant replay clip via Alt+F10 (NVIDIA), Xbox Game Bar, or OBS.',
    },
    tag: { es: 'Clip / Captura', en: 'Clip / Capture' },
    simAction: { es: 'Atajo enviado: Alt+F10 (Replay)', en: 'Hotkey sent: Alt+F10 (Replay)' },
    simResponse: {
      es: 'Clip guardado en segundo plano sin perder foco del juego',
      en: 'Clip saved in background without losing game focus',
    },
    simLang: 'es',
    latencyMs: 109,
  },
  {
    id: 'apps-screenshot',
    category: 'apps',
    phrase: 'Jarvis, haz captura',
    description: {
      es: 'Toma una captura de pantalla instantánea sin soltar el ratón ni el mando.',
      en: 'Takes an instant screenshot without letting go of your mouse or controller.',
    },
    tag: { es: 'Captura', en: 'Screenshot' },
    simAction: { es: 'Captura guardada en Imágenes', en: 'Screenshot saved to Pictures' },
    simResponse: {
      es: 'Captura completada silenciosamente',
      en: 'Screenshot captured silently',
    },
    simLang: 'es',
    latencyMs: 112,
  },

  // Discord
  {
    id: 'discord-stream-aniimo',
    category: 'discord',
    phrase: 'Jarvis, stream on Aniimo',
    description: {
      es: 'Inicia o cambia el directo en tu canal de voz activo compartiendo Aniimo y devolviendo el foco al juego.',
      en: 'Starts or switches the stream in your active voice channel sharing Aniimo and returning focus to the game.',
    },
    tag: { es: 'Stream On', en: 'Stream On' },
    simAction: { es: 'Discord Live -> Aniimo (Overlay filtrado)', en: 'Discord Live -> Aniimo (Overlay filtered)' },
    simResponse: {
      es: 'Retransmisión iniciada · Foco devuelto a Aniimo',
      en: 'Live stream started · Focus returned to Aniimo',
    },
    simLang: 'es',
    latencyMs: 164,
  },
  {
    id: 'discord-stream-opera',
    category: 'discord',
    phrase: 'Jarvis, stream on Opera',
    description: {
      es: 'Comparte la ventana de Opera en Discord al instante filtrando el Overlay de Discord.',
      en: 'Shares the Opera window on Discord immediately while filtering out Discord Overlay.',
    },
    tag: { es: 'Stream On', en: 'Stream On' },
    simAction: { es: 'Discord Live -> Ventana Opera', en: 'Discord Live -> Opera Window' },
    simResponse: {
      es: 'Directo activo en canal de voz · Compartiendo Opera',
      en: 'Stream live in voice channel · Sharing Opera',
    },
    simLang: 'es',
    latencyMs: 158,
  },
  {
    id: 'discord-stream-screen2',
    category: 'discord',
    phrase: 'Jarvis, stream on pantalla 2',
    description: {
      es: 'Retransmite tu monitor secundario completo en el canal de voz actual de Discord.',
      en: 'Streams your entire secondary monitor in the current Discord voice channel.',
    },
    tag: { es: 'Multimonitor', en: 'Multi-monitor' },
    simAction: { es: 'Discord Live -> Pantalla 2 (1080p)', en: 'Discord Live -> Display 2 (1080p)' },
    simResponse: {
      es: 'Pantalla 2 retransmitiéndose en Discord',
      en: 'Display 2 is now streaming on Discord',
    },
    simLang: 'es',
    latencyMs: 169,
  },
  {
    id: 'discord-stream-off',
    category: 'discord',
    phrase: 'Jarvis, stream off',
    description: {
      es: 'Detiene la retransmisión activa en Discord sin minimizar tu partida.',
      en: 'Stops the active Discord stream without minimizing your game.',
    },
    tag: { es: 'Stream Off', en: 'Stream Off' },
    simAction: { es: 'Discord Live -> Detenido', en: 'Discord Live -> Stopped' },
    simResponse: {
      es: 'Directo finalizado · Foco mantenido en ventana activa',
      en: 'Stream ended · Focus kept on active window',
    },
    simLang: 'es',
    latencyMs: 141,
  },

  // Volumen y Navegador
  {
    id: 'vol-up-aniimo',
    category: 'volume',
    phrase: 'Jarvis, sube volumen a Aniimo',
    description: {
      es: 'Aumenta el volumen de Aniimo en el Mezclador de Windows 11 en pasos de +35%.',
      en: 'Raises Aniimo volume in the Windows 11 Volume Mixer in +35% steps.',
    },
    tag: { es: 'Mezclador +35%', en: 'Mixer +35%' },
    simAction: { es: 'Mezclador Win11: Aniimo 45% -> 80%', en: 'Win11 Mixer: Aniimo 45% -> 80%' },
    simResponse: {
      es: 'Volumen de Aniimo ajustado (+35%) sin salir del juego',
      en: 'Aniimo volume adjusted (+35%) without leaving the game',
    },
    simLang: 'es',
    latencyMs: 124,
  },
  {
    id: 'vol-down-opera',
    category: 'volume',
    phrase: 'Jarvis, baja el volumen a Opera',
    description: {
      es: 'Reduce el volumen del proceso de Opera en -35% desde el mezclador del sistema.',
      en: 'Lowers Opera process volume by -35% via the system mixer.',
    },
    tag: { es: 'Mezclador -35%', en: 'Mixer -35%' },
    simAction: { es: 'Mezclador Win11: Opera 70% -> 35%', en: 'Win11 Mixer: Opera 70% -> 35%' },
    simResponse: {
      es: 'Volumen de Opera bajado al 35%',
      en: 'Opera volume lowered to 35%',
    },
    simLang: 'es',
    latencyMs: 126,
  },
  {
    id: 'vol-discord-40',
    category: 'volume',
    phrase: 'Jarvis, pon Discord al 40',
    description: {
      es: 'Fija un porcentaje exacto (0-100%) para cualquier aplicación de Windows 11.',
      en: 'Sets an exact percentage (0-100%) for any Windows 11 application.',
    },
    tag: { es: 'Nivel exacto', en: 'Exact level' },
    simAction: { es: 'Mezclador Win11: Discord -> 40%', en: 'Win11 Mixer: Discord -> 40%' },
    simResponse: {
      es: 'Discord establecido exactamente al 40%',
      en: 'Discord set to exactly 40%',
    },
    simLang: 'es',
    latencyMs: 119,
  },
  {
    id: 'vol-mute-spotify',
    category: 'volume',
    phrase: 'Jarvis, silencia Spotify',
    description: {
      es: 'Silencia o reactiva el audio de Spotify o cualquier app de forma independiente.',
      en: 'Mutes or unmutes Spotify or any app independently.',
    },
    tag: { es: 'Silenciar', en: 'Mute' },
    simAction: { es: 'Mezclador Win11: Spotify -> Silenciado', en: 'Win11 Mixer: Spotify -> Muted' },
    simResponse: {
      es: 'Audio de Spotify silenciado',
      en: 'Spotify audio muted',
    },
    simLang: 'es',
    latencyMs: 114,
  },
  {
    id: 'browser-close-amazon',
    category: 'volume',
    phrase: 'Jarvis, cierra todas las pestañas de Amazon',
    description: {
      es: 'Gestión masiva en Opera, Chrome, Edge y Firefox mediante la extensión local BVC.',
      en: 'Bulk tab management in Opera, Chrome, Edge, and Firefox via the local BVC extension.',
    },
    tag: { es: 'Pestañas masivas', en: 'Bulk tabs' },
    simAction: { es: 'Extensión BVC: 4 pestañas de Amazon cerradas', en: 'BVC Extension: 4 Amazon tabs closed' },
    simResponse: {
      es: 'Limpieza completada en el navegador activo',
      en: 'Cleanup completed in active browser',
    },
    simLang: 'es',
    latencyMs: 147,
  },
  {
    id: 'browser-mute-except-yt',
    category: 'volume',
    phrase: 'Jarvis, silencia todas las pestañas menos YouTube',
    description: {
      es: 'Control individual por pestaña: silencia todo excepto el dominio que quieras escuchar.',
      en: 'Per-tab audio control: mutes every tab except the domain you want to keep audible.',
    },
    tag: { es: 'Audio por pestaña', en: 'Per-tab audio' },
    simAction: { es: 'Extensión BVC: 7 silenciadas · YouTube activo', en: 'BVC Extension: 7 muted · YouTube active' },
    simResponse: {
      es: 'Solo las pestañas de YouTube mantienen audio',
      en: 'Only YouTube tabs remain unmuted',
    },
    simLang: 'es',
    latencyMs: 152,
  },

  // Spotify y YouTube
  {
    id: 'media-search-spotify',
    category: 'media',
    phrase: 'Jarvis, busca metal en Spotify',
    description: {
      es: 'Lanza una búsqueda directa en Spotify y prepara la reproducción al instante.',
      en: 'Triggers a direct search in Spotify ready for instant playback.',
    },
    tag: { es: 'Spotify', en: 'Spotify' },
    simAction: { es: 'Spotify URI -> Búsqueda: "metal"', en: 'Spotify URI -> Search: "metal"' },
    simResponse: {
      es: 'Resultados de "metal" abiertos en Spotify',
      en: '"metal" results opened in Spotify',
    },
    simLang: 'es',
    latencyMs: 144,
  },
  {
    id: 'media-gsmtc-next',
    category: 'media',
    phrase: 'Jarvis, siguiente canción',
    description: {
      es: 'Control multimedia nativo WinRT GSMTC (reproduce, pausa, siguiente, pon la primera).',
      en: 'Native WinRT GSMTC media control (play, pause, next, play first result).',
    },
    tag: { es: 'WinRT GSMTC', en: 'WinRT GSMTC' },
    simAction: { es: 'WinRT GSMTC -> SkipNext (Spotify)', en: 'WinRT GSMTC -> SkipNext (Spotify)' },
    simResponse: {
      es: 'Pista avanzada mediante sesión multimedia nativa',
      en: 'Track skipped via native Windows media session',
    },
    simLang: 'es',
    latencyMs: 105,
  },
  {
    id: 'media-yt-forward',
    category: 'media',
    phrase: 'Jarvis, adelanta 30 segundos',
    description: {
      es: 'Control fino de reproducción en YouTube y Twitch: saltos de tiempo, pausa y reanudar.',
      en: 'Fine-grained playback control on YouTube & Twitch: time jumps, pause, and resume.',
    },
    tag: { es: 'YouTube / Twitch', en: 'YouTube / Twitch' },
    simAction: { es: 'Reproductor YouTube: +30 s aplicados', en: 'YouTube Player: +30 s applied' },
    simResponse: {
      es: 'Vídeo adelantado 30 segundos en la pestaña activa',
      en: 'Video skipped forward 30 seconds in active tab',
    },
    simLang: 'es',
    latencyMs: 117,
  },
  {
    id: 'media-yt-speed',
    category: 'media',
    phrase: 'Jarvis, velocidad 1.5',
    description: {
      es: 'Ajusta la velocidad de reproducción del vídeo activo (0.5x a 2x) solo con la voz.',
      en: 'Adjusts playback speed of the active video (0.5x to 2x) hands-free.',
    },
    tag: { es: 'Control fino', en: 'Fine control' },
    simAction: { es: 'YouTube Player -> playbackRate = 1.5x', en: 'YouTube Player -> playbackRate = 1.5x' },
    simResponse: {
      es: 'Velocidad fijada a 1.5x',
      en: 'Playback speed set to 1.5x',
    },
    simLang: 'es',
    latencyMs: 129,
  },
  {
    id: 'media-yt-fullscreen',
    category: 'media',
    phrase: 'Jarvis, pantalla completa en YouTube',
    description: {
      es: 'Activa pantalla completa o subtítulos directamente sobre el vídeo en curso.',
      en: 'Toggles fullscreen or captions directly on the currently playing video.',
    },
    tag: { es: 'Vídeo', en: 'Video' },
    simAction: { es: 'YouTube -> Pantalla completa activada', en: 'YouTube -> Fullscreen enabled' },
    simResponse: {
      es: 'Modo pantalla completa aplicado en YouTube',
      en: 'Fullscreen mode applied on YouTube',
    },
    simLang: 'es',
    latencyMs: 122,
  },
  {
    id: 'media-yt-captions',
    category: 'media',
    phrase: 'Jarvis, activa subtítulos',
    description: {
      es: 'Activa o desactiva subtítulos en YouTube sin mover el ratón.',
      en: 'Toggles closed captions on YouTube without touching the mouse.',
    },
    tag: { es: 'Subtítulos', en: 'Captions' },
    simAction: { es: 'YouTube -> Subtítulos (CC) activados', en: 'YouTube -> Captions (CC) enabled' },
    simResponse: {
      es: 'Subtítulos activados en el reproductor',
      en: 'Closed captions enabled in player',
    },
    simLang: 'es',
    latencyMs: 115,
  },

  // Modo English (Strict EN)
  {
    id: 'en-open-youtube',
    category: 'english',
    phrase: 'Jarvis, open YouTube',
    description: {
      es: 'En modo English estricto, solo acepta comandos en inglés (desactiva español al 100%).',
      en: 'In strict English mode, accepts only English commands (Spanish commands fully disabled).',
    },
    tag: { es: 'Strict EN · 0 s', en: 'Strict EN · 0 s' },
    simAction: { es: 'Modo EN -> Abriendo youtube.com', en: 'EN Mode -> Opening youtube.com' },
    simResponse: {
      es: 'Ejecutado en modo English estricto · 0 s de recarga',
      en: 'Executed in strict English mode · 0 s reload',
    },
    simLang: 'en',
    latencyMs: 136,
  },
  {
    id: 'en-close-opera',
    category: 'english',
    phrase: 'Jarvis, close Opera',
    description: {
      es: 'Cierra Opera en modo English sin falsos positivos de palabras en español.',
      en: 'Closes Opera in English mode with zero false positives from Spanish keywords.',
    },
    tag: { es: 'Strict EN', en: 'Strict EN' },
    simAction: { es: 'EN Mode -> Closed opera.exe', en: 'EN Mode -> Closed opera.exe' },
    simResponse: {
      es: 'Opera cerrado desde el perfil English',
      en: 'Opera closed from English profile',
    },
    simLang: 'en',
    latencyMs: 141,
  },
  {
    id: 'en-stream-on',
    category: 'english',
    phrase: 'Jarvis, stream on Opera',
    description: {
      es: 'Inicia retransmisión en Discord desde el modo English con el mismo filtrado de Overlay.',
      en: 'Starts a Discord stream in English mode with the same automatic Overlay filtering.',
    },
    tag: { es: 'Discord EN', en: 'Discord EN' },
    simAction: { es: 'EN Mode -> Discord Live: Opera', en: 'EN Mode -> Discord Live: Opera' },
    simResponse: {
      es: 'Directo iniciado desde modo English',
      en: 'Stream live started in English mode',
    },
    simLang: 'en',
    latencyMs: 155,
  },
  {
    id: 'en-volume-discord',
    category: 'english',
    phrase: 'Jarvis, set Discord to 40',
    description: {
      es: 'Control preciso del mezclador de Windows 11 también en inglés.',
      en: 'Precise Windows 11 volume mixer control natively in English.',
    },
    tag: { es: 'Mixer EN', en: 'Mixer EN' },
    simAction: { es: 'EN Mode -> Discord volume set to 40%', en: 'EN Mode -> Discord volume set to 40%' },
    simResponse: {
      es: 'Volumen de Discord ajustado al 40%',
      en: 'Discord volume set to 40%',
    },
    simLang: 'en',
    latencyMs: 123,
  },

  // Android
  {
    id: 'and-flashlight',
    category: 'android',
    phrase: 'Jarvis, enciende la linterna',
    description: {
      es: 'Activa o apaga el flash LED del móvil al instante con reconocimiento es-ES + andaluz.',
      en: 'Turns your phone LED flashlight on or off immediately with es-ES + Andalusian voice matching.',
    },
    tag: { es: 'Android v1.0.1', en: 'Android v1.0.1' },
    simAction: { es: 'Android Camera2 -> Linterna ON', en: 'Android Camera2 -> Flashlight ON' },
    simResponse: {
      es: 'Linterna encendida (BVC Android APK v1.0.1)',
      en: 'Flashlight turned ON (BVC Android APK v1.0.1)',
    },
    simLang: 'es',
    latencyMs: 140,
  },
  {
    id: 'and-maps',
    category: 'android',
    phrase: 'Jarvis, busca gasolineras en Maps',
    description: {
      es: 'Busca y abre directamente en YouTube, Spotify, Google, Maps, Amazon o Wikipedia.',
      en: 'Searches and opens directly in YouTube, Spotify, Google, Maps, Amazon, or Wikipedia.',
    },
    tag: { es: 'Búsqueda móvil', en: 'Mobile search' },
    simAction: { es: 'Intent -> Google Maps: "gasolineras"', en: 'Intent -> Google Maps: "gasolineras"' },
    simResponse: {
      es: 'Google Maps abierto con resultados cercanos',
      en: 'Google Maps opened with nearby results',
    },
    simLang: 'es',
    latencyMs: 149,
  },
  {
    id: 'and-settings',
    category: 'android',
    phrase: 'Jarvis, abre Bluetooth',
    description: {
      es: 'Acceso rápido a Wi-Fi, Bluetooth, Ajustes, Alarmas o cualquier aplicación instalada.',
      en: 'Quick access to Wi-Fi, Bluetooth, Settings, Alarms, or any installed app.',
    },
    tag: { es: 'Sistema Android', en: 'Android System' },
    simAction: { es: 'Android Settings -> Panel Bluetooth', en: 'Android Settings -> Bluetooth Panel' },
    simResponse: {
      es: 'Ajustes de Bluetooth abiertos en tu dispositivo',
      en: 'Bluetooth settings opened on your device',
    },
    simLang: 'es',
    latencyMs: 130,
  },
  {
    id: 'and-alias',
    category: 'android',
    phrase: 'Jarvis, abre WhatsApp',
    description: {
      es: 'Abre cualquier app instalada y permite enseñar tus propios alias y pronunciaciones.',
      en: 'Launches any installed app and lets you teach custom aliases and pronunciations.',
    },
    tag: { es: 'Alias propios', en: 'Custom aliases' },
    simAction: { es: 'PackageManager -> com.whatsapp', en: 'PackageManager -> com.whatsapp' },
    simResponse: {
      es: 'WhatsApp abierto con normalizador fonético local',
      en: 'WhatsApp opened via local phonetic normalizer',
    },
    simLang: 'es',
    latencyMs: 128,
  },
];

export const WAKE_WORD_PRESETS = ['Jarvis', 'Barquin', 'Nova', 'PC'] as const;

export function applyWakeWord(phrase: string, wakeWord: string): string {
  const cleanName = wakeWord.trim() || 'Jarvis';
  return phrase.replace(/^Jarvis(?=,|\s)/i, cleanName);
}

export const HERO_PRESET_CHIPS = [
  'Jarvis, stream on Opera',
  'Jarvis, sube volumen a Aniimo',
  'Jarvis, open YouTube',
  'Jarvis, busca metal en Spotify',
  'Jarvis, cierra todas las pestañas de Amazon',
];
