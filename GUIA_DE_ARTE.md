# Guía de arte — Violeta's World (personajes chibi "Toca-like" sin contorno)

Esta guía describe el estilo de personajes **elegido y ya aplicado en el juego** (`js/arte.js`). Reemplaza al piloto v1 de contorno grueso (`piloto/v1-rechazado.html`), que se descartó porque en el tamaño real del juego se veía duro y con caras rígidas. Todo el arte es **original**, se dibuja con **SVG generado por código** y funciona **100 % sin conexión**. No se usan fotos, sprites ni recursos de Toca Boca (u otros juegos): solo se toma la *filosofía* visual (formas mullidas, color enriquecido, muñecos articulados por piezas, ojos grandes y expresivos).

## 1. Principios

1. **Sin contorno duro**: las formas se separan por color y por sombra suave, no por tinta. Los rasgos de la cara (ojos, boca, cejas) usan trazos redondeados de color cálido oscuro (`#45324E` / `#7A3F52`), nunca negro puro.
2. **Volumen en 4 tonos**: cada material tiene `luz` → `base` → `sombra` → `brillo`, aplicados con degradados lineales suaves (arriba luz, medio base, abajo sombra). Las pieles usan un degradado vertical y un rubor radial rosado en las mejillas.
3. **Cabezas grandes y caritas tiernas**: cabeza redondeada con orejas y cuello; ojos grandes con brillo blanco principal + destello chico, cejas suaves del color del pelo (sombra), naricita apenas insinuada y boca dibujada con trazo redondeado. Rubor rosado en las mejillas.
4. **Pelo con volumen y brillo**: cada peinado se dibuja en dos capas (`pelo-atras` y `pelo-frente`) con degradado vertical, mechones definidos, brillos curvos claros y sombras suaves de mechón. La capa de atrás (`pelo-atras`) se dibuja **antes del cuerpo y la ropa** (también al sentarse, acostarse o apoyarse) para que el pelo largo quede por detrás del torso y nunca tape la ropa ni haga flotar la cabeza.
5. **Cuerpo chibi**: torso y extremidades en trazos gruesos con remate redondo (brazos y piernas dibujados como `stroke-linecap: round`), manos redondas con brillo, zapatillas con suela de color y detalle blanco. La ropa tiene luces, sombras, estrellas y corazones.
6. **Expresiones**: 6 caras (`feliz`, `risa`, `guino`, `sorpresa`, `lengua`, `enamorado`) y poses (`parado`, `saludando`, `cadera`, `bailando`, `sosteniendo`, `sentado`).
7. **Sombras de contacto**: elipse tinta suave (`#1E1830` al 16 %) debajo de cada personaje de pie (no en poses sobre muebles).

## 2. Paleta de personajes

| Uso | Cantidad | Detalle |
|---|---|---|
| Pieles | 6 | de muy clara (`#FFE0C6`) a morena oscura (`#6E4530`), cada una con `base`, `sombra`, `luz` y `rubor` |
| Colores de pelo | 11 | negro, castaño, cobrizo, rubio, rosa, turquesa, violeta, lila, azul, rojo y gris (cada uno con `base`, `sombra`, `luz`, `brillo`) |
| Colores de ropa | 12 | coral, amarillo, turquesa, azul, uva, rosa, verde, naranja, fucsia neón, dorado, plateado y negro |
| Peinados | 10 | bob, coletas, moño, rizado, corto, largo, chongos, trenzas, coleta alta y ondas |
| Estilos de ropa | 10 | camiseta, vestido, overol, pijama, superhéroe, brujita, deportivo, chaqueta, princesa y astronauta |
| Accesorios | 15 | ninguno, corona, lazo, flor, gafas, gafas de sol, orejas de gato, estrellas, unicornio, gorro navideño, gorro de bruja, antifaz, auriculares, vincha y corona de flores |

## 3. Contrato técnico (`js/arte.js`)

- Coordenadas locales del personaje: `x` de 0 a 240 (centro en 120), pies en `y = 414`. `personaje(cfg, op)` envuelve la figura con `translate(120 414) scale(0.66)` dentro de `.cuerpo`.
- Clases CSS que usan las escenas: `.personaje .cuerpo`, `.respira`, `.pop`, `.salta`, `.soplado .pelo-frente/.pelo-atras`, `.lamiendo .cabeza`, `.caminando .pierna-izq/.pierna-der/.brazo-izq/.brazo-der`.
- Colores de pelo por clave (`clave` en `PELOS`) y de ropa por clave (`clave` en `ROPAS`); los looks de K-Pop (`js/kpop.js`) usan los índices numéricos de siempre.
- Exportaciones: `personaje`, `mini`, `cabezaSVG`, `peloAtras`, `peloFrente`, `extraSVG`, `caraSVG`, `baseCabeza`, `estrella`, `estrellaPuntos`, `corazon`.
- Los degradados se crean una sola vez (`instalarDefs()` agrega un `<svg id="av-defs">` con los gradientes `v2Skin*`, `v2Rubor*`, `v2Hair*`, `v2Cl_*`, `v2Shoe`).

## 4. K-Pop con identidad

Cada uno de los **62 looks** de `js/kpop.js` elige piel, peinado, color de pelo, ropa, estilo, accesorio y cara buscando parecerse a la integrante o integrante real: mismo tono de piel, color y forma del pelo, y ropa/color/objeto característico (por ejemplo Rosé rubia con vestido rosa, Lisa con coleta alta dorada, V de negro con gafas de sol, Yeonjun con pelo azul, Giselle con pelo rojo, Jihyo trigueña con vestido dorado y corona, Felix rubio con chaqueta dorada).

## 5. Cómo verlo

- En el juego: pantalla de inicio, Vestidor, Salón Mágico, Mi Casa, barrio, cuentos y Tienda.
- Galería de referencia: `piloto/index.html` (pestañas Personajes, Peinados, Ropas, Extras, Caras y poses, K-Pop). Usa directamente `js/arte.js` y `js/kpop.js` del juego, así que siempre muestra el arte real. El piloto anterior quedó como `piloto/v1-rechazado.html`.
