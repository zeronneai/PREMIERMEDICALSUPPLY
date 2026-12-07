# Video de presentación (Remotion)

Video de ~60 s que presenta el sitio y el portal. 16:9 (`Promo`) y vertical 9:16 (`PromoVertical`).
Los MP4 y las capturas no se guardan en git.

## Regenerar

1. Datos demo (nombres falsos) sin Supabase real: `node capture/mock-supabase.mjs` (puerto 54321).
2. Sitio local apuntando al mock, desde la raíz del repo:
   `NEXT_PUBLIC_SUPABASE_URL=http://localhost:54321 NEXT_PUBLIC_SUPABASE_ANON_KEY=demo SUPABASE_SERVICE_ROLE_KEY=demo npx next build && npx next start -p 3000`
3. Capturas: en `capture/`, `npm i playwright-core` y `HERO=<id que imprime el mock> node shoot.mjs <carpeta>`;
   luego convertir a JPG en `public/s/` (2000 px de ancho escritorio, 780 px móvil).
4. Música: `python3 music.py public/music.wav` (sintetizada, sin licencias).
5. `npm i` y `npx remotion render src/index.ts Promo out/premier-16x9.mp4`
   (`PromoVertical` para el vertical). Vista previa: `npx remotion studio src/index.ts`.
