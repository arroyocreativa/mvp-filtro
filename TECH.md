# TECH — Especificación técnica (MVP de validación)

## Propósito de este documento

Este documento define las decisiones técnicas **comprometidas** para el MVP de validación de La Chaza Radio. El objetivo del MVP no es calidad de producción, sino responder tres preguntas concretas:

1. ¿Puede MediaPipe Face Mesh correr establemente junto a WebGL y cámara en un navegador?
2. ¿Es posible posicionar un modelo 3D de auriculares de forma convincente sobre el rostro usando landmarks?
3. ¿Reproduce Web Audio API audio sin interrupciones bajo esa carga combinada?

Las decisiones a continuación son **únicas y definitivas** para el MVP. No hay opciones alternativas pendientes de elegir.

---

## Stack (sin ambigüedad)

| Área | Decisión | Razón |
|---|---|---|
| Framework | React 18 + TypeScript + Vite | Iteración rápida, HMR, tipado |
| Render 3D | **React Three Fiber (R3F) + @react-three/drei** | Integración nativa con React; drei incluye GLTFLoader |
| Tracking facial | **@mediapipe/face_mesh** | Mayor precisión/rendimiento en navegador; WASM propio ya es threaded |
| Audio | **Web Audio API nativo** (sin librerías) | Suficiente para play/pause/seek en 3-5 piezas; cero dependencias extra |
| Estado | **React Context** | Una sola pantalla; Zustand es innecesario a esta escala |
| Routing | **Ninguno** | Render condicional en App.tsx reemplaza al router |
| Hosting | Netlify o Vercel (sitio estático) | HTTPS gratuito (requerido por getUserMedia) |

### Dependencias de producción

```json
{
  "react": "^18.3.0",
  "react-dom": "^18.3.0",
  "@react-three/fiber": "^8.17.0",
  "@react-three/drei": "^9.109.0",
  "three": "^0.167.0",
  "@mediapipe/face_mesh": "^0.4.1633559619"
}
```

### Dependencias de desarrollo

```json
{
  "typescript": "^5.5.0",
  "vite": "^5.4.0",
  "@types/three": "^0.167.0",
  "@vitejs/plugin-react": "^4.3.0"
}
```

---

## Compatibilidad de navegadores (MVP)

Solo Chrome en su versión actual. Cross-browser es un ítem de producción post-validación.

---

## Estructura de archivos

```
src/
  main.tsx
  App.tsx                    # Render condicional: Landing | Experience | Fallback
  hooks/
    useCamera.ts             # getUserMedia + estado de permiso ('pending' | 'granted' | 'denied')
    useFaceMesh.ts           # MediaPipe init + landmarks por frame
    useAudioPlayer.ts        # Web Audio API: load / play / pause / seek
  components/
    Landing.tsx              # Pantalla de bienvenida + botón "Iniciar"
    Experience.tsx           # Video + Canvas + AudioNavigator superpuestos
    Fallback.tsx             # Sin cámara: reutiliza AudioNavigator
    HeadphonesOverlay.tsx    # Escena R3F: audifonos.glb + pose desde landmarks
    AudioNavigator.tsx       # Lista de piezas + controles play/pause
  assets/
    audifonos.glb                        # Modelo optimizado < 500 KB
    logo.png                             # Logotipo del proyecto
    PROMOSangreFeySustancia.mp3          # Pieza 1
    PROMOentreBIENESyRAICES.mp3          # Pieza 2
    PROMOlaSalaenlaRadio.mp3             # Pieza 3
```

---

## El problema técnico más difícil

El bridge de coordenadas en `HeadphonesOverlay.tsx` es el punto de mayor riesgo. MediaPipe devuelve landmarks como `{ x, y, z }` normalizados a `[0, 1]` en el plano del video. Proyectarlos al espacio mundo 3D de R3F requiere:

1. Convertir `(x, y)` de `[0,1]` a NDC `[-1,1]`: `ndcX = x*2-1`, `ndcY = -(y*2-1)` (Y invertido)
2. Crear `THREE.Vector3(ndcX, ndcY, 0.5)` y llamar `.unproject(camera)` para obtener un punto en el near plane
3. Escalar Z usando la distancia inter-auricular (landmarks 234 y 454) como proxy de profundidad
4. Aplicar como `position` del modelo en `useFrame`

Los landmarks clave son: `10` (frente), `152` (mentón), `234` (oreja izq), `454` (oreja der).

---

## Configuración requerida: headers COOP/COEP

MediaPipe WASM puede requerir `SharedArrayBuffer`. Agregar en `vite.config.ts`:

```ts
server: {
  headers: {
    'Cross-Origin-Opener-Policy': 'same-origin',
    'Cross-Origin-Embedder-Policy': 'require-corp',
  }
}
```

Y en el archivo `_headers` de Netlify/Vercel para producción.

---

## CSS stack de Experience.tsx

```
position: relative
├── <video>              z-index: 0
├── <Canvas>             z-index: 1  (pointer-events: none)
└── <AudioNavigator>     z-index: 2
```

---

## Riesgos técnicos y cómo se validan

| Riesgo | Criterio de validación |
|---|---|
| CPU/GPU saturada (cámara + ML + WebGL) | FPS > 24 y CPU < 80% en laptop de gama media, Chrome Task Manager |
| Overlay 3D impreciso o con drift | Auriculares visibles "sobre" la cabeza ≥ 80% del tiempo en test con 3 usuarios, 90s c/u |
| Audio con glitches bajo carga combinada | Sesión continua de 5 min sin pops, sin caída de FPS por debajo de 18 con audio activo |

---

## Explícitamente fuera del MVP

- Zustand, Howler.js, React Router
- Web Workers manuales (MediaPipe WASM ya corre en thread propio)
- Service Worker / Workbox / cache offline
- LOD en modelo 3D
- Suavizado temporal avanzado (solo `lerp` factor 0.35 en `useFrame`)
- Safari, Firefox, Edge, móviles
- ARIA / accesibilidad completa
- CDN de assets (archivos locales vía Vite son suficientes para validación)
- Backend, API, base de datos, analytics

---

## Testing

Pruebas manuales en Chrome. Sin framework de testing para MVP.

- Iteración 1: cubo sigue el rostro, FPS > 24, CPU < 80%
- Iteración 2: modelo .glb sobre cabeza ≥ 80% del tiempo (3 usuarios × 90s)
- Iteración 3: audio sin glitches en sesión de 5 min; fallback funcional

---

## Estimación de esfuerzo

| Iteración | Foco | Días-desarrollador |
|---|---|---|
| 1 — Cámara + Tracking + Overlay placeholder | Bridge de coordenadas, validar carga CPU | 3 |
| 2 — Modelo .glb + precisión de pose | Reemplazar cubo, yaw/escala desde landmarks | 3 |
| 3 — Audio + integración completa | Web Audio, AudioNavigator, Fallback | 2 |
| **Total MVP** | | **8 días-desarrollador** |

1 desarrollador enfocado ≈ 2 semanas calendario. Con contexto switching ≈ 3 semanas.

---

## Post-validación: estimación para producción

Una vez validados los 3 riesgos, el camino a producción requeriría adicionalmente:

| Área | Días adicionales |
|---|---|
| Cross-browser (Safari, Firefox, Edge) | 3–5 |
| Responsive / mobile | 5–7 |
| CDN setup (S3 + CloudFront) | 1–2 |
| Accesibilidad (WCAG 2.1 AA) | 3–4 |
| Optimización de performance (LOD, profiling) | 3–5 |
| QA y pruebas con usuarios reales | 3–5 |
| **Total adicional** | **18–28 días-desarrollador** |
