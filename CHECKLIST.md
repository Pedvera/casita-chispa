# Checklist de desarrollo — Violeta's World (antes Casita Chispa)

Pedido del 31/12: (1) renombrar el juego a **Violeta's World / El mundo de Violeta**; (2) que el mundo sea parecido al mapa de Toca Life World del video de referencia: vista isométrica tipo diorama, deslizar de izquierda a derecha para ver las demás casas, con fondo de ciudad y colinas, calle y detalles, pero **redondo** (da la vuelta sin fin). La automatización revisa esta lista cada 10 minutos: toma el **primer ítem sin marcar**, lo implementa, lo prueba, hace commit y push a `main`, lo marca `[x]` y vuelve a subir. Cuando no queden ítems `[ ]`, borra la automatización y le avisa al usuario que ya está subido a `main` para que actualice y verifique.

## Etapa 6 — Violeta's World (mundo estilo Toca Life World, redondo)
- [x] Renombre completo a **Violeta's World / El mundo de Violeta**: pantalla de inicio (título y frase), logo compacto del barrio, "Cuentos de Violeta's World", `index.html`, `manifest.webmanifest`, Android, README y LEEME, `Jugar Violeta's World.bat` y acceso directo `Violeta's World.lnk`. Se mantienen repo, URL, carpeta y clave de guardado `casita-chispa-v1`. Caché nueva `violeta-world-v4.0`.
- [x] Fondo del barrio estilo Toca: cielo con degradado, skyline de ciudad pastel (torres con ventanitas, techos, tanque y antena) y colinas con arbolitos, casitas y flores en 2 capas con parallax (0.18 y 0.42), periódicas cada 1600 px; la noche tapa el fondo lejano y la costura cierra bien. Probado y subido (SW v4.1).
- [x] Suelo y calle más ricos: vereda crema con cordón, asfalto azulado con líneas blancas centrales (cada 160 px, cierran en la vuelta), 16 pasos peatonales, pasto bajo, 3 estanques con patitos, 6 canteros con flores, 6 bancos de colores, 14 faroles, flores y 4 autos circulando (2 van y 2 vuelven, dan la vuelta al mundo de 9600 px con CSS). Probado: autos en movimiento, costura OK, E2E completa OK (SW v4.2).
- [x] Edificios más grandes y detallados (parte 1): Mi Casa, Salón Mágico, Heladería, Escuela, Hospital, Supermercado, Biblioteca y Comisaría agrandados ≈1.15–1.16× (escala `k` en `edif`/`bld`, la placa acompaña) y con carteles en el techo (SALÓN, HELADOS, ESCUELA, HOSPITAL, SÚPER, BIBLIO, POLICÍA), canteros con flores, carteles en las paredes (BELLEZA Y MAGIA, 3 BOLAS $2, 1+1=2, GUARDIA 24HS, LIBROS Y CUENTOS, ORDEN, SIEMPRE CERCA), claraboya, barber pole, cono de helado, reloj, cruz, balizas, libros y carrito. Detalles de techo reubicados para que no los tape el ícono. Probado y subido (SW v4.3).
- [x] Edificios más grandes y detallados (parte 2): Banco, Gasolinera, Minimercado, Almacén, Centro Comercial, Tienda de ropa y Comida rápida a escala 1.15 y fuente ampliada 1.12 (con patito, flores y estrellitas). Carteles de techo (BANCO, NAFTA, MINI, ALMACÉN, CC, MODA, COMIDA) y de pared (NAFTA $1, BANCO, MENÚ, COMBO $3, $), toldos, canteros, cajas, bolsas, frutas, banderines y macetas. Todos los carteles se redibujaron "de frente" con la matriz inversa de cada cara (`cartel`/`cartelEn`) para que el texto quede derecho y legible (también los de la parte 1). Probado: toques en los 7 edificios OK, E2E completa OK (SW v4.4).
- [x] Mundo redondo: minimapa circular: anillo con 15 puntos de colores (uno por edificio, según su posición en el mundo de 9600 px), casita al centro, marcador de la cámara que gira con el barrio, punto del edificio más cercano agrandado, toque en un punto para viajar (animación por el camino más corto dando la vuelta) y botón de mapa (abajo a la derecha) para mostrar/ocultar (se guarda en `mundo.mapa`). Probado: 15 puntos, viajes a Centro Comercial (6720), Mi Casa (9204, dando la vuelta) y Tienda (7300), ocultar/mostrar, persistencia y E2E completa (SW v4.5).
- [x] Ambiente vivo: 6 vecinos y mascotas animados paseando por la vereda (niña, niño con gorra, señora, abuelo, perrito y gatito; caminan con piernas y cola animadas, dan la vuelta al mundo de 9600 px y se ocultan detrás de bancos/faroles), 4 pájaros aleteando en el cielo, 4 mariposas flotando sobre las flores, y cartel de zona abajo a la izquierda "Barrio Violeta · Mundo redondo · 15 lugares" (los 4 personajes del vestidor se corrieron a la derecha para dejar libre el cartel). Respeta prefers-reduced-motion. Probado y subido (SW v4.6).
- [x] Prueba final de Etapa 6: E2E completa `tfinal6.js` con 46 comprobaciones OK y 0 fallas/0 errores (guardado viejo migrado, inicio Violeta's World, 4 cuentos, 4 minijuegos, 8 dibujos, barrio con 15 edificios —12 editables probados entrando, diseñando y agregando muebles—, skyline/colinas con parallax, autos y vecinos en movimiento, minimapa con 15 puntos y viajes, día/noche/lluvia/nieve, Mi Casa, Salón y Heladería, persistencia tras recargar, SW v4.7 con 21 archivos sin faltantes). Capturas nuevas 59–61, README y LEEME al día (incluido "76 objetos" de los edificios). Automatización borrada al cerrar este ítem: se avisa al usuario que actualice y verifique.

## Notas para el agente (Etapa 6)
- Repo local: `E:/proyectos/casita-chispa` (público, `Pedvera/casita-chispa`, push a `main` → GitHub Pages en ~1 min). Juego offline HTML+SVG+WebAudio, arte 100% original, sin recursos externos, textos en español.
- El nombre visible es **Violeta's World** (título: "Violeta's World · El mundo de Violeta"). **No** cambiar la carpeta, el repo, la URL de Pages ni la clave de guardado `casita-chispa-v1`. El lanzador es `Jugar Violeta's World.bat` (el acceso directo del escritorio es `Violeta's World.lnk`).
- **Subir `CACHE` en `sw.js`** en cada publicación: ahora es `violeta-world-v4.N` (v4.0 → v4.1 → …).
- Mundo: `js/escenas/barrio-iso.js` (`html()` arma una copia del mundo de largo `L = 9600`: ondas de pasto, losas, camino, árboles, matitas, 15 edificios `iso...()` y fuente `fuenteIso(9260, 796)`); `js/escenas/barrio.js` (escena: cielo, sol, nubes, logo, 3 copias `.mundo-copia`, cámara `camX` / `L_MUNDO = 9600`, `aplicarCam()`, clima/día-noche, botones, `[data-escena]`/`[data-edificio]`, zoom al entrar, `mundoHTML()` viejo sin uso). CSS del barrio (noche, lluvia, nieve, animaciones) en `css/estilo.css`.
- Posiciones de edificios (bx): Mi Casa 404 · Salón 1000 · Heladería 1556 · Escuela 2150 · Hospital 2700 · Súper 3270 · Biblioteca 4040 · Comisaría 4600 · Banco 5200 · Gasolinera 5770 · Minimercado 6340 · Almacén 6920 · Centro Comercial 7520 · Tienda 8100 · Comida rápida 8690 · fuente 9260 (archivo 43/44 de capturas muestra el tramo final).
- Cada fachada usa `edif({ bx, by, A, B, H, cL, cR, cT, icono, nombre, escena: 'casa', edificio, aria, izq, der, techo })`; `edif()` y `bld()` están al principio de `barrio-iso.js`; la placa (`placa`) se ensancha sola. Para agrandar un edificio se puede escalar el grupo `<g transform="translate(bx by) scale(k)">` dentro de `bld()` (cuidado con el orden de dibujo: se dibuja en orden del `return` de `html()`; los de más abajo tapan a los de arriba) o redibujar `izq/der/techo`. Si cambiás `bx`, revisá que no se pisen con árboles (5500, 6060, 6640, 7230, 7810, 8400, 9000) ni con las placas.
- Si cambiás `L`, que siga siendo múltiplo de 1600 (las ondas `olas()` cierran) y actualizá `L_MUNDO` en `barrio.js`; las 3 copias se repiten solas en `aplicarCam()`.
- Parallax: en `barrio.js` hay capas fijas fuera de las copias (cielo, sol, nubes, `#cielo-noche`, `#estrellas-barrio`, `.luna-barrio`, filtros, clima). Para capas de fondo repetibles, meter grupos con ancho periódico (p. ej. 1600, 3200 o 9600) y trasladarlos en `aplicarCam()` según `base = camX % L_MUNDO` con un factor < 1 y copias suficientes; probar en la costura (camera al final y al principio). No romper día/noche (la noche debe tapar el skyline con `#cielo-noche`/`#filtro-noche-b`) ni lluvia/nieve.
- Pruebas: Playwright-core en `C:/Users/PC/AppData/Local/Temp/opencode/pw` con Edge `C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe`. Scripts útiles: `tfinal.js` (E2E completa: inicio, cuentos, minijuegos, colorear, barrio, 12 edificios, SW), `tbuild.js <id> <pack> <nItems> <bx>`, `tvioleta.js` (título/logo). Escribir scripts nuevos con la herramienta write y correr con node (`node archivo.js`). Capturas de prueba en `C:/Users/PC/AppData/Local/Temp/opencode/shots/`; las definitivas van a `capturas/` con el número siguiente (la última es `46-barrio-violetas-world.png`).
- PowerShell: comandos cortos, evitar here-strings largos. Publicar: `cd E:/proyectos/casita-chispa; git add -A; git commit -q -m "..."; git push`. Por cada ítem: copiar 1–2 capturas a `capturas/`, commit + push, y otro commit + push marcando el ítem `[x]` en este archivo. No empezar dos ítems en el mismo tick.
- Al terminar TODO (no queden `- [ ]`): borrar la automatización **"Violeta's World: checklist cada 10 min"** (con execute: `tools.automation.list()` → `tools.automation.delete` con su id) y responder al usuario un mensaje claro: **"Violeta's World está terminado y subido a main"**, que recargue la página (GitHub Pages tarda ~1 min; en el celular recargar una vez) o abra el acceso directo del escritorio, y un resumen corto de lo nuevo para que lo verifique.

---

# Historial (completado)

### Etapa 5 — Colorear con voz y sonidos
- [x] Voz en español (nombre del color al elegirlo, título al abrir, premio al completar), tono distinto por color, botón Voz sí/no guardado en `lector.voz`, 4 dibujos nuevos (mariposa, cohete, pez, castillo) con páginas, y +1 estrella al completar un dibujo (commit `46d31f2`, SW v2.5).

### Edificios que faltan (en orden; cada uno se sube solo)
- [x] Banco (commit de mundo 9600 + fachada + 7 muebles + interior)
- [x] Gasolinera (6 muebles, fachada, interior por defecto, probado y subido)
- [x] Minimercado (7 muebles, fachada, interior por defecto, probado y subido, SW v2.8)
- [x] Almacén (7 muebles, fachada, interior por defecto, probado y subido, SW v2.9)
- [x] Centro Comercial (7 muebles, fachada, interior por defecto, probado y subido, SW v3.0)
- [x] Tienda de ropa (7 muebles, fachada, interior por defecto, probado y subido, SW v3.1)
- [x] Comida rápida (7 muebles, fachada, interior por defecto, probado y subido, SW v3.2)
- [x] Prueba final del barrio completo: 15 edificios en el barrio (12 editables), 7 nuevos probados de punta a punta (entrar, diseñar, agregar, persistir), guardado viejo migrado OK, SW v3.2 con 21 archivos sin faltantes, 0 errores, capturas 43-44, README y LEEME al día

### Datos
- Repo local: `E:\proyectos\casita-chispa` (público, `Pedvera/casita-chispa`, push a `main` → GitHub Pages en ~1 min).
- Juego offline HTML+SVG+WebAudio, arte original. Sin recursos externos.
- Edge para pruebas: `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`. Playwright-core en `C:\Users\PC\AppData\Local\Temp\opencode\pw` (escribir los scripts con la herramienta `write` y correr con `node`). Capturas de prueba en `C:\Users\PC\AppData\Local\Temp\opencode\shots\`.
- PowerShell: usar comandos cortos, evitar here-strings largos; crear scripts `.js` con `write`.
- **Subir `CACHE` en `sw.js`** (v2.5 → v2.6 → …) en cada cambio que se publique.
- Estado guardado en localStorage `casita-chispa-v1`; `cargarEstado` en `js/juego.js` normaliza todo (los edificios nuevos se agregan solos a estados viejos porque `base.edificios` sale de `edificiosPorDefecto()`).

### Cómo se agrega un edificio (pipe ya probado con Escuela, Hospital, Súper, Biblioteca y Comisaría)
1. **`js/arte.js`**: si hace falta un ícono nuevo, agregarlo a `ICONOS` (viewBox 24x24, trazo, `fill="none"`). Ya existen: `billete`, `surtidor`, `almacen`, `bolsa`, `centro`, `camiseta`, `comida`.
2. **`js/muebles.js`**:
   - `ARTE.<id>`: arte SVG local (base en `(0,0)`, crece hacia arriba en Y negativa; usar `sombra()`).
   - `LISTA`: `D('id', 'Nombre', 'pack', ancho, alto, 'piso'|'pared', { asiento: {n, sep, dx, dy} })`.
   - `PACKS`: agregar `{ id: '<pack>', nombre: '<Nombre corto>' }` (el nombre de la pestaña debe entrar en 132 px; si tiene más de 10 letras, `casa.js` ya achica la letra).
   - `<edificio>Defecto()`: interior con `fondo` 0–4, `items` (uid `x1..`, `t`, `x`, `y`, `esc`, `flip`) y `personajes` (`idx` 0–3, `x`, `y`, `sentado`).
   - `edificiosPorDefecto()`: agregar `'<id>': { piso: 0, noche: false, sig: 90, clima: 0, pisos: [<edificio>Defecto()] }`.
3. **`js/escenas/barrio-iso.js`**: función `iso<Edificio>()` con `edif({ bx, by, A, B, H, cL, cR, cT, icono, nombre, escena: 'casa', edificio: '<id>', aria: 'Entrar a …', izq, der, techo })` y sumarla al `return` de `html()`. El mundo mide `L = 9600` (múltiplo de 1600 para que las ondas cierren) y las copias se repiten solas (3 copias en `barrio.js`, `L_MUNDO = 9600`).
4. **`casa.js`**: no hace falta tocarlo; `packsDeEdificio()` muestra `[edificioId, 'muebles', 'fiesta']`.
5. **`sw.js`**: subir `CACHE` (v2.N → v2.N+1).
6. **Probar** con Playwright: cargar `file:///E:/proyectos/casita-chispa/index.html`, entrar a `barrio`, verificar `[data-edificio="<id>"]`, disparar pointerdown sobre él y confirmar que `CC.escenaActual() === 'casa'` y que el pack `<id>` aparece en modo Diseñar; 0 errores de consola; captura de pantalla.
7. `git add -A; git commit -m "..."; git push` y marcar el ítem `[x]` en este archivo (otro commit + push).

### Posiciones del mundo (L = 9600)
Mi Casa 404 · Salón 1000 · Heladería 1556 · Escuela 2150 · Hospital 2700 · Súper 3270 · Biblioteca 4040 · Comisaría 4600 · **Banco 5200 · Gasolinera 5770 · Minimercado 6340 · Almacén 6920 · Centro Comercial 7520 · Tienda 8100 · Comida rápida 8690** · fuente 9260.

### Registro de bloqueos / notas
- Sin bloqueos. Todas las etapas (5: colorear con voz; edificios: Banco, Gasolinera, Minimercado, Almacén, Centro Comercial, Tienda de ropa, Comida rápida; prueba final) quedaron hechas, probadas y subidas a main. Automatización finalizada.
