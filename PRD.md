# PRD — La Chaza Radio: Experiencia Web Inmersiva

## Alcance

La Chaza Radio será una experiencia web interactiva accesible desde navegadores modernos en dispositivos de escritorio y móviles con acceso a cámara. La aplicación tendrá como propósito principal permitir que los usuarios exploren contenidos sonoros de La Radio en Acción mediante una interfaz inmersiva basada en visión por computador y elementos gráficos superpuestos sobre la imagen de cámara.

La experiencia comenzará con una pantalla de bienvenida que introduce brevemente el proyecto y solicita autorización para acceder a la cámara del dispositivo. Una vez concedido el permiso, se activará el sistema de seguimiento facial y se visualizará un modelo tridimensional de auriculares alineado con la cabeza del usuario en tiempo real.

Sobre la imagen de cámara se desplegará una interfaz gráfica que permitirá navegar entre una colección curada de piezas sonoras. Cada pieza estará representada mediante elementos visuales interactivos que faciliten la exploración y selección del contenido. El usuario podrá reproducir, pausar y cambiar de audio sin abandonar la experiencia principal.

La primera versión del proyecto contempla exclusivamente la reproducción de contenidos preexistentes suministrados por La Radio en Acción. No se incluye creación de cuentas, personalización de perfiles, almacenamiento de progreso, funcionalidades sociales, comentarios, grabación de audio ni transmisión en vivo. Tampoco se contempla el uso de realidad aumentada nativa ni aplicaciones móviles dedicadas; toda la experiencia deberá ejecutarse desde el navegador.

El sistema deberá funcionar adecuadamente en las versiones recientes de Chrome, Edge, Safari y Firefox, priorizando una experiencia fluida en dispositivos con soporte para las APIs de cámara (getUserMedia) y aceleración gráfica compatible con WebGL.

---

## Flujos de Usuario

### Flujo principal

El usuario accede a la landing page y encuentra una breve introducción a la experiencia.

Selecciona la opción para comenzar.

El sistema solicita permiso para utilizar la cámara.

Una vez autorizado el acceso, se activa la vista de cámara y comienza el seguimiento facial.

Los auriculares virtuales aparecen posicionados sobre el rostro del usuario.

La interfaz de navegación sonora se despliega sobre la imagen.

El usuario explora las piezas disponibles.

Selecciona una experiencia sonora.

El audio comienza a reproducirse.

Durante la reproducción, el usuario puede:

* Pausar o reanudar el audio.
* Cambiar a otra pieza sonora.
* Regresar a la navegación principal.
* Continuar explorando otros contenidos.

La experiencia concluye cuando el usuario abandona la página o cierra la sesión.

### Flujo alternativo: acceso a cámara denegado

El usuario accede a la experiencia.

El navegador solicita acceso a la cámara.

El usuario rechaza el permiso.

El sistema presenta una alternativa de navegación sin seguimiento facial ni superposición de auriculares.

El usuario puede continuar explorando y reproduciendo los contenidos sonoros mediante una interfaz simplificada.

### Flujo alternativo: dispositivo no compatible

El sistema detecta ausencia de soporte para cámara, WebRTC o capacidades gráficas mínimas.

Se presenta una versión degradada de la experiencia basada únicamente en navegación y reproducción de audio.

---

## Criterios de Éxito

El proyecto se considerará exitoso si logra que la tecnología de cámara y seguimiento facial funcione como una mediación natural para incentivar la exploración sonora, sin convertirse en el foco principal de la experiencia.

### Criterios funcionales

* La activación de cámara ocurre correctamente en navegadores compatibles.
* El modelo de auriculares se posiciona de forma estable sobre el usuario.
* La navegación entre contenidos es fluida y comprensible.
* Los audios se reproducen sin interrupciones atribuibles a la interfaz.
* Existe una experiencia alternativa funcional para usuarios que no concedan permisos de cámara.

### Criterios de experiencia

* El usuario comprende en menos de 30 segundos cómo interactuar con la plataforma.
* La relación entre imagen personal, auriculares virtuales y escucha resulta intuitiva.
* La experiencia comunica claramente la identidad experimental y sonora de La Radio en Acción.
* La interacción fomenta la exploración de múltiples contenidos en una misma sesión.

### Métricas sugeridas

* Porcentaje de usuarios que aceptan el acceso a cámara.
* Tiempo promedio de permanencia en la experiencia.
* Número promedio de piezas sonoras reproducidas por sesión.
* Porcentaje de usuarios que reproducen más de un contenido.
* Tasa de finalización de escuchas.
* Porcentaje de usuarios que continúan utilizando la experiencia después de la primera reproducción.

### Criterio narrativo principal

Al finalizar la experiencia, el usuario debe percibir que no ha utilizado simplemente un reproductor de audio en una página web, sino que ha participado en un dispositivo de escucha diseñado para explorar el universo sonoro de La Radio en Acción.
