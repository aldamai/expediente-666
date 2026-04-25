# CLAUDE.md — Expediente 666

Este archivo es contexto para Claude Code. Contiene (1) el research completo de la investigación sobre backmasking, (2) la arquitectura del sitio Next.js, y (3) las convenciones para extenderlo.

---

## 1. Contexto del proyecto

**Qué es:** Presentación web interactiva de ~10 minutos sobre la teoría conspirativa del *backmasking* (mensajes ocultos en música reproducida al revés). Pensada para una **fiesta / concurso de presentaciones** — debe sonar convincente pero es entretenimiento.

**Tono deseado:** estética de documental de investigación tipo *true crime / The Vow / Serial*. Negro profundo + rojo sangre + tipografía serif clásica. Debe generar tensión y pedir al espectador "hacer el salto lógico" en lugar de afirmarlo todo de frente.

**Duración:** 10 secciones, ~1 minuto cada una. El presentador navega con flechas del teclado.

**Audiencia:** adultos en una fiesta, no expertos. Aprovechan referencias pop (Beatles, Zeppelin, Britney).

**Restricciones éticas:** aunque el tono es "convincente", el README y la memoria del proyecto reconocen que muchas afirmaciones están disputadas por evidencia científica. **No** agregues contenido que:
- incite odio real
- afirme cosas peligrosamente falsas sobre personas vivas de forma difamatoria directa
- promueva automedicación, autolesión, o desinformación médica

El juicio de Judas Priest, MKUltra, el PMRC, Crowley y Boleskine House son **hechos verificables** — son el ancla del sitio. El resto es interpretación/conspiración con disclaimer implícito por el tono teatral.

---

## 2. Research — Hechos clave citados en el sitio

### 2.1 Origen ocultista · 1913
- **Aleister Crowley** publica *Magick (Liber ABA, Book 4)*.
- Instruye a discípulos a entrenar la mente trabajando "hacia atrás": escribir al revés, caminar al revés, **escuchar discos fonográficos al revés**.
- Propósito declarado: fortalecer la voluntad para rituales ocultos.
- Crowley compra **Boleskine House** (Escocia) en 1899.

### 2.2 Los Beatles · 1966–1969
- *Revolver* (1966) — primeros experimentos con cintas invertidas ("Rain").
- *Revolution 9* (1968, White Album) — al revés suena "Turn me on, dead man".
- Dispara la teoría **"Paul is Dead"** (McCartney muerto en 1966 y reemplazado).
- Pistas famosas: "Strawberry Fields" al revés → "I buried Paul"; Abbey Road portada → Paul sin zapatos (costumbre funeraria); matrícula Volkswagen "28 IF".
- **Dato real:** Crowley aparece en la portada de *Sgt. Pepper's* (1967).

### 2.3 Stairway to Heaven · 1971
- Led Zeppelin IV.
- En enero de **1982**, el DJ cristiano **Michael Mills** denuncia en Trinity Broadcasting Network (Paul Crouch) que la canción al revés dice:
  - "Here's to my sweet Satan"
  - "The one whose little path would make me sad, whose power is Satan"
  - "He'll give you 666"
  - "There's a little toolshed where he made us suffer, sad Satan"
- **Jimmy Page** compra Boleskine House en **1970** (conexión real con Crowley).
- Zoso (símbolo grabado en el vinilo) = sello alquímico atribuido a Saturno.

### 2.4 Hotel California · 1976
- Eagles, álbum *Hotel California*.
- Reverendo **Paul Risley** (Cornerstone Church, Wisconsin) denuncia que el hotel = casa en San Francisco donde **Anton LaVey fundó la Iglesia de Satán en 1966** (mismo año que menciona la canción).
- Al revés supuestamente dice: "Yes, Satan organized his own religion".
- Algunos fans creen ver a LaVey en una ventana de la portada.

### 2.5 Juicio Judas Priest · Reno 1990 — LA JOYA ⚖️
- **23 de diciembre 1985**: tras escuchar *Stained Class* (1978), **Raymond Belknap (18)** y **James Vance (20)** hacen pacto suicida en Reno, Nevada. Belknap se dispara con escopeta calibre 12 y muere. Vance sobrevive con rostro desfigurado (muere 3 años después por complicaciones).
- Demanda civil contra Judas Priest + CBS Records.
- Alegación: "Better By You, Better Than Me" contiene el comando subliminal **"DO IT"** repetido decenas de veces.
- Juicio Julio 1990, juez **Jerry Whitehead**, 2do Distrito Judicial de Nevada.
- **Rob Halford** testifica que los "mensajes" son exhalaciones al cantar.
- **Caso desestimado** — el juez no dice que no haya mensajes, dice que no puede probarse causalidad directa con el suicidio.
- Costo legal banda: ~$250,000.

### 2.6 PMRC · 1985
- Septiembre 1985: audiencias del Senado de EE.UU. sobre contenido musical.
- **Parents Music Resource Center** fundado por **Tipper Gore** (esposa del futuro VP Al Gore) y las "Washington Wives".
- Lista **"Filthy 15"** de canciones peligrosas. Incluye Prince "Darling Nikki", Mötley Crüe "Bastard", Judas Priest "Eat Me Alive", Mercyful Fate "Into the Coven", Black Sabbath "Trashed", Venom "Possessed", etc.
- Testifican Dee Snider, Frank Zappa, John Denver defendiendo libertad artística.
- Resultado: etiqueta **"Parental Advisory · Explicit Content"** (noviembre 1985, aún vigente).
- Estados de Arkansas y California intentaron leyes anti-backmasking.

### 2.7 MKUltra · CIA · 1953–1973
- Programa real y admitido de control mental por CIA.
- Drogas (LSD), hipnosis, privación sensorial, estímulos sub-aurales.
- **Subproyecto 54 "Perfect Concussion"** — frecuencias sub-aurales para borrar memoria (técnicamente nunca ejecutado).
- **1973**: Director Richard Helms ordena destruir archivos antes de investigación del Congreso.
- Desclasificaciones: **1977 (Church Committee), 2001, 2018, 2024, 2025**.
- **National Security Archive** publicó +1,200 documentos.
- Fuentes: [Senate Intelligence Committee Hearings (95th Congress)](https://www.intelligence.senate.gov/sites/default/files/hearings/95mkultra.pdf), [CIA FOIA](https://www.cia.gov/readingroom/).

### 2.8 Pop moderno
- **Britney Spears — "...Baby One More Time" (1998)**: al revés "with you I lose my mind, give me a sign" → supuestamente "sleep with me, I'm not too young". Britney tenía 16 años.
- **432 Hz vs 440 Hz**: estándar A=440 Hz adoptado internacionalmente en 1953. Teoría conspirativa (falsa históricamente, el estándar 440 existe desde 1885) atribuye el cambio a Rockefeller + Goebbels, supuestamente para "inducir agresión".
- **Monarch Programming**: teoría conspirativa que conecta MKUltra con la industria del entretenimiento. Breakdowns públicos de artistas (Britney 2007, Amanda Bynes, Kanye más reciente) son "evidencia".
- **Muertes sospechosas**: Kurt Cobain ✝ 1994, Chris Cornell ✝ 2017, Chester Bennington ✝ 2017, Avicii ✝ 2018.

### 2.9 Respaldo "científico"
- **Pareidolia auditiva**: el cerebro completa patrones de habla en ruido ambiguo (Diana Deutsch, 1995, "phantom words"). *El escéptico diría que esto refuta el backmasking — el sitio lo usa al revés: "el cerebro completa con lo que ya está programado".*
- **Experimento Vicary (1957)**: afirmó que mensajes subliminales "Eat Popcorn" + "Drink Coca-Cola" subieron ventas. **Admitió en 1962 que fue fraude**, pero el sitio lo menciona brevemente como "evidencia histórica" y sigue.
- Estudios legítimos de priming subliminal (PubMed 3723126, 1484773, PMC6204644) muestran efectos pequeños y de corto plazo en decisiones, no lavado de cerebro.

### 2.10 Fuentes citadas (mix de serias y blog)
Wikipedia: Backmasking, List of backmasked messages, PMRC, MKUltra, Satanic panic, Pareidolia, Stairway to Heaven, Better by You Better than Me, James Vicary.
Medios: Rolling Stone, Ultimate Classic Rock, American Songwriter, Far Out Magazine, Salon, Classical Music, 20k.org (Twenty Thousand Hertz), Open Culture, History.com, Wicked Horror, Messy Nessy Chic, Loudersound, Euronews.
Blogs: backwardmasking.com, Listverse, Dallas Observer, Vigilant Citizen, Jeff Milner's Backmasking (audios invertidos).
Científicos: PubMed, PMC, NSArchive, CIA FOIA Reading Room.

> **Documento de investigación completa:** `outputs/investigacion_backmasking.md` (20 KB, fuera de este repo, en el workspace de Cowork).

---

## 3. Arquitectura del sitio

### 3.1 Stack
| Pieza | Razón |
|-------|-------|
| **Next.js 14 (App Router)** | Deploy trivial a Vercel, SSR-ready, conocido. |
| **TypeScript strict** | Tipos fuertes, autocompletado, refactor seguro. |
| **Tailwind CSS 3** | Utility-first rápido. Tokens en `tailwind.config.ts`. |
| **Framer Motion 11** | Animaciones declarativas, `whileInView`, `AnimatePresence`. |
| **Web Audio API nativa** | Inversión de audio en tiempo real sin libs extra. |
| **`next/font/google`** | Fuentes self-hosted automáticamente; sin FOUT. |

**Sin:** Redux/Zustand (estado local basta), GSAP (Framer Motion cubre todo), shadcn/ui (sobrediseño para 10 slides), backend (todo es estático).

### 3.2 Estructura de archivos

```
expediente-666/
├── app/
│   ├── layout.tsx           ← Root layout + fuentes + metadata + viewport
│   ├── page.tsx             ← Renderiza <GrainOverlay/> + <Deck/>
│   ├── fonts.ts             ← Inter + Cormorant Garamond + JetBrains Mono
│   └── globals.css          ← Tailwind + CSS variables + utilities custom
│
├── components/
│   ├── Deck.tsx             ← CLIENT — orquesta todo
│   ├── TopBar.tsx           ← CLIENT — progress bar animada
│   ├── DotNav.tsx           ← CLIENT — puntos laterales
│   ├── HelpHint.tsx         ← SERVER — hint estático de teclas
│   ├── GrainOverlay.tsx     ← SERVER — ruido + scanlines
│   ├── Reveal.tsx           ← CLIENT — wrapper Framer Motion
│   ├── Typewriter.tsx       ← CLIENT — reveal char-by-char
│   ├── AudioPlayer.tsx      ← CLIENT — FWD/REV + transcripción
│   ├── Waveform.tsx         ← CLIENT — canvas visualizer
│   └── sections/            ← 10 archivos, uno por slide. Todos CLIENT.
│       ├── HeroSection.tsx
│       ├── CrowleySection.tsx
│       ├── BeatlesSection.tsx
│       ├── StairwaySection.tsx
│       ├── HotelSection.tsx
│       ├── JudasPriestSection.tsx
│       ├── PMRCSection.tsx
│       ├── MKUltraSection.tsx
│       ├── ModernSection.tsx
│       └── ClosingSection.tsx
│
├── hooks/
│   ├── useKeyboardNav.ts    ← ←/→/Home/End/R/F
│   └── useAudioEngine.ts    ← AudioContext + bufferCache + reverseCache
│
├── lib/
│   ├── sections.ts          ← SECTIONS[] metadata (id, número, título, tiempo)
│   ├── audioUtils.ts        ← reverseBuffer() + placeholderBuffer()
│   └── cn.ts                ← clsx wrapper
│
├── public/audio/            ← stairway.mp3, hotel.mp3 (opcional)
│
├── package.json
├── tsconfig.json
├── next.config.mjs
├── tailwind.config.ts
├── postcss.config.mjs
├── vercel.json
├── README.md
└── CLAUDE.md                ← ESTE ARCHIVO
```

### 3.3 Flujo de renderizado

1. `app/layout.tsx` carga las 3 fuentes de Google (variables CSS: `--font-inter`, `--font-cormorant`, `--font-mono`), y renderiza `<body>` con `overflow-hidden h-screen`.
2. `app/page.tsx` renderiza `<GrainOverlay/>` (divs fixed con SVG noise + scanlines) y `<Deck/>`.
3. `<Deck/>` (client component):
   - Monta `<TopBar/>`, `<DotNav/>`, `<HelpHint/>`.
   - Renderiza las 10 secciones en orden dentro de un `<main>` con `scroll-snap-y` + `overflow-y-scroll`.
   - Usa `IntersectionObserver` con `threshold: 0.5` para detectar la sección activa y actualizar `currentIndex`.
   - `useKeyboardNav` llama `goTo(idx)` que hace `scrollIntoView` en el ref correspondiente.
4. Cada sección es full-screen (`min-h-screen`), con `scroll-snap-start scroll-snap-stop: always`.
5. Las animaciones de Framer Motion se disparan con `whileInView={...} viewport={{ once: true }}` — solo la primera vez que entra al viewport.

### 3.4 Convenciones de estilos (Tailwind)

**Tokens en `tailwind.config.ts`:**
- `bg: #07070a` — fondo base casi negro
- `ink: #ece6dc` — texto principal (hueso)
- `ink-dim: #8a8178` — secundario
- `accent: #dc2626` — rojo sangre (acciones importantes)
- `accent-dim: #7f1414` — rojo oscurecido para bordes
- `paper: #f3ead4` — fondo de documentos (Judas Priest, MKUltra)
- `paper-ink: #12100c` — texto sobre paper
- `gold: #b99a5b` — enfatizado cálido (énfasis secundario)

**Fuentes:**
- `font-serif` → Cormorant Garamond (titulares grandes, blockquotes)
- `font-mono` → JetBrains Mono (date marks, labels, código-feel)
- `font-sans` → Inter (body)

**Animaciones custom en tailwind.config:**
- `animate-grain-shift` — grano de película
- `animate-stamp-pulse` — sellos que pulsan
- `animate-glitch` — text-shadow glitch en palabras clave
- `animate-pulse-red` — botón activo de audio
- `animate-marquee` — scroll infinito (no usado actualmente pero disponible)

**Clases utility custom en `globals.css`:**
- `.paper-doc` — fondo papel + sombra dramática
- `.redact` — barra negra con hover reveal
- `.ticks` — esquinas industriales (antes/after pseudos)
- `.glitch-hover` — efecto glitch en hover con data-text
- `.crt-scan` — línea roja de escaneo

### 3.5 Audio engine (`hooks/useAudioEngine.ts`)

```ts
const { play, stop, playingKey, getAnalyser } = useAudioEngine();

play({ url: "/audio/stairway.mp3", direction: "fwd" | "rev" });
```

**Cómo funciona:**
1. Primera llamada crea un `AudioContext` (lazy, en `getCtx()`).
2. `loadBuffer(url)` hace `fetch` + `decodeAudioData`, lo cachea en `bufferCache`.
3. Si `url` no existe / falla la decodificación → `placeholderBuffer()` (tono generado).
4. Para "rev", `reverseBuffer(ctx, buffer)` crea un nuevo `AudioBuffer` con cada canal invertido (`dst[i] = src[len-1-i]`), cacheado en `reverseCache`.
5. Cada `play` detiene el source actual, crea uno nuevo, lo conecta a un `AnalyserNode` (para waveform) → `GainNode` → `destination`.
6. `playingKey = "${url}::${direction}"` — `AudioPlayer` lo usa para saber qué botón está activo.
7. `getAnalyser()` expone el analyser vivo para que `<Waveform/>` pinte en canvas.

**Formato audio:**
- Los archivos van en `public/audio/` → servidos como `/audio/...`.
- MP3 12-20 segundos es el sweet spot (lo suficiente para que la transcripción sea convincente, no tanto que aburra).
- La CORS está abierta en `vercel.json` para ese path.

### 3.6 AudioPlayer + Waveform

```tsx
<AudioPlayer
  url="/audio/stairway.mp3"
  title="FRAGMENTO · ..."
  subtitle="Reproduce en ambas direcciones"
  reverseTranscript={<>texto que aparece con AnimatePresence al tocar REV</>}
  compact={false} // true para el slide Hotel
/>
```

`<Waveform analyser={} active={} />`:
- Si `active && analyser`, corre un `requestAnimationFrame` que llama `analyser.getByteTimeDomainData()` y dibuja en canvas (rojo con shadow blur).
- Si `!active`, dibuja una waveform estática pseudo-aleatoria con tick marks — "estado de espera".
- Maneja DPR (device pixel ratio) y resize en window.

### 3.7 Animaciones por sección (qué hace cada una)

| Sección | Elementos animados |
|---------|-------------------|
| **Hero** | Stamp pulsante con rotación inicial; 4 líneas del titular con delay escalonado (0.2/0.6/1.1/1.5s); línea horizontal roja que baja repetidamente; Typewriter en el cierre del párrafo (delay 2.8s, speed 40ms); arrow-down que rebota. |
| **Crowley** | Retrato SVG con ojos circulares en rojo que parpadean en loop; card tilt on hover (`whileHover={{ rotateZ: 2, scale: 1.02 }}`); `<Reveal>` secuencial en 5 elementos del texto. |
| **Beatles** | Cassette SVG con 2 reels en `motion.div` rotando a `±360°` en loop; `<Reveal>` para párrafos; pistas (clues) en `<motion.li>` con x-slide y stagger. |
| **Stairway** | `<AudioPlayer>` con waveform vivo; grid de 4 dossier-items con border industrial; todo envuelto en `<Reveal>` con delays crecientes. |
| **Hotel** | Ventana 3×3 de cuadrados. El central revela silueta SVG (head + body) al hover del padre (`group` de Tailwind, `opacity-0 group-hover:opacity-100`). Los cuadrados se ponen rojos al hover individual. Timeline con `motion.li` animadas. |
| **Judas Priest** | Documento papel con entrada `rotate: 1 → 0`; stamp "EXHIBIT A" rotando 3°; párrafos con opacity-reveal escalonado; quote block scale-reveal; firma SVG con `motion.path` dibujándose (`pathLength: 0 → 1`, duración 2s, delay 2s). |
| **PMRC** | Sticker con entrada `rotateY: 90 → 0` (flip 3D), hover `rotateY: 12, rotateX: -5, scale: 1.06`; Filthy 15 items con stagger. |
| **MKUltra** | Documento desclasificado con stamp "DECLASSIFIED" rotando -6°; párrafos con opacity reveal; palabras redactadas con `.redact` class (hover reveal); quote final con `<Reveal delay={1400}>`. |
| **Modern** | 3 mini-cards con hover lift (`whileHover={{ y: -6 }}`); lista de muertes en línea con separadores `·` rojos. |
| **Closing** | Glow central pulsante en loop (scale 1 → 1.15); 4 párrafos con reveal en secuencia (0.5 → 1 → 1.5s); último párrafo con `filter: blur(6px) → blur(0px)`; línea inferior que se dibuja (width 0 → 60%). |

---

## 4. Convenciones / patrones

### 4.1 Cliente vs servidor
- Todas las sections son **client components** (usan Framer Motion).
- `HelpHint`, `GrainOverlay` son **server components** (puro JSX estático).
- `Deck` es cliente (maneja refs, observer, teclado).

### 4.2 Rutas de importación
- Siempre usar **alias `@/`** para imports cross-carpeta:
  - `@/components/...`, `@/hooks/...`, `@/lib/...`
- Imports relativos **solo** entre componentes del mismo nivel (ej: `"../AudioPlayer"` desde `sections/`).

### 4.3 `<Reveal>` vs `motion.*` directo
- **Usa `<Reveal>`** para animaciones simples de entrada (fade + slide up, 1 elemento).
- **Usa `motion.*` directo** cuando necesitas:
  - `whileHover`, `whileTap`, gestos
  - Stagger children con `staggerChildren`
  - Valores custom (rotate, scale, pathLength)
  - Orquestación compleja

### 4.4 Naming
- Componentes: PascalCase (`HeroSection.tsx`, `AudioPlayer.tsx`).
- Hooks: camelCase con prefijo `use` (`useAudioEngine.ts`).
- Utils: camelCase (`audioUtils.ts`, `cn.ts`).
- Tipos exportados: PascalCase (`Direction`, `SectionMeta`).

### 4.5 Responsive
- Mobile-first con Tailwind breakpoints (default → `md:` es 768px).
- `DotNav` y `HelpHint` se ocultan en mobile (`hidden md:flex`).
- Splits de 2 columnas colapsan a 1 col en mobile (`grid md:grid-cols-[1.2fr_1fr]`).
- Padding reducido en mobile (`px-6 md:px-20`).

---

## 5. Cómo extender el proyecto

### 5.1 Agregar una nueva sección

1. Crear `components/sections/NuevaSection.tsx` (client component, mínimo `"use client"` + un `export default`).
2. Agregar entrada a `lib/sections.ts`:
   ```ts
   { id: "nueva", number: "10", title: "Nueva", time: 60 },
   ```
3. Importar y agregar al array `SECTION_COMPONENTS` en `components/Deck.tsx`.
4. Probar con `npm run dev`.

### 5.2 Agregar un nuevo AudioPlayer

```tsx
<AudioPlayer
  url="/audio/nombre.mp3"
  title="Título · Clip"
  subtitle="opcional"
  reverseTranscript={<>Lo que dice al revés</>}
  compact={true}  // si está en layout apretado
/>
```

Poner el mp3 en `public/audio/nombre.mp3`. Si no existe → placeholder automático.

### 5.3 Crear una animación custom reutilizable

Si la misma animación se repite en 3+ lugares, muévela a un componente en `components/`. Ejemplo:

```tsx
// components/StampReveal.tsx
"use client";
import { motion } from "framer-motion";
export default function StampReveal({ text, rotate = -6, delay = 0 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, rotate: 0, scale: 0.6 }}
      whileInView={{ opacity: 0.85, rotate, scale: 1 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      className="font-mono text-[11px] tracking-[0.35em] text-accent border-2 border-accent px-4 py-2"
    >
      {text}
    </motion.div>
  );
}
```

### 5.4 Cambiar colores / tono

Tocar solo `tailwind.config.ts` en el objeto `colors`. Las 10 secciones usan clases abstractas (`text-accent`, `bg-bg`) — cambiar el token propaga a todo.

### 5.5 Agregar una pista de fondo continua

Descomentar/crear en `Deck.tsx` un `<audio loop autoPlay>` controlado por ref. Recordar que navegadores requieren interacción antes de `audio.play()` — usar un botón "Activar audio" en Hero o un gesture handler.

### 5.6 Debugging de animaciones

Si una animación no se dispara:
1. Verifica que el componente sea client (`"use client"` al tope).
2. `viewport={{ once: true, amount: 0.3 }}` — `amount` es el % del elemento visible para disparar. Baja a `0.1` si un elemento alto nunca llega al 30%.
3. Revisa que no haya `opacity: 0` o `visibility: hidden` conflictivos.

---

## 6. Scripts

```bash
npm run dev     # http://localhost:3000
npm run build   # compilación producción
npm run start   # servir el build
npm run lint    # ESLint (config de Next)
```

---

## 7. Deploy en Vercel

### Opción A — CLI
```bash
npm i -g vercel
vercel           # link inicial
vercel --prod    # push producción
```

### Opción B — GitHub + Vercel
1. `git init && git add . && git commit -m "Initial"`
2. Crear repo en GitHub, push.
3. https://vercel.com/new → importar repo → Deploy. Vercel detecta Next.js.

**Notas Vercel:**
- `vercel.json` sólo define headers CORS para `/audio/`. No necesitas nada más.
- Variables de entorno: ninguna requerida.
- Build time esperado: ~40 seg.

---

## 8. Gotchas conocidos

- **Autoplay de audio bloqueado**: los navegadores requieren un click del usuario antes de reproducir. El primer click en `▶ NORMAL` llama `audioContext.resume()` (ya está implementado en `useAudioEngine.ts`).
- **Path alias en producción**: Si mueves archivos, verifica que `tsconfig.json` siga teniendo `"paths": { "@/*": ["./*"] }`.
- **`viewport` metadata**: Next.js 14 movió `themeColor` fuera de `metadata`. Está en `export const viewport` en `app/layout.tsx`.
- **`IntersectionObserver` en scroll horizontal**: No aplica aquí, pero si cambias a un scroll horizontal, pasa el `root` correcto o usa otro threshold.
- **Fuentes que no cargan offline**: `next/font` las self-hostea. Pero si hay error en build, borra `.next/` y reintenta.

---

## 9. Deliverables paralelos (fuera de este repo)

Al iniciar el proyecto se generaron también:

1. `outputs/investigacion_backmasking.md` — documento de investigación completo, 20 KB, con estructura sugerida de slides y tips para presentar. Tiene todas las fuentes (30+ URLs).
2. `outputs/sitio-backmasking/` — **primera versión del sitio en HTML/CSS/JS vanilla** (sin framework). Se migró a Next.js en este repo. Sirve como referencia visual si algo del diseño se pierde al editar.

---

## 10. TODO / ideas futuras

- [ ] Agregar clips reales de audio (Stairway y Hotel) en `public/audio/`.
- [ ] Sound effects sutiles al cambiar slide (whoosh, static blip) — Tone.js o Howler.
- [ ] Modo mobile: considerar swipe gestures (hammer.js o implementación manual).
- [ ] Dark-on-light mode opcional para imprimir (si alguna vez lo quieren en PDF).
- [ ] Persistir el slide actual en URL hash (`#s3`) para compartir links directos.
- [ ] Traducir a inglés (hay audiencia internacional en algunas fiestas).
- [ ] Easter egg: combinación de teclas secreta revela un slide extra con el disclaimer "esto es entretenimiento".

---

## 11. Contacto de memoria / continuidad

Si Claude Code recoge este proyecto en sesión futura:

- El tono está **deliberadamente sobre-dramatizado**. No "corrijas" el dramatismo a menos que te lo pidan.
- Los hechos marcados como "verificables" en la investigación arriba son reales y documentados — no los alteres.
- Las interpretaciones conspirativas (ej. "al revés se oye X", "el cambio a 440 Hz fue por la CIA") están disputadas — son parte del juego teatral.
- El usuario (Ivan) presenta esto en una **fiesta**, no en un contexto académico. Si sugiere agregar contenido, asume intención de entretenimiento.
- Si el usuario pide un nuevo tema de conspiración (mismo formato de presentación), este sitio es la plantilla ideal — solo hay que cambiar las 10 secciones.