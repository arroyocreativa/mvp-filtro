# La Chaza Radio — Experiencia Web Inmersiva

La Chaza Radio es una experiencia web interactiva concebida como una puerta de entrada al universo sonoro de La Radio en Acción. A través de una interfaz accesible desde el navegador, la propuesta invita a los visitantes a activar su cámara y convertirse en participantes activos de una experiencia de escucha que combina imagen, sonido e interacción en tiempo real.

La experiencia se construye a partir de un gesto: ponerse unos auriculares y escuchar. Al acceder al sitio, la cámara web captura la imagen del usuario y un sistema de seguimiento facial superpone sobre su rostro un modelo tridimensional de auriculares. El resultado es un efecto de espejo digital en el que la persona se observa a sí misma preparada para escuchar.

---

## Estado actual: MVP de validación técnica

Este repositorio contiene el **MVP de validación**, no el producto de producción. El objetivo es confirmar la viabilidad técnica del concepto antes de invertir en desarrollo completo.

Ver [PRD.md](PRD.md) para el alcance funcional y los criterios de aceptación.
Ver [TECH.md](TECH.md) para el stack comprometido, la arquitectura y las estimaciones de esfuerzo.

### Lo que se está validando

1. MediaPipe Face Mesh + WebGL + cámara en el navegador sin saturar la CPU
2. Modelo 3D de auriculares (`audifonos.glb`) posicionado de forma convincente sobre el rostro en tiempo real
3. Web Audio API reproduciendo audio sin interrupciones bajo esa carga combinada

### Plan de iteraciones

| Iteración | Entrega | Días-desarrollador |
|---|---|---|
| 1 | Cámara + tracking + cubo 3D sobre el rostro | 3 |
| 2 | Modelo .glb de auriculares con pose real | 3 |
| 3 | Audio + navegador de piezas + fallback completo | 2 |
| **Total** | | **8 días-desarrollador** |

---

## Contexto del proyecto

El proyecto se desarrolla para La Radio en Acción, una iniciativa dedicada a la exploración de formatos radiofónicos experimentales, narrativas sonoras y procesos de creación colectiva vinculados a la memoria, el territorio y las experiencias comunitarias.

Desde una perspectiva conceptual, el proyecto dialoga con ideas asociadas a la radio expandida, las narrativas transmedia, las interfaces performativas y las prácticas artísticas que utilizan tecnologías digitales para construir experiencias inmersivas. El uso de seguimiento facial y elementos tridimensionales no persigue un efecto tecnológico espectacular, sino la creación de una mediación mínima capaz de reforzar el vínculo entre la escucha y la presencia.
