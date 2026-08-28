# Auditoría Lighthouse — Joyería Vicar

Medido el **27/08/2026** sobre el build de producción (`vite build` + `vite preview`),
con los assets reales de `public/`. Lighthouse 13.x, Chromium headless.
Compara contra la medición del **21/08/2026**.

---

## Puntajes

| Categoría | Mobile | Desktop | Antes (mobile) |
|---|---|---|---|
| Rendimiento | **91** | 100 | 91 → 83 → **91** |
| Accesibilidad | **100** | 100 | 100 |
| Buenas prácticas | **100** | 100 | 100 |
| SEO | **100** | 100 | 100 |

Mobile había bajado a 83 al sumar todo el catálogo nuevo de fotos. Con los
arreglos de esta ronda volvió a 91, y el peso de la página bajó muchísimo, que
es lo que de verdad siente un cliente con datos móviles.

## Métricas (mobile, el perfil con el que Google indexa)

| Métrica | Antes | Ahora | Umbral | Estado |
|---|---|---|---|---|
| LCP — pintado del elemento mayor | 3,8 s | **3,5 s** | < 2,5 s | ⚠️ fuera de rango |
| FCP — primer pintado | 1,5 s | **1,4 s** | < 1,8 s | ✅ |
| CLS — saltos de layout | 0 | **0** | < 0,1 | ✅ perfecto |
| TBT — bloqueo del hilo | 250 ms | **50 ms** | < 200 ms | ✅ |
| Speed Index | 2,8 s | **1,3 s** | — | ✅ |
| **Peso total de la página** | 6,6 MB | **1,2 MB** | — | ✅ −82 % |

El dato más importante de la tabla es el último. La página pasó de descargar
6,6 MB a 1,2 MB. Para alguien mirando el sitio con datos del celular en
Tacuarembó, eso es la diferencia entre esperar y no esperar.

---

## Lo que se arregló en esta ronda

### 1. El video de la sección "Tradición" se bajaba siempre — *impacto alto*

`pulliendo-bn.mp4` está bien abajo en la home, pero al tener `autoPlay` el
navegador lo descargaba apenas entraba el visitante: 6,6 MB gastados antes de
que nadie llegara a verlo.

**Hecho:** se creó `src/components/VideoEnVista.jsx`, que asigna el `src` recién
cuando el bloque está por entrar en pantalla. Si el visitante no baja hasta ahí,
el video pesa cero.

Ganancia medida: TBT 250 ms → 30 ms, Speed Index 2,8 s → 1,3 s.

### 2. Los dos videos estaban sin comprimir — *impacto alto*

| Archivo | Antes | Ahora | Reducción |
|---|---|---|---|
| `video_anillo-scrub.mp4` (hero) | 4,4 MB | **524 KB** | −88 % |
| `pulliendo-bn.mp4` (Tradición) | 6,6 MB | **806 KB** | −88 % |

El del hero estaba en 1080p a 7 Mbps, todos los cuadros como clave — eso último
es necesario para que el arrastre del anillo sea fluido, así que se mantuvo esa
propiedad al recomprimir (1280×720, crf 30, all-intra). Comparé cuadro a cuadro
el original contra el comprimido: no se distingue la diferencia, el fondo negro
y el detalle del sello se ven igual.

### 3. Botón del hero con nombre accesible incompatible — *impacto bajo*

El botón mostraba "Conocé más" pero su `aria-label` decía "Bajar para ver el
contenido". Para alguien que navega por voz, decir "Conocé más" no activaba nada.
Ahora el label incluye el texto visible.

---

## Lo que queda pendiente

### LCP en 3,5 s — *impacto medio, requiere una decisión de diseño*

Es la única métrica fuera de rango. **No es un problema de peso**: comprimir los
videos bajó el payload un 82 % y el LCP casi no se movió, así que no es la
descarga lo que lo frena.

La causa más probable es la animación de entrada. En `src/index.css` línea 317:

```css
[data-reveal] {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.95s ..., transform 0.95s ...;
}
```

Todo lo que entra con esa animación arranca invisible y tarda casi un segundo en
aparecer. Lighthouse mide cuándo se ve el elemento más grande, y con este efecto
ese momento llega ~1 s más tarde de lo que llegaría sin él.

Hay dos caminos, y es una decisión tuya porque toca la sensación del sitio:

- **Dejarlo como está.** La animación es parte de la identidad de la página y se
  ve muy bien. 91 en mobile es un buen puntaje y Google no penaliza por esto.
- **Acortar la animación sólo en la primera pantalla** (de 0,95 s a ~0,45 s),
  dejando el resto igual. Probablemente baje el LCP cerca de medio segundo y casi
  no se note al ojo.

Mi recomendación: **desplegá así**. Si más adelante querés exprimir el número,
probamos la segunda opción y medimos.

### Imágenes algo más grandes que su lugar en pantalla — *impacto bajo*

En mobile algunas fotos del bento se bajan en 800 px para mostrarse en un recuadro
más chico (`joya-16`, `mate-1`, `bombillas`). El ahorro sería de unos 100 KB en
total. Con el payload ya en 1,2 MB no vale la pena tocarlo ahora.

### Falsos positivos (no son errores)

- **`llms.txt does not follow recommendations`** — es una convención nueva para
  agentes de IA, no afecta a Google ni a los visitantes. Ignorable.
- **`Network dependency tree` / `Render-blocking requests`** — señala el CSS
  principal (13 KB, 161 ms). Separarlo en crítico y diferido complica el
  mantenimiento para ganar poco. No lo tocaría.

---

## Revisión general del proyecto

Además del rendimiento, revisé el resto:

**Sin errores.** El build compila limpio, sin warnings. Las 50 fichas de producto
tienen su imagen, no hay IDs repetidos, y todas las referencias a archivos del
sitio resuelven bien (revisado en las dos direcciones: nada roto, nada sobrante
referenciado).

**SEO y datos estructurados en orden.** `index.html` tiene título, descripción,
canonical, Open Graph e imagen de compartir; hay `sitemap.xml` con las cuatro
rutas y `robots.txt` correcto. El bloque JewelryStore de schema.org incluye
dirección, teléfono, horarios y la sucursal de Montevideo.

**Limpieza hecha.** La raíz del proyecto tenía basura acumulada: 44 archivos
`vite.config.js.timestamp-*.mjs` (los borré, Vite los regenera solo), cuatro
`.tgz` temporales, un `_backup-scaffold` y una guía de productos vieja que quedó
sustituida por `COMO-CARGAR-PRODUCTOS.md`. Todo lo que no era descartable de plano
quedó en `_sin-uso/proyecto/`.

**Un punto a decidir antes del deploy:** la carpeta `fotos-originales/` (54 MB) no
la usa el sitio. Si son los originales sin comprimir que querés conservar,
guardalos fuera del proyecto; si no, se pueden borrar.

---

## Antes de publicar

1. **Dominio.** `index.html`, `sitemap.xml` y `robots.txt` apuntan a
   `joyeriavicar.com.uy`. Si el dominio final es otro, hay que cambiarlo en esos
   tres archivos.
2. **Redes sociales.** En el pie, los enlaces de Instagram y Facebook van a
   `instagram.com` y `facebook.com` genéricos — falta completarlos con los
   perfiles reales de la joyería.
3. **Teléfono de Montevideo.** Figura `+598 2900 5678`; conviene confirmarlo.
4. **Email.** `contacto@joyeriavicar.com.uy` tiene que existir y estar leyéndose.
5. **Redirecciones del hosting.** Es una SPA con React Router: hay que configurar
   que cualquier ruta sirva `index.html`, o entrar directo a
   `tudominio.com/productos` va a dar 404. En Netlify es un archivo `_redirects`
   con `/* /index.html 200`; en Vercel se configura solo.
