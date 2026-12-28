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

export const DOWNLOAD_SOURCE: DownloadSourceMode = 'remote';

export const SITE_URL = 'https://barquinapps.github.io/BarquinVozControl/';
export const GITHUB_RELEASES_URL =
  'https://github.com/BarquinApps/BarquinVozControl/releases/tag/v1.6.0';
export const STRIPE_PAYMENT_LINK_URL =
  'https://buy.stripe.com/cNieVe3ccgq00EUcPV4ZG01';
export const PAYPAL_URL = 'https://paypal.me/Barquinvozcontrol';

export const FOUNDER_PROMO = {
  active: true,
  code: 'FUNDADOR50',
  maxUses: 100,
  priceFirstMonth: '1,49 €',
  priceRegular: '2,99 €/mes',
};

export const COMMUNITY_LINKS = {
  discord: '',
  demoVideoUrl: '',
  tiktok: '',
  youtube: '',
  instagram: '',
};

export const RELEASES: Record<'windows' | 'android', ReleaseAsset> = {
  windows: {
    id: 'windows',
    available: true,
    name: 'BarquinVozControl Pro para Windows 11',
    platform: 'Windows 11 (x64)',
    version: 'v1.6.0 Pro',
    packageNote: {
      es: 'Paquete ZIP portable con 72 horas de prueba gratuita completa (después 2,99 €/mes)',
      en: 'Portable ZIP package with a full 72-hour free trial (then €2.99/month)',
    },
    fileName: 'BarquinVozControlPro-v1.6.0-Windows-x64.zip',
    size: {
      es: '129,8 MB',
      en: '129.8 MB',
    },
    sizeBytes: 136089792,
    releaseDate: {
      es: '28 Dic 2026',
      en: 'Dec 28, 2026',
    },
    sha256: '95F6C4B6C5D1478AA789C6D0F82B67FCD6FEA4E784DF31F9D41D18C557FD7D73',
    localUrl: './downloads/BarquinVozControlPro-v1.6.0-Windows-x64.zip',
    remoteUrl:
      'https://github.com/BarquinApps/BarquinVozControl/releases/download/v1.6.0/BarquinVozControlPro-v1.6.0-Windows-x64.zip',
    requirements: {
      es: 'Windows 11 64-bit · GPU NVIDIA CUDA / AMD RDNA2+ / Intel Arc Vulkan opcional (respaldo automático CPU)',
      en: 'Windows 11 64-bit · Optional NVIDIA CUDA / AMD RDNA2+ / Intel Arc Vulkan GPU (automatic CPU fallback)',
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

export function getVirusTotalUrl(sha256: string): string {
  return `https://www.virustotal.com/gui/file/${sha256.toLowerCase()}`;
}
