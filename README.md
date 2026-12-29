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

### El Barrio (pantalla principal)

- Tres lugares para entrar: **Mi Casa**, **Salón Mágico** y **Heladería**.
- Los cuatro personajes de abajo son la “familia”. Tocá cualquiera (o el lápiz) para abrir el **Vestidor**.
- El gatito también responde si lo tocás.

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

### Mi Casa: jugar y diseñar

La casa ahora se puede **armar y cambiar**:

- Botón **Diseñar** (arriba al centro) entra al modo constructor; **Jugar** vuelve al modo de juego. Todo se guarda automáticamente.
- **Catálogo de muebles** (bandeja de abajo) con 5 paquetes y 44 objetos:
  - **Muebles:** sillón, cama, mesa de galletas, mesa ratona, silla, sillón chico, tele con mueble, heladera, cocina, lámpara, planta con flores, radio, estante, alfombra y ventana.
  - **Navidad:** árbol, chimenea, Papá Noel, muñeco de nieve, regalos, trineo, corona navideña y guirnalda de luces.
  - **Halloween:** calabaza, fantasma, lápida, escoba mágica, gato negro, telaraña, caldero y monstruo.
  - **Mascotas:** casita de perro, perrito, gatito, conejito, pecera, rascador, cama de mascota y comedero.
  - **Fiesta:** torta, globos, piñata, banderines y parlante.
- Tocá un objeto del catálogo y aparece en la casa. En modo Diseñar, tocá cualquier mueble para **moverlo** (arrastrando) y usar la barra que aparece arriba: **duplicar, dar vuelta, agrandar, achicar y borrar**.
- **Varios pisos:** con el botón **+** (derecha) agregás pisos (hasta 4) y con los botones **1, 2, 3, 4** cambiás de piso. El tacho rojo quita el piso actual si está vacío. Cada piso tiene su propio fondo (5 opciones: Crema, Menta, Rosa, Lila y Cielo) y sus propios muebles y personajes.
- En modo **Jugar**: arrastrá personajes (se sientan en sillones, sillas y camas; tocá a alguien sentado para que se baje), traé o sacá personajes con los avatares de arriba, y tocá los muebles para que pasen cosas: la tele cambia de canal, la radio o el parlante ponen música y todos bailan, la lámpara y la chimenea se prenden, la planta florece, el árbol y las guirnaldas se iluminan, la calabaza brilla, el fantasma dice “¡Buu!”, Papá Noel saluda, la mesa de galletas da de comer, la torta y la piñata tiran confeti, las mascotas hacen su sonido… y más.
- El botón de **luna/sol** cambia entre día y noche (de noche se lucen las luces).

### Para reiniciar los personajes

Mantené **Mayúsculas** y apretá **R** dos veces seguidas: vuelven los cuatro personajes originales (la casa armada no se toca).

---

## Para adultos: notas técnicas

- **Sin conexión**: no hay `fetch` a servicios externos, ni fuentes remotas, ni imágenes externas. La fuente *Fredoka* (SIL OFL) está incrustada en `css/fredoka.css`; los sonidos y la música se sintetizan con WebAudio; el arte es SVG generado por código.
- **Privacidad**: sin analíticas, cuentas, anuncios ni red. Se guarda en `localStorage` (clave `casita-chispa-v1`) el aspecto de los personajes, el estado de silencio y la casa armada (pisos, muebles y personajes). El APK de Android no declara ningún permiso.
- **PWA**: `manifest.webmanifest` + `sw.js` (service worker con caché `casita-chispa-v1.1`) permiten instalar el juego y jugarlo sin conexión desde el celular. Si agregás archivos nuevos, sumalos a `ARCHIVOS` en `sw.js` y cambiá el nombre de `CACHE`.
- **Archivos**:
  - `index.html`, `css/estilo.css`, `css/fredoka.css`
  - `js/arte.js` (personajes, ropa, accesorios, iconos), `js/muebles.js` (catálogo de 44 objetos y estado de la casa), `js/sonido.js` (efectos y melodías), `js/juego.js` (estado, guardado, editor, transiciones, efectos)
  - `js/escenas/barrio.js`, `salon.js`, `heladeria.js`, `casa.js`
  - `sw.js`, `manifest.webmanifest`, `iconos/`, `capturas/`
  - `android/` (app WebView offline) y `.github/workflows/apk.yml` (compila el APK en GitHub Actions y lo publica en Releases)
- **Cómo modificar**: colores/peinados/ropa en `js/arte.js`; muebles nuevos en `js/muebles.js` (agregar arte en `ARTE`, definición en `LISTA` y el id en el paquete); frases en `Fx.burbuja`; sabores en `js/escenas/heladeria.js`; música en `js/sonido.js` (`TEMAS`).
- **Compatibilidad**: probado en Edge 159 de escritorio (1600×900, 1920×1080, 1024×768, 844×390) y en resolución de celular horizontal. Debería funcionar en Chrome/Edge/Firefox/Safari recientes.

## Sobre el arte y los sprites

Los personajes, muebles y escenarios son vectores SVG hechos a mano en código, con una paleta propia y formas redondeadas al estilo “Toca”: cabeza grande, ojos y boca simples, colores planos y sombras suaves. Se eligió este camino en lugar de sprites descargados o generados por IA porque se ven nítidos en cualquier pantalla, permiten cambiar peinados, ropa y muebles en tiempo real, no dependen de licencias de terceros ni de internet y mantienen un estilo coherente. Los recursos de Toca Boca son propiedad de Toca Boca AB y no se usaron.

## Créditos

- Código, arte SVG, sonidos y música: hechos a medida para este proyecto.
- Tipografía: **Fredoka** (SIL Open Font License 1.1).
- Inspiración de estilo y filosofía de juego: los juegos de Toca Boca (sin afiliación ni recursos oficiales).
