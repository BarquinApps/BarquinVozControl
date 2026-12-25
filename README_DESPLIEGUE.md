# Guía de despliegue — BarquinVozControl (BVC) Web

Este proyecto contiene la página web oficial de **BarquinVozControl (BVC / BVozControl)** construida con **Vite + React + TypeScript + Tailwind CSS**, lista para despliegue estático gratuito en **Vercel**, **Netlify**, **Cloudflare Pages** o **GitHub Pages**.

---

## 1. Desarrollo y prueba en local

```powershell
cd C:\VozControl_Web
npm install
npm run dev
```

Abre la URL que muestra Vite (por defecto `http://localhost:5173`).

Las descargas locales funcionan de inmediato porque los paquetes están copiados en `public/downloads/`:
- `public/downloads/BarquinVozControl-Windows-x64.zip`
- `public/downloads/BarquinVozControl-v1.0.1-Android.apk`

Para compilar la versión de producción:

```powershell
npm run build
npm run preview
```

El resultado estático final se genera en la carpeta `dist/`.

---

## 2. Cómo cambiar a GitHub Releases / Cloudflare R2 en producción (Recomendado)

Los repositorios Git y los planes gratuitos de hosting estático suelen limitar archivos mayores de 25–100 MB (el ZIP de Windows pesa ~128,8 MB). Por eso la web incluye una configuración centralizada en **`src/config/releases.ts`**.

### Paso 1: Sube los paquetes a GitHub Releases (gratis, hasta 2 GB por archivo)

1. Crea un repositorio en GitHub (por ejemplo `BarquinVozControl`).
2. Ve a **Releases → Draft a new release**.
3. Crea una etiqueta (ej. `v1.5.0`) y adjunta:
   - `BarquinVozControl-Windows-x64.zip`
   - `BarquinVozControl-v1.0.1-Android.apk`
4. Publica la release y copia los enlaces directos de descarga (clic derecho → *Copiar dirección de enlace*).

*(Alternativa: súbelos a un bucket público de **Cloudflare R2** y usa la URL pública del bucket).*

### Paso 2: Calcula los hashes SHA-256 reales de tus paquetes nuevos

En PowerShell:

```powershell
Get-FileHash -Algorithm SHA256 .\BarquinVozControl-Windows-x64.zip, .\BarquinVozControl-v1.0.1-Android.apk | Format-List Path, Hash
```

### Paso 3: Actualiza `src/config/releases.ts`

1. Cambia la constante `DOWNLOAD_SOURCE` de `'local'` a `'remote'`:

```ts
export const DOWNLOAD_SOURCE: DownloadSourceMode = 'remote';
```

2. Sustituye `remoteUrl`, `version`, `size`, `releaseDate` y `sha256` en `RELEASES.windows` y `RELEASES.android`:

```ts
remoteUrl: 'https://github.com/TU_USUARIO/BarquinVozControl/releases/download/v1.5.0/BarquinVozControl-Windows-x64.zip',
```

3. Antes de subir a Git, descomenta las dos últimas líneas de `.gitignore` (o borra los archivos grandes de `public/downloads/`) para no subir binarios de +100 MB al repositorio:

```gitignore
public/downloads/*.zip
public/downloads/*.apk
```

---

## 3. Despliegue estático gratuito

El proyecto ya tiene `base: './'` configurado en `vite.config.ts` para funcionar tanto en dominio raíz como en subrutas.

### Opción A — Vercel (1 clic)
1. Sube `C:\VozControl_Web` a GitHub.
2. En [vercel.com](https://vercel.com), pulsa **Add New → Project** e importa el repo.
3. Framework preset: **Vite** · Build command: `npm run build` · Output directory: `dist`.
4. Pulsa **Deploy**.

### Opción B — Cloudflare Pages
1. En el panel de Cloudflare → **Workers & Pages → Create → Pages → Connect to Git**.
2. Build command: `npm run build` · Build output directory: `dist`.

### Opción C — Netlify
1. Arrastra directamente la carpeta `dist/` a [app.netlify.com/drop](https://app.netlify.com/drop) o conecta tu repositorio Git con build command `npm run build` y publish directory `dist`.

### Opción D — GitHub Pages
1. En tu repositorio ve a **Settings → Pages → Build and deployment → GitHub Actions** (o despliega la carpeta `dist/` en la rama `gh-pages`).

---

## 4. Enlace de apoyo (PayPal)

El enlace de donación está centralizado en `src/config/releases.ts`:

```ts
export const PAYPAL_URL = 'https://paypal.me/Barquinvozcontrol';
```
