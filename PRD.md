# PRD — La Chaza Radio: MVP de Validación Técnica

## Propósito de este MVP

Este documento define el alcance mínimo de la primera versión de La Chaza Radio. El objetivo **no es lanzar un producto terminado**: es validar la viabilidad técnica del concepto central —tracking facial + overlay 3D + audio en el navegador— y generar estimaciones confiables de esfuerzo y costo para un desarrollo de producción posterior.

Al completar este MVP se deberán poder responder:

- ¿Funciona la combinación cámara + MediaPipe + WebGL en hardware de gama media sin saturar la CPU?
- ¿Puede un modelo 3D posicionarse de forma convincente sobre el rostro del usuario en tiempo real?
- ¿Reproduce el audio sin interrupciones bajo esa carga combinada?

---

## Alcance

La experiencia corre íntegramente en el navegador (Chrome, versión actual) en dispositivos de escritorio con cámara. El usuario activa su cámara, un sistema de seguimiento facial superpone auriculares virtuales sobre su rostro, y puede explorar y reproducir una colección pequeña de piezas sonoras.

### Incluido en este MVP

- Pantalla de bienvenida con botón para iniciar y solicitud de permiso de cámara
- Feed de cámara en vivo con modelo 3D de auriculares alineado al rostro en tiempo real
- Navegador de 3–5 piezas sonoras con controles de play/pause y cambio de pieza
- Experiencia alternativa funcional cuando el usuario deniega el acceso a cámara (mismas piezas, sin tracking)

### Fuera del alcance de este MVP

- Cuentas de usuario, autenticación o perfiles
- Almacenamiento de progreso o marcadores
- Funcionalidades sociales, comentarios o compartir
- Grabación de audio o transmisión en vivo
- Aplicaciones móviles o layout responsive
- Compatibilidad con Safari, Firefox o Edge
- Accesibilidad completa (WCAG)
- CDN, backend, base de datos o analytics
- Diseño visual final o identidad de marca

---

## Flujos de usuario

### Flujo principal

1. Usuario accede al sitio y encuentra una breve introducción
2. Hace clic en "Iniciar"
3. El navegador solicita permiso de cámara
4. Usuario concede el permiso → feed de cámara activo, auriculares 3D visibles sobre el rostro
5. Interfaz de navegación sonora visible sobre la imagen
6. Usuario selecciona una pieza → audio se reproduce
7. Usuario puede pausar, reanudar o cambiar de pieza
8. Experiencia termina cuando el usuario cierra la página

### Flujo alternativo: cámara denegada

1. Usuario rechaza el permiso de cámara
2. Sistema muestra lista de piezas sonoras y reproductor estándar (sin tracking, sin 3D)
3. Mismas piezas disponibles, mismos controles

### Flujo alternativo: dispositivo no compatible

El sistema detecta ausencia de soporte para cámara o WebGL y presenta directamente la experiencia degradada de audio.

---

## Criterios de aceptación

### Iteración 1 — Cámara + Tracking + Overlay placeholder

- Un objeto 3D (cubo de color) sigue visiblemente el rostro al mover la cabeza (latencia < 1 s)
- FPS en Chrome > 24 en laptop de prueba
- CPU en Chrome Task Manager < 80% con cámara + ML + WebGL activos

### Iteración 2 — Modelo de auriculares real

- Modelo `audifonos.glb` visible "sobre" la cabeza en ≥ 80% del tiempo de sesión
- Sin drift visible al rotar la cabeza ±30 grados
- Test con 3 personas, 90 segundos cada una

### Iteración 3 — Audio + integración completa

- Las 3 piezas (`PROMOSangreFeySustancia.mp3`, `PROMOentreBIENESyRAICES.mp3`, `PROMOlaSalaenlaRadio.mp3`) reproducen hasta el final sin glitches, pops ni pausas involuntarias
- FPS no cae por debajo de 18 con audio activo
- Cambio de pieza sin recargar la página
- Experiencia de fallback (cámara denegada) reproduce las mismas piezas correctamente
- CPU < 85% con todos los sistemas activos simultáneamente

---

## Métricas de validación (MVP)

Para este MVP las métricas son funcionales, no de negocio. No existe backend para registrar datos de usuario.

- La cámara se activa correctamente en el flujo principal
- El overlay 3D es visualmente creíble (criterio cualitativo, evaluado por el equipo)
- El audio se reproduce sin errores perceptibles
- El fallback es funcional para quien no concede permisos

Las métricas de negocio (tasa de aceptación de cámara, tiempo de sesión, piezas por sesión, tasa de finalización) son objetivos de producción y requieren instrumentación con backend.

---

## Lo que este MVP no define

- Diseño visual final ni sistema de diseño
- Identidad de marca digital (tipografía, colores, motion)
- Contenido editorial definitivo de las piezas sonoras
- Estrategia de distribución o marketing
- Modelo de negocio o monetización
