# Casita Chispa

Un mundo de juegos para niños y niñas de 3 a 8 años, inspirado en el estilo de los juegos de Toca Boca: ilustración plana, colorida, personajes grandes y expresivos, sin texto obligatorio, sin puntajes, sin relojes y sin final.

Todo el arte es original, dibujado con SVG y animado con código. No se usó ningún recurso, sprite ni personaje de Toca Boca.

Funciona **100 % sin conexión** en una PC con Windows y un navegador moderno (Edge o Chrome). No envía datos a ningún lado.

![El Barrio](capturas/01-barrio.png)

| | |
|---|---|
| ![Vestidor](capturas/02-vestidor.png) | ![Salón Mágico](capturas/04-salon-listo.png) |
| ![Heladería](capturas/06-heladeria-probar.png) | ![Mi Casa](capturas/07-casa.png) |

---

## Cómo jugar

- **Doble clic en `Jugar Casita Chispa.bat`**: abre el juego en una ventana sin pestañas ni barra de direcciones (modo app de Edge/Chrome). Si querés salir, `Alt + F4` o `Esc`/`F11` según el navegador.
- También podés abrir directamente `index.html` con doble clic.
- El botón redondo con el dibujo de pantalla (arriba a la derecha) pone pantalla completa.
- El botón con la nota musical activa o silencia todo el sonido (efectos y música).

### El Barrio (pantalla principal)

- Tres lugares para entrar: **Mi Casa**, **Salón Mágico** y **Heladería**.
- Los cuatro personajes de la parte inferior son la "familia" del juego. Tocá cualquiera (o el lápiz) para abrir el **Vestidor**.
- El gatito también responde si lo tocás.

### Vestidor

- Elegí **Pelo** (8 peinados), **Color** (8 colores), **Caras** (6 expresiones), **Extras** (corona, lazo, flor, gafas, gafas de corazón, orejas de gato, estrellas, unicornio), **Ropa** (camiseta, vestido u overol y 8 colores) y **Piel** (6 tonos).
- El botón violeta del dado hace un cambio al azar.
- Los cambios se guardan solos: tus personajes quedan así en todas las escenas, incluso después de cerrar el juego.

### Salón Mágico

- Elegí a quién peinar tocando los avatares de arriba.
- Cambiá peinado, color, cara, accesorio y ropa con la bandeja de abajo.
- **Varita** (botón violeta): cambio sorpresa completo.
- **Secador** (botón turquesa): activalo y mantené apretado el mouse sobre el personaje para soplarle el pelo (hace viento, suena el secador y salen chispas).
- **¡Listo!** (botón verde): flash de cámara, confeti, cumplido y salto.

### Heladería

- Elegí el cliente arriba a la izquierda.
- Armá el helado: **Envase** (cono, vaso o copa), **Sabores** (fresa, chocolate, vainilla, menta, mango, arándano; hasta 4 bolas) y **Toppings** (chispas, salsa de chocolate, salsa de fresa, nube de crema, cereza, galleta, sombrillita y estrellitas). Los botones de topping se activan y desactivan; el de basura empieza de nuevo.
- **¡Probar!**: el helado vuela hasta el cliente, que lo sostiene, lo prueba y reacciona (con 4 bolas la fiesta es más grande).
- El timbre dorado del mostrador también suena.

### Mi Casa

Es la escena de juego libre:

- **Personajes**: arrastralos por la sala. Si los soltás sobre el sillón, se sientan (y si tocás a alguien sentado, se baja saltando). Tocá un personaje sin arrastrarlo para que salte y se ría. Los avatares de arriba agregan o sacan personajes de la sala.
- **Galletas**: arrastrá una galleta de la mesa a un personaje para darle de comer. Cuando se terminan, aparecen más.
- **Tele**: clic para cambiar de canal (gatito con pelota, cohete, baile... y apagada).
- **Radio**: prende música festiva; los personajes bailan y salen notas musicales.
- **Ventana**: cambia entre día y noche.
- **Lámpara**: prende y apaga la luz (de noche se nota más).
- **Planta**: tocá la maceta para que florezca.
- **Gatito**: se deja mimar.

### Para reiniciar los personajes

Si querés volver a los cuatro personajes originales: mantené **Mayúsculas** y apretá **R** dos veces seguidas (en menos de 1,6 segundos). Se reinician los peinados, colores y accesorios guardados.

---

## Para adultos: notas técnicas

- **Sin conexión**: no hay `fetch`, ni fuentes remotas, ni imágenes externas. La fuente *Fredoka* (licencia SIL Open Font License) está incrustada en `css/fredoka.css`; los sonidos y la música se sintetizan en vivo con WebAudio; el arte es SVG generado por código.
- **Privacidad**: no hay analíticas, cuentas, anuncios ni red. Lo único que se guarda es el aspecto de los cuatro personajes y el estado de silencio, en `localStorage` del navegador (clave `casita-chispa-v1`).
- **Archivos**:
  - `index.html` — estructura de la página.
  - `css/estilo.css` — estilos, animaciones y foco accesible; `css/fredoka.css` — fuente incrustada.
  - `js/arte.js` — paletas y todo el dibujo de personajes, gatito, plantas, iconos.
  - `js/sonido.js` — efectos y tres melodías sintetizadas.
  - `js/juego.js` — estado, guardado, transiciones, editor de personaje reutilizable, confeti/burbujas y controles.
  - `js/escenas/barrio.js`, `salon.js`, `heladeria.js`, `casa.js` — cada lugar con su arte y sus interacciones.
  - `Jugar Casita Chispa.bat` — lanzador para Windows.
  - `capturas/` — capturas de referencia de cada pantalla.
- **Cómo modificar cosas**:
  - Colores, peinados, ropa y accesorios: en `js/arte.js` (`COLORES`, `PELOS`, `ROPAS`, `PELO_ATRAS`, `PELO_FRENTE`, `EXTRAS_SVG`, `CREW_INICIAL`).
  - Frases de los clientes y del salón: buscar `Fx.burbuja` en `js/escenas/`.
  - Sabores y toppings: en `js/escenas/heladeria.js` (`SABORES`, `ORDEN_SABORES`, `TOPPINGS`).
  - Música: patrones en `js/sonido.js` (`TEMAS`).
- **Rendimiento**: pensado para pantallas 16:9 (se ve perfecto en 1280×720, 1920×1080 y 2560×1440). En relaciones de aspecto distintas (4:3, portátiles viejas, etc.) el escenario se escala y aparecen barras del color de fondo. En 1024×768 y 844×390 se probó que sigue siendo jugable y los clics responden bien.
- **Accesibilidad**: botones con `role="button"`, etiquetas en español, foco visible, activación con `Enter`/`Espacio` y soporte de `prefers-reduced-motion` (desactiva animaciones infinitas y transiciones).
- **Compatibilidad**: probado con Microsoft Edge 159 (Chromium) en Windows. Debería funcionar igual en Chrome y en versiones recientes de Edge/Firefox.
- **Probar sin navegador visible (opcional)**: se puede servir con cualquier servidor estático, por ejemplo `python -m http.server 8080` dentro de la carpeta y abrir `http://localhost:8080/`.

## Sobre el arte y los sprites

Los personajes y escenarios se dibujaron como vectores SVG hechos a mano en código, con una paleta propia y formas redondeadas al estilo "Toca": cabeza grande, ojos y boca simples, colores planos, sombras suaves y cero texto obligatorio. Se eligió este camino en lugar de sprites descargados o generados por IA porque:

1. Se ven nítidos en cualquier tamaño de pantalla y pesan muy poco.
2. Permiten cambiar peinados, colores, ropa y expresiones en tiempo real (algo imposible con una imagen plana).
3. No dependen de licencias de terceros ni de conexión a internet.
4. Mantienen un estilo coherente en todas las pantallas.

Si en el futuro querés sumar ilustraciones generadas o de bancos gratuitos, se puede usar `free_image.py` (Pollinations, sin clave) o bancos como Kenney, OpenGameArt o itch.io, revisando siempre la licencia y manteniendo el mismo tratamiento plano para que no se rompa la estética. Los recursos de Toca Boca son propiedad de Toca Boca AB y no se usaron.

## Créditos

- Código, arte SVG, sonidos y música: hechos a medida para este proyecto.
- Tipografía: **Fredoka** (SIL Open Font License 1.1).
- Inspiración de estilo y filosofía de juego: los juegos de Toca Boca (sin afiliación ni recursos oficiales).
