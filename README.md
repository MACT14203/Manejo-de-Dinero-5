# Contar Monedas y Dólares — PWA

Aplicación para que estudiantes practiquen a **contar monedas y billetes** con modos **Guiado/Reto**, asistencia visual, **bandeja con scroll**, niveles 1–5 (incluye nivel 5: $1,000–$1,500), **Nivel 6 con 100 problemas verbales**, y **Nivel 7 con 50 problemas verbales** generados a partir de una lista de productos con precios reales. Incluye **Settings** para **bloquear denominaciones** (ocultar monedas/billetes del menú).

## Estructura
- `index.html` — UI principal
- `app.css` — estilos
- `app.js` — lógica de juego
- `manifest.webmanifest` — manifiesto PWA
- `service-worker.js` — service worker con precache + runtime cache
- `icons/` — íconos PWA (192 y 512, incluye maskable)

## Cómo correr localmente
1. Sirve la carpeta con un servidor estático (por ejemplo, con Python):
   ```bash
   cd contar-dinero-pwa
   python3 -m http.server 8080
   ```
2. Abre `http://localhost:8080` en el navegador.
3. Acepta instalar como app (PWA) si el navegador lo sugiere.

> Nota: Las imágenes de monedas/billetes y el fondo se cargan desde Imgur. El service worker las cacheará tras la primera carga.

## Publicar en GitHub Pages
1. Crea un repositorio y sube el contenido de esta carpeta a la rama `main`.
2. En **Settings → Pages**, selecciona **Source: Deploy from a branch**, Branch: `main`, Folder: `/root` y guarda.
3. Tu app quedará disponible en la URL que te indique GitHub Pages.

## Créditos de imágenes
- Monedas y billetes: enlaces proporcionados por el usuario (Imgur)
- Fondo TV: Imgur

¡Éxitos en clase! 🙌
