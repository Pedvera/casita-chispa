# Casita Chispa

Un mundo de juegos para niños y niñas de 3 a 8 años, inspirado en el estilo de los juegos de Toca Boca: ilustración plana y colorida, personajes grandes y expresivos, sin texto obligatorio, sin puntajes, sin relojes y sin final.

Todo el arte es original, dibujado con SVG y animado con código. No se usó ningún recurso, sprite ni personaje de Toca Boca.

- **En la PC:** funciona **100 % sin conexión** con solo abrir `index.html` o `Jugar Casita Chispa.bat` (Windows + Edge/Chrome).
- **En el celular:** se puede jugar desde el link de GitHub Pages, instalar como app (PWA) y jugar sin conexión. La app Android y su workflow de compilación están en el repo (ver “APK Android” más abajo).

![El Barrio](capturas/01-barrio.png)

| | |
|---|---|
| ![Vestidor](capturas/02-vestidor.png) | ![Salón Mágico](capturas/04-salon-listo.png) |
| ![Heladería](capturas/06-heladeria-probar.png) | ![Mi Casa](capturas/07-casa.png) |
| ![Constructor de la casa](capturas/10-casa-diseno.png) | ![Piso de Navidad](capturas/11-casa-navidad.png) |
| ![Pantalla de inicio](capturas/12-inicio.png) | ![Mundo isométrico](capturas/16-mundo-isometrico.png) |
| ![Patio con lluvia](capturas/14-patio-lluvia.png) | ![Escuela editable](capturas/15-escuela.png) |

---

## Cómo jugar

### En la PC

- **Doble clic en `Jugar Casita Chispa.bat`**: abre el juego en una ventana sin pestañas (modo app de Edge/Chrome). Se cierra con `Alt + F4`.
- También podés abrir directamente `index.html` con doble clic.
- Arriba a la derecha: botón de **pantalla completa** y botón de **sonido** (activa o silencia todo).
- En el celular o tablet, el juego pide girar el teléfono (se juega en horizontal).

### En el celular

1. Abrí **https://pedvera.github.io/casita-chispa/** en Chrome (Android) o Safari (iPhone).
2. Para tenerlo como app: menú de Chrome → **“Instalar app” / “Agregar a pantalla de inicio”**; en iPhone: Compartir → **“Agregar a inicio”**.
3. La primera vez necesita internet; después queda guardado en el celular y se abre sin conexión, a pantalla completa y en horizontal.
4. **APK Android:** el proyecto Android (WebView offline, sin permisos de internet) está en `android/` y `.github/workflows/apk.yml` lo compila y lo publica en [Releases](https://github.com/Pedvera/casita-chispa/releases) con el tag `apk-v1.1`. Para que se compile, GitHub Actions tiene que poder ejecutarse en la cuenta (si aparece “account is locked due to a billing issue”, se destraba en GitHub → Settings → Billing and plans). Luego: pestaña **Actions → APK Android → Run workflow**. El archivo queda en `https://github.com/Pedvera/casita-chispa/releases/latest/download/CasitaChispa.apk`; se descarga en el celular, se abre y se acepta instalar de “origen desconocido”. Mientras tanto, la opción 2 (instalar la PWA desde Chrome) ya deja el juego como app con ícono y sin conexión.

### Pantalla de inicio

- Al abrir el juego aparece el nombre **Casita Chispa**, los cuatro personajes y el botón **¡Jugar!** para entrar al barrio.

### El Barrio: un mundo para recorrer

- El barrio es **más ancho que la pantalla y da vueltas** (se repite sin fin): deslizalo arrastrando el fondo, con la **rueda del mouse**, con las **flechas** de arriba o acercando el mouse a los bordes. Abajo hay puntitos que indican en qué parte del barrio estás.
- Edificios para entrar: **Mi Casa**, **Salón Mágico** y **Heladería** y la **Escuela** (editable); además hay una plaza con fuente, banco, faroles, árboles y flores.
- **Día/noche y clima también en el mundo:** arriba están los botones de **luna/sol** y de **clima** (sol → lluvia → nieve). De noche aparece la luna con estrellas y el barrio se ilumina con tonos nocturnos; con lluvia caen gotas y con nieve caen copos y se pone blanco el suelo. Se guarda junto con el resto del juego.
- **Entrar a un edificio:** al tocar una casita, primero se **acerca con una animación de zoom** y recién ahí se entra.
- Los cuatro personajes (junto a Mi Casa) abren el **Vestidor** al tocarlos; el gatito también responde.

### Vestidor (y Salón Mágico)

- **Pelo** (8 peinados), **Color** (8 colores), **Caras** (6 expresiones).
- **Extras** (12): corona, lazo, flor, gafas, gafas de corazón, orejas de gato, estrellas, unicornio, **gorro navideño, gorro de bruja y antifaz**.
- **Ropa**: 6 estilos (**camiseta, vestido, overol, pijama, superhéroe y brujita**) y 8 colores.
- **Piel**: 6 tonos.
- El dado violeta hace un cambio al azar. Todo se guarda solo y se mantiene en todas las escenas.

### Salón Mágico

- Elegí a quién peinar arriba a la izquierda y cambiá todo en vivo.
- **Varita** (violeta): cambio sorpresa. **Secador** (turquesa): activalo y mantené apretado sobre el personaje. **¡Listo!** (verde): flash, confeti y cumplido.

### Heladería

- Elegí cliente, **envase** (cono, vaso o copa), hasta 4 **bolas** entre 6 sabores y 8 **toppings**; apretá **¡Probar!** y el cliente recibe y prueba su helado. El timbre dorado suena.

### Escuela (editable)

- Edificio nuevo en el barrio: se entra con zoom + transición y usa el mismo motor que Mi Casa: **Jugar / Diseñar**, cámara, muebles arrastrables y guardado propio.
- Paquete **Escuela** (7 objetos): pizarrón (con 1+1=2), cartelera, reloj, pupitre (los personajes se sientan), globo terráqueo, pila de libros y mochila. En modo Diseñar se suman los paquetes Muebles, Fiesta y Escuela.
- Aula pre-armada con dos alumnos y útiles; se puede cambiar el fondo y sumar más muebles.

### Mi Casa: casa ancha con patio, ascensor, clima y constructor

La casa es **más ancha que la pantalla**: se recorre arrastrando el fondo, con la rueda del mouse, con las flechas de arriba, con el mouse en los bordes o (en pantallas táctiles) deslizando. Hay una **puerta al patio** y un **ascensor** al final de la casa (también se puede usar el botón + para crear pisos).

- Botón **Diseñar** (arriba al centro) entra al constructor; **Jugar** vuelve al modo de juego. Todo se guarda automáticamente.
- **Catálogo** con 6 paquetes y **53 objetos**:
  - **Muebles (17):** sillón, cama, mesa de galletas, mesa ratona, silla, sillón chico, tele con mueble, **ascensor**, **puerta al patio**, heladera, cocina, lámpara, planta con flores, radio, estante, alfombra y ventana.
  - **Navidad (8):** árbol, chimenea, Papá Noel, muñeco de nieve, regalos, trineo, corona navideña y guirnalda de luces.
  - **Halloween (8):** calabaza, fantasma, lápida, escoba mágica, gato negro, telaraña, caldero y monstruo.
  - **Mascotas (8):** casita de perro, perrito, gatito, conejito, pecera, rascador, cama de mascota y comedero.
  - **Fiesta (5):** torta, globos, piñata, banderines y parlante.
  - **Patio (7):** hamaca, pileta con patito, parrilla, mesa con sombrilla, reposera, columpio y farol de jardín.
- Tocá un objeto del catálogo y aparece; en modo Diseñar, tocá un mueble para **moverlo** y usar la barra de arriba: **duplicar, dar vuelta, agrandar, achicar y borrar**.
- **El Patio:** es un lugar al aire libre con cielo, sol, nubes, cerco, césped y flores, con sus propios muebles y personajes. Se entra con el botón verde del sol (a la derecha), con la **puerta al patio** o con la puerta que está en el patio para volver a la casa.
- **Varios pisos y ascensor:** con **+** agregás hasta **6 pisos** interiores y con los botones numerados cambiás de piso. El **ascensor** (tocándolo en modo Jugar) abre sus puertas y te lleva al piso siguiente. El tacho rojo quita un piso interior vacío. Cada piso tiene su fondo (Crema, Menta, Rosa, Lila o Cielo), sus muebles y sus personajes.
- **Clima y día/noche:** el botón de **luna/sol** cambia de día a noche y el botón de **clima** alterna entre **sol, lluvia y nieve**. En el patio se ve llover o nevar de verdad; en el interior el clima se asoma por la ventana.
- **Caminar:** cuando arrastrás a un personaje, mueve las piernas y los brazos como si caminara.
- **En modo Jugar**: los personajes se sientan en sillones, sillas, camas, hamacas y reposeras; tocá a alguien sentado para que se baje. Tocá los muebles: la tele cambia de canal, la **radio o el parlante** prenden música y van rotando entre **4 ritmos** (fiesta, rock, circo y musiquita) hasta apagarse; la lámpara, el farol y la chimenea se prenden; la planta florece; el árbol y las guirnaldas se iluminan; la calabaza brilla; el fantasma asusta; Papá Noel saluda; la mesa da galletas; la torta y la piñata tiran confeti; la pileta salpica; el columpio se hamaca; las mascotas hacen su sonido… y más.

### Para reiniciar los personajes

Mantené **Mayúsculas** y apretá **R** dos veces seguidas: vuelven los cuatro personajes originales (la casa armada no se toca).

- **Instalables fijos:** en modo Jugar ya no se mueven los objetos instalados (ventana, estante, guirnaldas, puerta, ascensor, tele, cocina, heladera, columpio, parrilla, mesa con sombrilla, casita de perro, rascador): al tocarlos hacen su acción; sí se pueden mover los personajes, mascotas y muebles sueltos (sillón, sillas, camas, mesas, lámparas, plantas, radio, alfombras, etc.).
- **Comida y refresco:** el paquete Fiesta suma **hamburguesa** y **refresco**. En modo Jugar, arrastralos hasta la boca de un personaje: come o bebe, hace su sonido y la comida desaparece. Se pueden volver a agregar desde el catálogo.
- 
---

## Para adultos: notas técnicas

- **Sin conexión**: no hay `fetch` a servicios externos, ni fuentes remotas, ni imágenes externas. La fuente *Fredoka* (SIL OFL) está incrustada en `css/fredoka.css`; los sonidos y la música se sintetizan con WebAudio; el arte es SVG generado por código.
- **Privacidad**: sin analíticas, cuentas, anuncios ni red. Se guarda en `localStorage` (clave `casita-chispa-v1`) el aspecto de los personajes, el estado de silencio y la casa armada (pisos, muebles y personajes). El APK de Android no declara ningún permiso.
- **PWA**: `manifest.webmanifest` + `sw.js` (service worker con caché `casita-chispa-v1.5`) permiten instalar el juego y jugarlo sin conexión desde el celular. Si agregás archivos nuevos, sumalos a `ARCHIVOS` en `sw.js` y cambiá el nombre de `CACHE`.
- **Cámara y mundo**: el barrio (`barrio.js`) es un mundo de 3200 px que se repite tres veces para dar la vuelta sin cortes; la casa (`casa.js`) usa una cámara de 3200 px por piso. El estado de la casa (pisos, patio, muebles, personajes, clima y día/noche) se normaliza en `js/muebles.js` (`normalizarCasa`).
- **Archivos**:
  - `index.html`, `css/estilo.css`, `css/fredoka.css`
  - `js/arte.js` (personajes, ropa, accesorios, iconos), `js/muebles.js` (catálogo de 44 objetos y estado de la casa), `js/sonido.js` (efectos y melodías), `js/juego.js` (estado, guardado, editor, transiciones, efectos)
  - `js/escenas/inicio.js`, `barrio.js`, `salon.js`, `heladeria.js`, `casa.js`
  - `sw.js`, `manifest.webmanifest`, `iconos/`, `capturas/`
  - `android/` (app WebView offline) y `.github/workflows/apk.yml` (compila el APK en GitHub Actions y lo publica en Releases)
- **Cómo modificar**: colores/peinados/ropa en `js/arte.js`; muebles nuevos en `js/muebles.js` (agregar arte en `ARTE`, definición en `LISTA` y el id en el paquete); frases en `Fx.burbuja`; sabores en `js/escenas/heladeria.js`; música en `js/sonido.js` (`TEMAS`).
- **Pantallas estiradas o 4:3**: el escenario adapta su `viewBox` al tamaño real de la ventana (agrega margen visible a los costados en celulares anchos o arriba/abajo en pantallas 4:3), así el fondo, la noche, la lluvia y la nieve cubren toda la pantalla sin franjas negras; la cámara de la casa y del barrio calcula sus límites según el ancho visible para no mostrar zonas vacías. Las franjas extra se pintan con el color de fondo de cada escena (`CC.fondo`).\n- **Compatibilidad**: probado en Edge 159 de escritorio (1600×900, 1920×1080, 1024×768, 844×390) y en resolución de celular horizontal. Debería funcionar en Chrome/Edge/Firefox/Safari recientes.

## Sobre el arte y los sprites

Los personajes, muebles y escenarios son vectores SVG hechos a mano en código, con una paleta propia y formas redondeadas al estilo “Toca”: cabeza grande, ojos y boca simples, colores planos y sombras suaves. Se eligió este camino en lugar de sprites descargados o generados por IA porque se ven nítidos en cualquier pantalla, permiten cambiar peinados, ropa y muebles en tiempo real, no dependen de licencias de terceros ni de internet y mantienen un estilo coherente. Los recursos de Toca Boca son propiedad de Toca Boca AB y no se usaron.

## Créditos

- Código, arte SVG, sonidos y música: hechos a medida para este proyecto.
- Tipografía: **Fredoka** (SIL Open Font License 1.1).
- Inspiración de estilo y filosofía de juego: los juegos de Toca Boca (sin afiliación ni recursos oficiales).
