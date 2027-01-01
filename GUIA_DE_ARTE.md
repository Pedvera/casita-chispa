# Guía de arte — Violeta's World (dirección “Toca-like” profesional)

Esta guía define el acabado al que llevamos todo el juego a partir del piloto (`piloto/index.html`). Todo el arte es **original**, se dibuja con **SVG generado por código** y funciona **100 % sin conexión**. No se usan fotos, sprites ni recursos de Toca Boca (u otros juegos): solo se toma la *filosofía* visual (formas mullidas, color plano enriquecido, muñecos articulados por piezas).

## 1. Principios

1. **Contorno de tinta plum** (`#33243F`, nunca negro puro): 5–6 px en personajes y muebles, unión y remate redondeados. Separa las piezas del fondo y da el aspecto “sticker” limpio.
2. **Volumen en 4 tonos**: para cada material se definen `luz` → `base` → `sombra` → `brillo`.
   - `sombra` = base oscurecido ~18 % (con corrimiento cálido/plum, no gris).
   - `luz` = base aclarado ~22 %.
   - `brillo` = blanco al 60–85 % para reflejos puntuales.
   - Degradados lineales suaves (arriba `luz`, medio `base`, abajo `sombra`).
3. **Sombras de contacto**: elipse plum (`#3B2140`) al 15–17 % debajo de cada objeto y personaje. Da apoyo y profundidad sin sombras duras.
4. **Luz de ambiente**: un haz cálido suave desde la ventana (10–15 % de opacidad) y una viñeta plum muy leve en los bordes (18 %).
5. **Formas mullidas**: esquinas generosas, proporciones redondas, nada de ángulos rectos secos; los objetos “crecen” desde su base con peso y apoyo.

## 2. Paleta

| Uso | Nombre | Hex |
|---|---|---|
| Contorno / texto | Tinta | `#33243F` |
| Acento principal | Coral | `#FF6B5E` |
| Acento cálido | Sol | `#FFC83D` |
| Acento frío | Turquesa | `#2EC4B6` |
| Acento dulce | Uva | `#8A6BE0` |
| Cielo | Cielo | `#5AB8F0` |
| Naturaleza | Hoja | `#74C365` |
| Rosa | Chicle | `#FF8FB8` |
| Madera | Madera | `#C98F55` (luz `#E8BC86`, sombra `#A56C3A`) |
| Fondo | Crema | `#FFF6E6` |

- **Pieles (6)**: `#FFE0C4`, `#F8C79E`, `#ECA877`, `#CB8757`, `#9A633F`, `#6C432E` (con sombra y luz propias).
- **Pelo (8 colores)**: Negro, Castaño, Cobrizo, Rubio, Rosa, Turquesa, Violeta y Lila, cada uno con `sombra`, `luz` y `brillo`.
- **Ropa (12 colores)**: los 8 originales + fucsia neón, dorado, plateado y negro.

## 3. Personajes

- **Proporción**: cabeza ≈ 40 % de la altura total (óvalo 260 × 248), cuerpo compacto, brazos y piernas gruesos con manos y pies redondos.
- **Ojos**: elipse oscura con iris en degradado radial, pupila y **dos brillos** (uno grande arriba-izquierda, uno chico abajo-derecha); pestaña/arco superior. Caras: feliz, risa, guiño, sorpresa…
- **Cara**: rubor radial suave, cejas curvas, nariz mínima, boca con contorno de tinta; lengua y brillo en la risa.
- **Pelo**: silueta trasera + flequillo/capota delantera con degradado vertical, **banda de brillo** y líneas de sombra; estilos: bob, largo, coletas, trenzas, chongos, corto (y los que se sumen).
- **Ropa**: corpiño, falda con vuelo y pliegues, cintura, mangas abullonadas o mangas cortas/largas con puño; costuras y estrellas como detalles. Zapatillas blancas con **suela del color de la ropa** y brillo.
- **Accesorios**: lazo, flor, auriculares, vincha, corona… siempre con contorno y brillo.
- **Poses**: `parado`, `saludando` (brazo levantado), `cadera` (mano en la cadera). Se combinan con las piezas modulares.
- **Regla de oro**: cualquier combinación de piezas del Vestidor (piel × pelo × color × ropa × extra × cara × pose) debe verse bien sin retoques.

## 4. Salas y edificios

- **Vista 3/4**: pared al fondo (0–500 px de alto) + piso en trapecio (borde trasero 1300 px, delantero 1720 px) con tablas que convergen hacia el punto de fuga. Los muebles muestran **tapa y frente** (paralelogramo superior + panel frontal) y crecen con la profundidad.
- **Proyección**: `wx ∈ [-1, 1]` (izquierda → derecha) y `wz ∈ [0, 1]` (fondo → frente): `x = 800 + wx · (640 + 170·wz)`, `y = 500 + 400·wz`, `escala = 0,80 + 0,30·wz`. Los objetos se dibujan de atrás hacia adelante (`wz` creciente).
- **Fondo temático por edificio** (ninguno repite lunares genéricos):
  - Escuela: pared cuaderno crema con estrellas tenues, guardapolvo de madera, piso de tablas cálido.
  - Hospital: azulejos menta muy claros y piso damero celeste/glaciar.
  - Súper: franjas crema y piso damero rojo/blanco.
  - Biblioteca: estantes de libros de colores en la pared y piso de madera oscura.
  - Comisaría: placas/escudos azul marino sobre celeste y piso damero gris azulado.
  - Banco: mármol crema con vetas, pilastras doradas y piso damero mármol.
  - Gasolinera: chapa acanalada gris con banda amarilla de seguridad y piso de hormigón.
  - Minimercado: toldo rayado y piso de baldosas crema.
  - Almacén: ladrillo cálido y piso de piedra.
  - Centro comercial: arcos tipo vitral lila y piso damero pastel.
  - Tienda de ropa: boutique rosa con franjas y piso de madera clara.
  - Comida rápida: diner con franjas rojas/crema y piso damero oscuro.
- **Dos zonas por sala**: la mitad izquierda y la derecha bien ocupadas (nada de media sala vacía), cada una con su foco temático.
- **Decoración de pared**: pizarrón, reloj, cartelera, láminas, ventanas en arco con cortinas, carteles propios del lugar.

## 5. Objetos y materiales

- **Madera**: degradado cálido `#F5D3A4 → #C58C55`, contorno tinta, brillos alargados en las tapas.
- **Metal / plástico**: base + franja de brillo clara + remaches.
- **Tela / fieltro**: bordes redondeados, costura punteada, pliegues en el tono sombra.
- **Comida**: siempre con brillo y una sombra de contacto; colores saturados.
- **Carteles**: fondo de color con texto en tinta o crema y borde de tinta; tipografía redondeada.

## 6. Interfaz

- Botones redondos con **labio** (sombra dura abajo) y contorno claro; píldoras crema; íconos de línea 2,4 px con remates redondeados.
- Los paneles mantienen la paleta crema/madera; los acentos (coral, sol, turquesa, uva) marcan la acción principal.

## 7. Proceso de trabajo

1. Piezas y medidas en código (`piloto/personajes.js`, `piloto/escuela.js` como referencia).
2. Para arte más elaborado se puede dibujar en **Inkscape** (instalado en la PC; SVG limpio, gradientes y nodos) y pegar el resultado como SVG optimizado.
3. Revisar siempre con capturas (Playwright + Edge headless) antes / después y con la grilla de contacto.

## 8. Plan de adopción (por fases)

- **Fase 1 — Personajes:** nuevo dibujo en `js/arte.js` con todas las piezas actuales (10 peinados, 10 estilos, 15 extras, 8 colores de pelo, 6 pieles, 6 caras) y poses; el editor y los looks de K-Pop siguen funcionando igual.
- **Fase 2 — Interiores:** nuevo fondo temático por edificio (12) y rediseño 3/4 de los 12 interiores por defecto + Mi Casa; migración automática de guardados viejos que no hayan sido personalizados.
- **Fase 3 — Objetos e interfaz:** renovar los 141 objetos y sumar los temáticos nuevos; tarjetas de la Tienda, íconos y paneles.
- **Fase 4 — Mundo y cuentos:** fachadas del barrio, ilustraciones de cuentos y publicación (itch.io / portal de juegos).
