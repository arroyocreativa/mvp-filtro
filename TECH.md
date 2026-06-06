
# TECH — Especificación técnica

## Resumen
Este documento resume el stack, las librerías recomendadas, la arquitectura y las decisiones técnicas para la experiencia web inmersiva "La Chaza Radio" descrita en `PRD.md` y `README.md`.

## Stack recomendado
- Frontend: React + TypeScript (Vite como bundler / dev server).
- Render 3D: Three.js o React Three Fiber (R3F) para gestionar el modelo de auriculares y la superposición WebGL.
- Seguimiento facial: MediaPipe Face Mesh (p. ej. @mediapipe/face_mesh) o la versión WebAssembly/WebGL de FaceMesh; alternativa ligera: face-api.js.
- Audio: Web Audio API para control fino; opcional: Howler.js para compatibilidad y manejo sencillo de reproducción.
- Estado y utilidades: React Context o Zustand (ligero), y libraries para rutas si hacen falta (React Router).
- Build / Dev: Vite, ESLint, Prettier, Husky (hooks) y TypeScript.
- Hosting: Sitio estático (Netlify, Vercel, Cloudflare Pages) o almacenamiento de assets en S3 + CDN.

## Compatibilidad de navegadores (mínimos recomendados)

Se recomienda dar soporte, como mínimo, a las siguientes versiones o superiores:

- Chrome 91+
- Edge 91+
- Firefox 89+
- Safari 14+ (iOS 14+)

Estas versiones garantizan disponibilidad de `getUserMedia`, WebGL 1.0+ y soporte razonable para WebAssembly.

## Librerías principales (motivo)
- `react` + `react-dom` + `typescript`: productividad, ecosistema y tipado.
- `vite`: arranque rápido y HMR, output optimizado.
- `three` o `@react-three/fiber`: render 3D eficiente; R3F si usas React para integrar escenas 3D con componentes.
- `@react-three/drei`: utilidades y loaders (GLTFLoader) que aceleran el desarrollo 3D.
- `@mediapipe/face_mesh` o `@tensorflow-models/face-landmarks-detection`: preciso y optimizado para tracking facial en navegador.
- `howler` (opcional) o directamente `AudioContext` (Web Audio API) para gestión de mezcla, crossfades y control de latencia.
- `zustand` (opcional): estado global ligero para la UI y control de reproducción.
- `workbox` (opcional): Service Worker para cache de assets y experiencia offline degradada.

## Arquitectura propuesta
- SPA estática orientada al cliente. Todo el render y la lógica de tracking ocurren en el cliente para minimizar latencia y preservar la experiencia inmersiva.
- Assets de audio y modelos 3D servidos desde CDN o bucket público (S3/Cloudfront) para reducir latencia.
- Flujo:
	1. Landing -> petición explícita de permiso de cámara.
	2. Si se concede: inicializar detector facial en un Worker o hilo separado (si la librería lo permite), arrancar cámara y render WebGL con auriculares 3D.
	3. Si se deniega o no hay compatibilidad: cargar UI degradada (lista de audios + reproductor estándar).
- Separación de responsabilidades:
	- `ui/`: componentes de navegación y controles.
	- `scene/`: composición 3D y adaptadores de modelo.
	- `tracking/`: inicialización y normalización de datos de FaceMesh.
	- `audio/`: gestión y APIs de reproducción (Web Audio abstractions).

## Decisiones técnicas clave
- TypeScript: seguridad de tipos y mejor mantenibilidad.
- React + Vite: equilibrio entre productividad y tamaño del bundle.
- Three.js vs R3F: usar R3F si se opta por React (mejor integración), Three.js puro si se busca control máximo y reducir abstracciones.
- Face tracking: MediaPipe Face Mesh como primera opción por precisión y rendimiento; usar WebAssembly/WebGL y offload a Web Worker si es posible.
- Modelos 3D: usar glTF 2.0 (Binario .glb) optimizado y con LOD (niveles de detalle) para móviles.
- Performance:
	- Lazy-load del runtime de tracking y del paquete 3D tras la autorización de cámara.
	- Deshabilitar antialiasing y reducir render target en dispositivos móviles.
	- Limitar la tasa de detección (p. ej. 15-30 FPS) y aplicar suavizado temporal a la pose.
	- Usar texturas comprimidas y servir recursos via CDN.
- Seguridad y permisos:
	- Solicitar cámara solo tras acción explícita del usuario.
	- Servir la web por HTTPS (requisito de getUserMedia).
- Accesibilidad / Fallback:
	- Implementar experiencia degradada sin cámara: navegación y reproductor de audio clásico.
	- Controles de teclado, lectura por screen readers y etiquetas ARIA para la UI.

## Estructura de carpetas sugerida

```
src/
├─ components/       # UI reactiva
├─ scene/            # escenas R3F / Three helpers
├─ tracking/         # adaptadores FaceMesh, worker
├─ audio/            # envoltorios WebAudio / Howler
├─ assets/           # referencias a modelos y audio (no binarios grandes)
├─ pages/            # landing / experiencia / fallback
└─ main.tsx
```

## Entregables y despliegue
- Generar build optimizado con Vite: `npm run build`.
- Desplegar en Netlify / Vercel / Cloudflare Pages para HTTPS y CDN.
- Si los assets de audio son grandes o numerosos, alojarlos en S3 + CloudFront y usar pre-signed URLs si se requiere control de acceso.

## Testing y QA
- Pruebas manuales en navegadores objetivo: Chrome, Edge, Safari, Firefox (mobile y desktop).
- Lighthouse para performance y accesibilidad.
- Validar permisos de cámara y experiencia degradada.

## Riesgos y mitigaciones
- Tracking inconsistente en dispositivos antiguos: ofrecer fallback sin tracking.
- Consumo de CPU por modelos ML: limitar frecuencia de inferencia y usar Web Worker.
- Latencia en audio: usar Web Audio API y cargar/pre-cache de buffers.

## Próximos pasos técnicos
- Prototipo mínimo: página que pida cámara, muestre feed y posicione un modelo 3D sencillo.
- Integrar detección facial básica (MediaPipe) y mapear 3-4 puntos para posicionar auriculares.
- Añadir reproductor de audio con dos o tres piezas y controles básicos.

---

Si quieres, aplico estos cambios en `TECH.md` y preparo un `package.json` mínimo con las dependencias sugeridas para partir rápido.
