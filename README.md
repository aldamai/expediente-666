# EXPEDIENTE 666 · Next.js

Presentación interactiva tipo documental sobre backmasking / mensajes ocultos en la música. Pensada para exponer en vivo en ~10 minutos.

**Stack:** Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS · Framer Motion · Web Audio API.

## Arranque rápido

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Deploy en Vercel

### Opción A — CLI (recomendada)
```bash
npm i -g vercel
vercel           # primera vez (link)
vercel --prod    # producción
```

### Opción B — GitHub
1. Sube `expediente-666/` a un repo.
2. Entra a https://vercel.com/new, importa el repo.
3. Vercel detecta Next.js automáticamente. Click "Deploy".

### Opción C — Drag & drop
1. Corre `npm run build` local.
2. Arrastra la carpeta completa en https://vercel.com/new.

## Estructura del proyecto

```
expediente-666/
├── app/
│   ├── layout.tsx        ← root layout, fuentes, metadata
│   ├── page.tsx          ← monta <Deck />
│   ├── fonts.ts          ← Google Fonts (Inter, Cormorant, JetBrains)
│   └── globals.css       ← reset + tokens + utilities custom
│
├── components/
│   ├── Deck.tsx           ← orquesta todo: nav, observer, keyboard
│   ├── TopBar.tsx         ← barra superior con progress bar
│   ├── DotNav.tsx         ← navegación lateral por secciones
│   ├── HelpHint.tsx       ← ayuda de teclado
│   ├── GrainOverlay.tsx   ← ruido de película + scanlines
│   ├── Reveal.tsx         ← wrapper de animaciones scroll-trigger
│   ├── Typewriter.tsx     ← reveal char-by-char
│   ├── AudioPlayer.tsx    ← player FWD/REV con transcripción animada
│   ├── Waveform.tsx       ← canvas visualizer en vivo
│   └── sections/
│       ├── HeroSection.tsx        ← intro cinematográfica
│       ├── CrowleySection.tsx     ← origen ocultista
│       ├── BeatlesSection.tsx     ← cassette tape rotando
│       ├── StairwaySection.tsx    ← primer demo audio
│       ├── HotelSection.tsx       ← ventana interactiva + segundo demo
│       ├── JudasPriestSection.tsx ← expediente judicial animado
│       ├── PMRCSection.tsx        ← sticker 3D flip
│       ├── MKUltraSection.tsx     ← documento desclasificado
│       ├── ModernSection.tsx      ← grid de casos modernos
│       └── ClosingSection.tsx     ← cierre con glow pulsante
│
├── hooks/
│   ├── useKeyboardNav.ts  ← ←/→/Home/End/R/F
│   └── useAudioEngine.ts  ← Web Audio + cache + reverse
│
├── lib/
│   ├── sections.ts        ← metadata de las 10 secciones
│   ├── audioUtils.ts      ← reverseBuffer + placeholderBuffer
│   └── cn.ts              ← clsx helper
│
├── public/
│   └── audio/             ← coloca stairway.mp3 y hotel.mp3
│
├── package.json
├── tsconfig.json
├── next.config.mjs
├── tailwind.config.ts
├── postcss.config.mjs
└── vercel.json
```

## Controles de teclado durante la presentación

| Tecla | Acción |
|-------|--------|
| `→` / `↓` / `Espacio` / `PageDown` | Siguiente sección |
| `←` / `↑` / `PageUp` | Sección anterior |
| `Home` / `End` | Primera / última sección |
| `R` | Reiniciar desde el principio |
| `F` | Pantalla completa |

## Tiempos sugeridos (~10 min)

| # | Sección | Tiempo |
|---|---------|--------|
| 00 | Hero — Transmisión | 0:30 |
| 01 | Crowley · 1913 | 1:00 |
| 02 | Paul is Dead | 1:00 |
| 03 | Stairway to Heaven (demo audio) | 1:30 |
| 04 | Hotel California (demo audio) | 1:00 |
| 05 | Juicio Reno 1990 | 1:30 |
| 06 | Senado · PMRC | 1:00 |
| 07 | MKUltra | 1:00 |
| 08 | Pop Moderno | 1:00 |
| 09 | Cierre | 0:30 |

## Animaciones destacadas

- **Hero** — typewriter en la tesis final + línea de escaneo rojo vertical + stamp rotando pulsante.
- **Crowley** — retrato SVG con ojos que parpadean en rojo + hover tilt en la tarjeta.
- **Beatles** — **casete rotando con reels girando en dirección contraria**.
- **Stairway** — waveform canvas reactivo + transcripción en papel revelada on reverse.
- **Hotel** — **ventana interactiva**: al pasar el cursor sobre la ventana central, aparece la silueta de LaVey.
- **Judas Priest** — documento judicial con **stamp "EXHIBIT A" rotando**, texto redactado, **firma que se dibuja** con stroke animation, palabra "DO IT" con glitch.
- **PMRC** — **sticker Parental Advisory con rotación 3D** al hover.
- **MKUltra** — documento `DECLASSIFIED` con stamp rojo rotado + palabras redactadas con hover-reveal.
- **Moderno** — 3 tarjetas con hover lift + lista de "muertes sospechosas" con separadores rojos.
- **Cierre** — glow radial pulsante + texto con blur que se resuelve + línea que se dibuja.

## Audio

Los dos AudioPlayers (slides 3 y 4) reproducen `/audio/stairway.mp3` y `/audio/hotel.mp3`. Si no existen, el engine genera un tono placeholder automáticamente. Para clips reales:

```bash
yt-dlp -x --audio-format mp3 \
  --postprocessor-args "-ss 00:04:10 -to 00:04:25" \
  "https://youtu.be/xbhCPt6PZIU" -o public/audio/stairway.mp3
```

El botón `◀ AL REVÉS` invierte el AudioBuffer en tiempo real con Web Audio API — no requiere archivos pre-procesados.

## Notas

- Sitio 100% client-side (no hay backend, no hay analytics).
- Tailwind usa CSS variables para fuentes de `next/font` → FOUT eliminado.
- Las animaciones Framer Motion tienen `viewport={{ once: true }}` para no re-disparar en cada scroll.
- Diseño responsive hasta ~400px; en mobile el DotNav se oculta.

## Tips para ganar el premio

1. Presenta en laptop conectada a pantalla grande, luces bajas.
2. **F** para pantalla completa antes de empezar — oculta la barra del navegador.
3. Prueba los botones de audio antes — deja el volumen adecuado.
4. Entre slides clave pausa 2-3 segundos. Deja respirar el silencio.
5. Al reproducir el audio invertido por primera vez, toca primero NORMAL para calibrar la expectativa, luego REVÉS para el impacto.
6. Memoriza fechas — decir &quot;23 de diciembre de 1985&quot; sin dudar vende la tesis.
