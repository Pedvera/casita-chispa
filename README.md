# Violeta's World (el mundo de Violeta)

> Este juego se llamaba antes **Casita Chispa**; ahora se llama **Violeta's World**. La carpeta, el repo (`Pedvera/casita-chispa`), el link de GitHub Pages y la clave de guardado (`casita-chispa-v1`) conservan el nombre viejo para no perder partidas ni enlaces.

Un mundo de juegos para niños y niñas de 3 a 8 años, inspirado en el estilo de los juegos de Toca Boca: ilustración plana y colorida, personajes grandes y expresivos, sin texto obligatorio, sin puntajes, sin relojes y sin final.

Todo el arte es original, dibujado con SVG y animado con código. No se usó ningún recurso, sprite ni personaje de Toca Boca.

**El mundo es un diorama isométrico redondo** (estilo de los mapas de Toca Life World, pero dando la vuelta sin fin): fondo de ciudad y colinas con parallax, calle con autos que circulan, 15 edificios grandes con carteles, vecinos y mascotas paseando, pájaros y mariposas, y un **minimapa circular** para viajar a cualquier edificio. Todo funciona **100 % sin conexión**.

- **En la PC:** funciona **100 % sin conexión** con solo abrir `index.html` o `Jugar Violeta's World.bat` (Windows + Edge/Chrome).
- **En el celular:** se puede jugar desde el link de GitHub Pages, instalar como app (PWA) y jugar sin conexión. La app Android y su workflow de compilación están en el repo (ver “APK Android” más abajo).

![El Barrio](capturas/01-barrio.png)

| | |
|---|---|
| ![Vestidor](capturas/02-vestidor.png) | ![Salón Mágico](capturas/04-salon-listo.png) |
| ![Heladería](capturas/06-heladeria-probar.png) | ![Mi Casa](capturas/07-casa.png) |
| ![Constructor de la casa](capturas/10-casa-diseno.png) | ![Piso de Navidad](capturas/11-casa-navidad.png) |
| ![Pantalla de inicio](capturas/12-inicio.png) | ![Mundo isométrico](capturas/16-mundo-isometrico.png) |
| ![Patio con lluvia](capturas/14-patio-lluvia.png) | ![Escuela editable](capturas/15-escuela.png) |
| ![Cuentos: biblioteca](capturas/19-cuentos-biblioteca.png) | ![Cuentos: lector con voz](capturas/20-cuentos-lector.png) |
| ![Minijuegos de lectura](capturas/23-minijuegos-silaba.png) | ![Rincón de colorear](capturas/27-colorear-mas-dibujos.png) |
| ![Barrio: Centro Comercial y Tienda](capturas/43-barrio-centro-tienda.png) | ![Barrio: Comida rápida y fuente](capturas/44-barrio-comida-fuente.png) |
| ![Inicio: Violeta's World](capturas/45-inicio-violetas-world.png) | ![Fondo estilo Toca: skyline y colinas](capturas/47-barrio-fondo-toca.png) |
| ![Calle con autos, faroles y flores](capturas/49-barrio-calle-autos.png) | ![Edificios grandes: Escuela, Hospital y Súper](capturas/51-barrio-escuela-hospital-super.png) |
| ![Banco, Gasolinera y Minimercado](capturas/53-barrio-banco-gasolinera-minimercado.png) | ![Tienda de ropa y Comida rápida](capturas/54-barrio-tienda-comida.png) |
| ![Minimapa circular y viaje](capturas/55-minimapa-circular-viaje.png) | ![Vecinos y mascotas paseando](capturas/57-barrio-ambiente-vecinos.png) |
| ![Barrio Violeta terminado](capturas/59-barrio-final-etapa6.png) | ![Barrio con nieve](capturas/60-barrio-nieve-etapa6.png) |

---

## Cómo jugar

### En la PC

- **Doble clic en `Jugar Violeta's World.bat`** (o en el acceso directo **Violeta's World** del escritorio): abre el juego en una ventana sin pestañas (modo app de Edge/Chrome). Se cierra con `Alt + F4`.
- También podés abrir directamente `index.html` con doble clic.
- Arriba a la derecha: botón de **pantalla completa** y botón de **sonido** (activa o silencia todo).
- En el celular o tablet, el juego pide girar el teléfono (se juega en horizontal).

### En el celular

1. Abrí **https://pedvera.github.io/casita-chispa/** en Chrome (Android) o Safari (iPhone).
2. Para tenerlo como app: menú de Chrome → **“Instalar app” / “Agregar a pantalla de inicio”**; en iPhone: Compartir → **“Agregar a inicio”**.
3. La primera vez necesita internet; después queda guardado en el celular y se abre sin conexión, a pantalla completa y en horizontal.
4. **APK Android:** el proyecto Android (WebView offline, sin permisos de internet) está en `android/` y `.github/workflows/apk.yml` lo compila y lo publica en [Releases](https://github.com/Pedvera/casita-chispa/releases) con el tag `apk-v1.1`. Para que se compile, GitHub Actions tiene que poder ejecutarse en la cuenta (si aparece “account is locked due to a billing issue”, se destraba en GitHub → Settings → Billing and plans). Luego: pestaña **Actions → APK Android → Run workflow**. El archivo queda en `https://github.com/Pedvera/casita-chispa/releases/latest/download/CasitaChispa.apk`; se descarga en el celular, se abre y se acepta instalar de “origen desconocido”. Mientras tanto, la opción 2 (instalar la PWA desde Chrome) ya deja el juego como app con ícono y sin conexión.

### Pantalla de inicio

- Al abrir el juego aparece el nombre **Violeta's World**, los cuatro personajes y dos botones grandes: **¡Jugar!** (entra al barrio) y **Cuentos** (abre el modo de lectura: cuentos con voz, minijuegos y el rincón de colorear).

### El Barrio: un mundo redondo estilo Toca Life World

- **Redondo y deslizable:** el barrio mide **9600 px** y **da la vuelta sin fin** (después de Comida rápida y la fuente volvés a Mi Casa). Se recorre deslizando el fondo con el dedo o el mouse, con la **rueda**, con las **flechas** de arriba o acercando el mouse a los bordes. Un cartel abajo a la izquierda dice **“Barrio Violeta · Mundo redondo · 15 lugares”**.
- **Fondo de diorama:** cielo con degradado, **skyline de ciudad** de torres pastel con ventanitas y **colinas verdes** con arbolitos y casitas, en dos capas que se mueven más lento que las casas (**parallax**).
- **Calle y plaza:** vereda crema, asfalto azulado con **línea blanca central** y **16 pasos peatonales**, **4 autos** de colores que circulan en los dos sentidos (dan la vuelta completa al mundo), **3 estanques con patitos**, 6 canteros con flores, 6 bancos, 14 faroles y flores por todos lados.
- **15 edificios para entrar:** **Mi Casa**, **Salón Mágico**, **Heladería** y **12 edificios editables** (Escuela, Hospital, Supermercado, Biblioteca, Comisaría, **Banco**, **Gasolinera**, **Minimercado**, **Almacén**, **Centro Comercial**, **Tienda de ropa** y **Comida rápida**). Todos son **grandes** (escala 1.15–1.16) y tienen carteles legibles de frente, toldos, canteros, macetas, vidrieras y detalles en el techo, además de su placa con el nombre.
- **Minimapa circular (abajo a la derecha):** un anillo con **15 puntos de colores** (uno por edificio), la casita al centro y un marcador oscuro que gira según dónde estás mirando. Tocá un punto y la cámara **viaja** hasta ese edificio por el camino más corto dando la vuelta; el botón de mapa (al lado) lo muestra u oculta (se guarda).
- **Ambiente vivo:** 6 vecinos y mascotas (niña, niño con gorra, señora, abuelo, perrito y gatito) pasean por la vereda frente a las casas, 4 pájaros aletean en el cielo y 4 mariposas revolotean sobre las flores.
- **Día/noche y clima también en el mundo:** arriba están los botones de **luna/sol** y de **clima** (sol → lluvia → nieve). De noche la luna y las estrellas reemplazan al fondo lejano y el barrio se ilumina con tonos nocturnos; con lluvia caen gotas y con nieve caen copos y se pone blanco el suelo. Se guarda junto con el resto del juego.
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

### Edificios editables del barrio (12)

- Todos se entran desde el barrio con zoom + transición y usan el mismo motor que Mi Casa: **Jugar / Diseñar**, cámara, muebles arrastrables, fondo a elegir, clima, día/noche y **guardado propio** por edificio. En modo Diseñar se suman los paquetes Muebles, Fiesta y el paquete del edificio.
- Cada uno viene con su interior pre-armado, su fachada isométrica grande en el barrio y su propio paquete de muebles (76 objetos en total):
  - **Escuela** (7): pizarrón, cartelera, reloj, pupitre (con asiento), globo terráqueo, pila de libros y mochila.
  - **Hospital** (6): cruz, botiquín, camilla (con asiento), sillas de espera, mesita con remedios y osito de peluche.
  - **Supermercado** (6): góndola, caja registradora, changuito, exhibidor de frutas, heladera de bebidas y canasta.
  - **Biblioteca** (5): cuadro de libro, librero, mostrador de préstamo, mesa de lectura y puff.
  - **Comisaría** (4): escudo, celda, escritorio policial y patrulla.
  - **Banco** (7): mostrador del banco, cajero automático, bóveda, escritorio (con asiento), sillas de espera, cuadro de moneda y pila de monedas.
  - **Gasolinera** (6): surtidor de nafta, bidones, estante de aceites, caja, cartel de NAFTA y pila de cubiertas.
  - **Minimercado** (7): góndola chica, exhibidor de pan, heladera de lácteos, caja, canasta de compras, cartel de ofertas y cajón de frutas.
  - **Almacén** (7): estantería de cajas, pila de cajas, bolsas de harina y azúcar, balanza, mostrador del almacén, cartel y cajón de verduras.
  - **Centro Comercial** (7): vitrina, banca del centro (2 asientos), maceta grande, cartel del centro comercial, kiosco, puesto de juguetes y fuente decorativa.
  - **Tienda de ropa** (7): perchero, maniquí, espejo de cuerpo entero, mostrador, zapatero, exhibidor de sombreros y cartel de moda.
  - **Comida rápida** (7): mostrador de comida, mesa, banqueta (con asiento), cartel del menú, freidora, dispensador de bebidas y bandeja de comida.

### Cuentos de Violeta's World (modo lectura, 7–9 años)

- Se entra con el botón **Cuentos** de la pantalla de inicio. Es una biblioteca con 4 cuentos, botón para poner **tu nombre**, botón **Aa** para cambiar entre **MAYÚSCULA y minúscula**, y contador de **estrellas**.
- **4 cuentos**: *El helado perdido* (Sofi y Mateo), *El ascensor misterioso* (Lía y Teo), *Noche de lluvia* (Lía, Teo y un gatito) y *¿Qué hace Lía?* (aventura con decisiones y dos finales).
- **Lectura en voz alta** en español con la voz del sistema (sin internet): el botón **Leer** lee la página entera y, si tocás una línea, se lee sola y se resalta. En MAYÚSCULA la letra se achica sola para entrar en el panel.
- Al final de cada cuento hay una **pregunta de comprensión** con 3 opciones. Si se equivoca, solo tiembla la opción y un cartel la invita a probar de nuevo. Al acertar gana su **estrella** (se guarda) y ve **2 palabras nuevas** con su significado.
- El texto del cuento se puede escuchar cuantas veces quiera; las estrellas no se pierden.

### Minijuegos de lectura

- Se entra desde **Cuentos → Minijuegos**. Hay 4 juegos de 4 rondas cada uno; al completar uno se gana una **medalla** (que también suma estrella):
  - **Atrapa la sílaba:** suena una sílaba (con voz y botón de altavoz para repetir) y hay que tocar la misma entre 3.
  - **Palabras que crecen:** aparece el dibujo (gatito, torta, regalos, globos) y se arma la palabra tocando las sílabas en orden.
  - **Letra perdida:** palabra con un casillero vacío y 3 letras para elegir (GATO, TORTA, LIBRO, CASA, LUNA).
  - **Ordena la oración:** palabras desordenadas para tocar de izquierda a derecha; al armarla la lee completa.

### Rincón de colorear (con voz y sonidos)

- Se entra desde **Cuentos → Colorear**. Hay **8 dibujos** en 2 páginas: El gatito (gratis), Mi casa (1 estrella), Helado gigante (2), Torta de cumpleaños (3), La mariposa (2), Cohete espacial (2), Pez en el mar (2) y El castillo (2).
- Se pinta tocando las zonas con el color elegido (12 colores). Cada color tiene su **nombre en voz alta** y su **nota musical**; al abrir un dibujo la voz dice su nombre, y al completarlo dice el premio. El botón **Voz sí / Voz no** prende o apaga la voz (se guarda).
- Al completar un dibujo se gana **+1 estrella**; las estrellas se ganan leyendo cuentos, completando minijuegos y pintando. El avance de cada dibujo se guarda solo (tarjeta “Seguir pintando” / “¡Completo!” con la miniatura pintada) y **Borrar todo** lo reinicia.

### Mi Casa: casa ancha con patio, ascensor, clima y constructor

La casa es **más ancha que la pantalla**: se recorre arrastrando el fondo, con la rueda del mouse, con las flechas de arriba, con el mouse en los bordes o (en pantallas táctiles) deslizando. Hay una **puerta al patio** y un **ascensor** al final de la casa (también se puede usar el botón + para crear pisos).

- Botón **Diseñar** (arriba al centro) entra al constructor; **Jugar** vuelve al modo de juego. Todo se guarda automáticamente.
- **Catálogo** con 6 paquetes y **55 objetos**:
  - **Muebles (17):** sillón, cama, mesa de galletas, mesa ratona, silla, sillón chico, tele con mueble, **ascensor**, **puerta al patio**, heladera, cocina, lámpara, planta con flores, radio, estante, alfombra y ventana.
  - **Navidad (8):** árbol, chimenea, Papá Noel, muñeco de nieve, regalos, trineo, corona navideña y guirnalda de luces.
  - **Halloween (8):** calabaza, fantasma, lápida, escoba mágica, gato negro, telaraña, caldero y monstruo.
  - **Mascotas (8):** casita de perro, perrito, gatito, conejito, pecera, rascador, cama de mascota y comedero.
  - **Fiesta (7):** torta, globos, piñata, banderines, parlante, hamburguesa y refresco.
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

---

## Para adultos: notas técnicas

- **Sin conexión**: no hay `fetch` a servicios externos, ni fuentes remotas, ni imágenes externas. La fuente *Fredoka* (SIL OFL) está incrustada en `css/fredoka.css`; los sonidos y la música se sintetizan con WebAudio; el arte es SVG generado por código.
- **Privacidad**: sin analíticas, cuentas, anuncios ni red. Se guarda en `localStorage` (clave `casita-chispa-v1`) el aspecto de los personajes, el estado de silencio, la casa armada (pisos, muebles y personajes), los 12 edificios editables, el mundo (día/noche, clima y minimapa visible) y el modo lector (nombre, cuentos leídos, medallas, dibujos pintados, MAYÚSCULA/minúscula y voz). El APK de Android no declara ningún permiso.
- **PWA**: `manifest.webmanifest` + `sw.js` (service worker con caché `violeta-world-v4.7`) permiten instalar el juego y jugarlo sin conexión desde el celular. Si agregás archivos nuevos, sumalos a `ARCHIVOS` en `sw.js` y cambiá el nombre de `CACHE`.
- **Cámara y mundo**: el barrio (`barrio-iso.js` + `barrio.js`) es un mundo isométrico de **9600 px** (múltiplo de 1600 para que las ondas cierren en la vuelta) que se repite tres veces (`.mundo-copia`) para dar la vuelta sin cortes; la casa (`casa.js`) usa una cámara de 3200 px por piso y también se usa para los 12 edificios editables (`params.edificio`). El estado de la casa y de cada edificio (pisos, patio, muebles, personajes, clima y día/noche) se normaliza en `js/muebles.js` (`normalizarCasa`); los edificios nuevos y los campos nuevos del mundo (`mapa`) se agregan solos a los guardados viejos.
- **Fondo, calle y ambiente (Etapa 6)**: `barrio-iso.js` dibuja el skyline (`skyline()`), las colinas (`colinas()`) y todo el mundo (`html()`: vereda, asfalto, pasos peatonales, plaza, edificios y fuente). En `barrio.js`, `aplicarCam()` mueve las 3 copias del mundo y las capas de parallax (`.capa-lejos` a 0.18× y `.capa-medio` a 0.42×, período 1600 px). Los autos, vecinos, mascotas, pájaros y mariposas son grupos SVG que viajan de -110 a 9700 px con animaciones CSS (`ambienteViaja` / `ambienteVuelve` en `css/estilo.css`): como las 3 copias están sincronizadas, el viaje se ve continuo al dar la vuelta. Los edificios usan `k` (escala 1.15–1.16) en `edif()`/`bld()` y carteles "de frente" (`cartel()`/`cartelEn()` con la matriz inversa de cada cara) para que los textos queden siempre derechos. El **minimapa circular** está en `barrio.js` (`MAPA` con la posición de los 15 edificios, `minimapaHTML()`, `viajarA()` y el botón de mapa); el marcador de la cámara y el punto más cercano se actualizan en `aplicarCam()`.
- **Voz**: los cuentos, los minijuegos y el rincón de colorear usan `speechSynthesis` con la voz en español que tenga el dispositivo (si no hay, el juego sigue funcionando sin voz).
- **Archivos**:
  - `index.html`, `css/estilo.css`, `css/fredoka.css`
  - `js/arte.js` (personajes, ropa, accesorios, iconos), `js/muebles.js` (catálogo de 131 objetos en 18 paquetes y estado de la casa y edificios), `js/sonido.js` (efectos y melodías), `js/juego.js` (estado, guardado, editor, transiciones, efectos)
  - `js/escenas/inicio.js`, `cuentos.js`, `minijuegos.js`, `colorear.js`, `barrio-iso.js`, `barrio.js`, `salon.js`, `heladeria.js`, `casa.js`
  - `sw.js`, `manifest.webmanifest`, `iconos/` (incluye `casita-chispa.ico` para el acceso directo de Windows), `capturas/`, `CHECKLIST.md` (registro del avance por etapas)
  - `android/` (app WebView offline) y `.github/workflows/apk.yml` (compila el APK en GitHub Actions y lo publica en Releases)
- **Cómo modificar**: colores/peinados/ropa en `js/arte.js`; muebles nuevos en `js/muebles.js` (agregar arte en `ARTE`, definición en `LISTA` y el id en el paquete); edificios nuevos: paquete en `muebles.js`, interior en `edificiosPorDefecto()`, fachada `iso...()` con `k` y carteles con `cartel()` en `js/escenas/barrio-iso.js`, y sumar el edificio a `MAPA` en `barrio.js` para que aparezca en el minimapa; cuentos en `js/escenas/cuentos.js`; dibujos para colorear en `js/escenas/colorear.js`; frases en `Fx.burbuja`; sabores en `js/escenas/heladeria.js`; música en `js/sonido.js` (`TEMAS`).
- **Pantallas estiradas o 4:3**: el escenario adapta su `viewBox` al tamaño real de la ventana (agrega margen visible a los costados en celulares anchos o arriba/abajo en pantallas 4:3), así el fondo, la noche, la lluvia y la nieve cubren toda la pantalla sin franjas negras; la cámara de la casa y del barrio calcula sus límites según el ancho visible para no mostrar zonas vacías. Las franjas extra se pintan con el color de fondo de cada escena (`CC.fondo`).
- **Compatibilidad**: probado en Edge 159 de escritorio (1600×900, 1920×1080, 1024×768, 844×390) y en resolución de celular horizontal. Debería funcionar en Chrome/Edge/Firefox/Safari recientes.

## Sobre el arte y los sprites

Los personajes, muebles y escenarios son vectores SVG hechos a mano en código, con una paleta propia y formas redondeadas al estilo “Toca”: cabeza grande, ojos y boca simples, colores planos y sombras suaves. Se eligió este camino en lugar de sprites descargados o generados por IA porque se ven nítidos en cualquier pantalla, permiten cambiar peinados, ropa y muebles en tiempo real, no dependen de licencias de terceros ni de internet y mantienen un estilo coherente. Los recursos de Toca Boca son propiedad de Toca Boca AB y no se usaron.

## Créditos

- Código, arte SVG, sonidos y música: hechos a medida para este proyecto.
- Tipografía: **Fredoka** (SIL Open Font License 1.1).
- Inspiración de estilo y filosofía de juego: los juegos de Toca Boca (sin afiliación ni recursos oficiales).
