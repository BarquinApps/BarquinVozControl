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
    name: 'BarquinVozControl Pro para Windows 11',
    platform: 'Windows 11 (x64)',
    version: 'v1.5.0 Pro',
    packageNote: {
      es: 'Paquete ZIP portable con 72 horas de prueba gratuita completa (después 2,99 €/mes)',
      en: 'Portable ZIP package with a full 72-hour free trial (then €2.99/month)',
    },
    fileName: 'BarquinVozControlPro-v1.5.0-Windows-x64.zip',
    size: {
      es: '129,8 MB',
      en: '129.8 MB',
    },
    sizeBytes: 136073427,
    releaseDate: {
      es: '27 Dic 2026',
      en: 'Dec 27, 2026',
    },
    sha256: '97D9582D42E5C699922E8490D6DCFEAB4F503AD205B2EAAEAF2D1F04DA5842F6',
    localUrl: './downloads/BarquinVozControlPro-v1.5.0-Windows-x64.zip',
    remoteUrl:
      'https://github.com/BarquinApps/BarquinVozControl/releases/download/v1.5.0/BarquinVozControlPro-v1.5.0-Windows-x64.zip',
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
      'https://github.com/BarquinApps/BarquinVozControl/releases/download/v1.5.0/BarquinVozControl-v1.0.1-Android.apk',
    requirements: {
      es: 'Android 8.0 (Oreo) o superior · Micrófono integrado o auriculares',
      en: 'Android 8.0 (Oreo) or higher · Built-in microphone or headset',
    },
  },
};

export function getDownloadUrl(asset: ReleaseAsset): string {
  return DOWNLOAD_SOURCE === 'remote' ? asset.remoteUrl : asset.localUrl;
}
