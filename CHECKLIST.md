# Checklist de desarrollo — Casita Chispa

Pedido: (1) colorear con voz y sonidos, (2) los edificios que faltan en el barrio. La automatización revisa esta lista cada 10 minutos: toma el **primer ítem sin marcar**, lo implementa, lo prueba, hace commit y push a `main`, lo marca `[x]` y vuelve a subir. Cuando no queden ítems `[ ]`, se borra la automatización y se termina el desarrollo.

## Etapa 5 — Colorear con voz y sonidos
- [x] Voz en español (nombre del color al elegirlo, título al abrir, premio al completar), tono distinto por color, botón Voz sí/no guardado en `lector.voz`, 4 dibujos nuevos (mariposa, cohete, pez, castillo) con páginas, y +1 estrella al completar un dibujo (commit `46d31f2`, SW v2.5).

## Edificios que faltan (en orden; cada uno se sube solo)
- [x] Banco (commit de mundo 9600 + fachada + 7 muebles + interior)
- [x] Gasolinera (6 muebles, fachada, interior por defecto, probado y subido)
- [x] Minimercado (7 muebles, fachada, interior por defecto, probado y subido, SW v2.8)
- [x] Almacén (7 muebles, fachada, interior por defecto, probado y subido, SW v2.9)
- [x] Centro Comercial (7 muebles, fachada, interior por defecto, probado y subido, SW v3.0)
- [x] Tienda de ropa (7 muebles, fachada, interior por defecto, probado y subido, SW v3.1)
- [x] Comida rápida (7 muebles, fachada, interior por defecto, probado y subido, SW v3.2)
- [x] Prueba final del barrio completo: 15 edificios en el barrio (12 editables), 7 nuevos probados de punta a punta (entrar, diseñar, agregar, persistir), guardado viejo migrado OK, SW v3.2 con 21 archivos sin faltantes, 0 errores, capturas 43-44, README y LEEME al día

## Datos del proyecto
- Repo local: `E:\proyectos\casita-chispa` (público, `Pedvera/casita-chispa`, push a `main` → GitHub Pages en ~1 min).
- Juego offline HTML+SVG+WebAudio, arte original. Sin recursos externos.
- Edge para pruebas: `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`. Playwright-core en `C:\Users\PC\AppData\Local\Temp\opencode\pw` (escribir los scripts con la herramienta `write` y correr con `node`). Capturas de prueba en `C:\Users\PC\AppData\Local\Temp\opencode\shots\`.
- PowerShell: usar comandos cortos, evitar here-strings largos; crear scripts `.js` con `write`.
- **Subir `CACHE` en `sw.js`** (v2.5 → v2.6 → …) en cada cambio que se publique.
- Estado guardado en localStorage `casita-chispa-v1`; `cargarEstado` en `js/juego.js` normaliza todo (los edificios nuevos se agregan solos a estados viejos porque `base.edificios` sale de `edificiosPorDefecto()`).

## Cómo se agrega un edificio (pipe ya probado con Escuela, Hospital, Súper, Biblioteca y Comisaría)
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

## Posiciones del mundo (L = 9600)
Mi Casa 404 · Salón 1000 · Heladería 1556 · Escuela 2150 · Hospital 2700 · Súper 3270 · Biblioteca 4040 · Comisaría 4600 · **Banco 5200 · Gasolinera 5770 · Minimercado 6340 · Almacén 6920 · Centro Comercial 7520 · Tienda 8100 · Comida rápida 8690** · fuente 9260.

## Registro de bloqueos / notas
- Sin bloqueos. Todas las etapas (5: colorear con voz; edificios: Banco, Gasolinera, Minimercado, Almacén, Centro Comercial, Tienda de ropa, Comida rápida; prueba final) quedaron hechas, probadas y subidas a main. Automatización finalizada.
