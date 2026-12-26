export type DownloadSourceMode = 'local' | 'remote';

export interface ReleaseAsset {
  id: 'windows' | 'android';
  available: boolean;
  name: string;
  platform: string;
  version: string;
  packageNote?: {
    es: string;
    en: string;
  };
  fileName: string;
  size: {
    es: string;
    en: string;
  };
  sizeBytes: number;
  releaseDate: {
    es: string;
    en: string;
  };
  sha256: string;
  localUrl: string;
  remoteUrl: string;
  requirements: {
    es: string;
    en: string;
  };
}

/**
 * Cambia DOWNLOAD_SOURCE a 'remote' cuando subas los instaladores a
 * GitHub Releases o Cloudflare R2 (ver README_DESPLIEGUE.md).
 * En 'local', se sirven directamente desde public/downloads/.
 */
export const DOWNLOAD_SOURCE: DownloadSourceMode = 'remote';

export const PAYPAL_URL = 'https://paypal.me/Barquinvozcontrol';

export const RELEASES: Record<'windows' | 'android', ReleaseAsset> = {
  windows: {
    id: 'windows',
    available: true,
    name: 'BarquinVozControl para Windows 11',
    platform: 'Windows 11 (x64)',
    version: 'v1.5.0',
    packageNote: {
      es: 'Paquete ZIP portable listo para descomprimir y ejecutar (sin Python)',
      en: 'Portable ZIP package ready to extract and run (no Python required)',
    },
    fileName: 'BarquinVozControl-Windows-x64.zip',
    size: {
      es: '128,8 MB',
      en: '128.8 MB',
    },
    sizeBytes: 135097549,
    releaseDate: {
      es: 'Diciembre 2026',
      en: 'December 2026',
    },
    sha256: 'A53845FBC59022B2A2EC4C3413342E2D7B6809750B2D8E54418CF96ECB2A7ED2',
    localUrl: './downloads/BarquinVozControl-Windows-x64.zip',
    remoteUrl:
      'https://github.com/danielcorralbarquin/BarquinVozControl/releases/download/v1.5.0/BarquinVozControl-Windows-x64.zip',
    requirements: {
      es: 'Windows 11 64-bit · GPU NVIDIA CUDA opcional (respaldo automático CPU)',
      en: 'Windows 11 64-bit · Optional NVIDIA CUDA GPU (automatic CPU fallback)',
    },
  },
  android: {
    id: 'android',
    available: false,
    name: 'BarquinVozControl para Android',
    platform: 'Android 8.0+ (APK)',
    version: 'v1.0.1',
    packageNote: {
      es: 'APK firmado listo para instalación directa en Android 8.0 o superior',
      en: 'Signed APK ready for direct installation on Android 8.0 or higher',
    },
    fileName: 'BarquinVozControl-v1.0.1-Android.apk',
    size: {
      es: '4,54 MB',
      en: '4.54 MB',
    },
    sizeBytes: 4762631,
    releaseDate: {
      es: '22 Dic 2026',
      en: 'Dec 22, 2026',
    },
    sha256: 'B07DA1F957855E61F1AD2C1370C218D8C761A5D585B4073E30A622374F219D5A',
    localUrl: './downloads/BarquinVozControl-v1.0.1-Android.apk',
    remoteUrl:
      'https://github.com/danielcorralbarquin/BarquinVozControl/releases/download/v1.5.0/BarquinVozControl-v1.0.1-Android.apk',
    requirements: {
      es: 'Android 8.0 (Oreo) o superior · Micrófono integrado o auriculares',
      en: 'Android 8.0 (Oreo) or higher · Built-in microphone or headset',
    },
  },
};

export function getDownloadUrl(asset: ReleaseAsset): string {
  return DOWNLOAD_SOURCE === 'remote' ? asset.remoteUrl : asset.localUrl;
}
