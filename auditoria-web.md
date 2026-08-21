# Auditoría Lighthouse — Joyería Vicar

Medido el 21/08/2026 sobre el **build de producción** (`vite build` + `vite preview`),
con los assets reales de `public/`. Lighthouse 13.4.1, Chromium headless.
Primera medición: no hay informe anterior con qué comparar.

---

## Puntajes

| Categoría | Mobile | Desktop |
|---|---|---|
| Rendimiento | **91** | 100 |
| Accesibilidad | **100** | 100 |
| Buenas prácticas | **100** | 100 |
| SEO | **100** | 100 |

Tu impresión era correcta: la web anda bien. Desktop está perfecto y mobile
en 91 ya es un buen número. Lo que sigue es lo que igual conviene tocar.

## Métricas (mobile, que es el perfil con el que Google indexa)

| Métrica | Valor | Umbral | Estado |
|---|---|---|---|
| LCP — pintado del elemento mayor | **3,5 s** | < 2,5 s | ⚠️ fuera de rango |
| FCP — primer pintado | 1,2 s | < 1,8 s | ✅ |
| CLS — saltos de layout | **0** | < 0,1 | ✅ perfecto |
| TBT — bloqueo del hilo | 110 ms | < 200 ms | ✅ |
| Speed Index | 1,2 s | — | ✅ |

**El LCP es lo único fuera de rango.** El resto está sano; el CLS en 0 es
un dato bueno de verdad, quiere decir que nada se mueve mientras carga.

## Qué encontré midiendo, no suponiendo

Probé cuatro hipótesis con mediciones reales en vez de asumir. Dos fallaron:

| Cambio probado | Rendimiento | LCP | Peso |
|---|---|---|---|
| Como está hoy | 91 | 3,5 s | 4.767 KB |
| ❌ Prerenderizar el HTML | 85 | 4,2 s | — |
| Diferir video + comprimirlo | 92 | 3,2 s | 706 KB |
| \+ achicar las fuentes | 96 | 2,8 s | 574 KB |
| \+ no precargar la itálica | **98** | **2,2 s** | **574 KB** |

Dos conclusiones que no eran obvias:

**El prerenderizado empeora las cosas** (91 → 85). Lo probé porque en la
charla anterior de SEO te lo había recomendado; medido, resultó falso para
este sitio. Retiro esa recomendación en cuanto a velocidad. Para SEO sigue
teniendo sentido, pero por los títulos por página, no por rendimiento.

**El LCP no lo fijaban los videos sino las fuentes.** Bajar el peso de
4.767 KB a 706 KB (–85%) movió el LCP apenas de 3,5 a 3,2 s. En cambio,
quitando las fuentes el LCP se iba a 2,0 s. El elemento del LCP es el texto
*"EL JOYERO DEL PUEBLO"* de la barra superior: con `font-display: swap` se
pinta primero con la fuente de sistema y se vuelve a pintar cuando llega
Fraunces — y ese segundo pintado es el que Lighthouse mide.

---

## Impacto alto

### 1. Fijar los ejes que las fuentes no usan — ahorra ~1,2 s de LCP

Es el cambio más grande y el menos visible: **no se nota en pantalla**.

Fraunces es una fuente variable con cuatro ejes: `opsz`, `wght`, `SOFT` y
`WONK`. Revisando `src/index.css`, el sitio sólo usa `wght` y `SOFT` (que
además animás de 0 a 100). **`WONK` está siempre en 0 y `opsz` no se
menciona nunca**, pero los datos de ambos ejes viajan igual en el archivo.

Fijándolos, las fuentes quedan a la mitad:

| Archivo | Antes | Después |
|---|---|---|
| `fraunces-latin-vf-italic.woff2` | 146,2 KB | **74,1 KB** |
| `fraunces-latin-vf-normal.woff2` | 118,2 KB | **58,4 KB** |

```bash
pip install fonttools brotli
```
```python
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

for f in ["fraunces-latin-vf-normal.woff2", "fraunces-latin-vf-italic.woff2"]:
    t = TTFont(f)
    dflt = {a.axisTag: a.defaultValue for a in t['fvar'].axes}
    # wght y SOFT quedan variables; opsz y WONK se fijan
    instancer.instantiateVariableFont(t, {"opsz": dflt["opsz"], "WONK": 0}, inplace=True)
    t.flavor = "woff2"
    t.save(f.replace(".woff2", "-slim.woff2"))
```

El nombre de la familia no cambia, así que el CSS funciona igual y la
animación de `SOFT` se mantiene.

### 2. No precargar la itálica — ahorra ~0,6 s más de LCP

`index.html:24` precarga las tres fuentes con prioridad alta. Las tres
compiten entre sí en la conexión móvil, y la itálica es la más pesada.
No hace falta precargarla: se sigue cargando desde el CSS cuando aparece
el primer texto en itálica, sólo que sin pelear con el pintado inicial.

```html
<!-- index.html:24 — borrar esta línea -->
<link rel="preload" href="/fonts/fraunces-latin-vf-italic.woff2" as="font" type="font/woff2" crossorigin />
```

Con los puntos 1 y 2: **rendimiento 91 → 98, LCP 3,5 s → 2,2 s** (en verde).

### 3. Cargar el video de la sección "Cita" recién cuando se acerca — ahorra 2 MB

`src/pages/Home.jsx:264`. Ese video (`pulliendo-bn.mp4`, 2 MB transferidos)
está **muy por debajo del pliegue** —hay que scrollear varias pantallas para
verlo— pero se descarga apenas abrís la página, porque un `<video autoPlay>`
sin atributo `preload` se carga entero de entrada.

Medido: el peso total baja de 4.767 KB a 2.718 KB (**–43%**) y el TBT se
corta a la mitad (110 → 50 ms).

El arreglo es cargarlo con un `IntersectionObserver` cuando el usuario se
acerca a la sección: `data-src` en vez de `src`, `preload="none"`, y asignar
el `src` real al entrar en pantalla. Ya lo tengo escrito y probado.

### 4. Comprimir el video del hero — ahorra 1,9 MB

`src/pages/Home.jsx:76` → `public/video_anillo.mp4`.

Está en **1920×1080 a 3,45 Mbps** y, aunque el `<video>` es `muted`,
**el archivo lleva una pista de audio AAC** que nadie escucha nunca.

```bash
ffmpeg -i video_anillo.mp4 -vf "scale=1280:-2" -an \
  -c:v libx264 -profile:v main -pix_fmt yuv420p -crf 30 -preset slow \
  -movflags +faststart video_anillo_opt.mp4
```

**2,10 MB → 0,13 MB.** El `-an` saca el audio; `-movflags +faststart` hace
que empiece a reproducirse sin bajar el archivo entero. Revisá el resultado
antes de reemplazar: si a 1280 px lo ves blando, subí a `-crf 26` o dejalo
en 1920 — igual va a pesar una fracción de lo que pesa hoy.

Aprovechá y bajá el `preload="auto"` de `Home.jsx:81` a `preload="metadata"`.

---

## Impacto medio

### 5. Hay ~58 MB de video muerto en `public/`

Ninguno de estos aparece referenciado en `src/`, pero se copian a `dist/`
en cada build y se suben al hosting:

| Archivo | Peso |
|---|---|
| `public/puliendonuevo.mp4` | 32 MB |
| `public/6263481-uhd_3840_2160_25fps.mp4` | 12,9 MB |
| `public/pulliendo.mp4` | 9,9 MB |
| `public/videoAnillo.mp4` | 3,5 MB |

No afectan la velocidad de la página (nadie los pide), pero inflan el
despliegue. Sumale los `_temp_reloj_img.tar.gz`, `_temp_reloj_img2.tar.gz`,
`_temp_reloj13.tar.gz` y `_temp_public.tgz` de la raíz, que son míos y ya
cumplieron su función.

Confirmá que no los uses en otro lado antes de borrarlos.

### 6. Dos imágenes más grandes de lo necesario — ~70 KB

- **`img/anillo-sello-800.avif`** (57 KB): se sirve en 800×638 para un
  espacio de 377×503. La variante de 480 px alcanza. Se corrige ajustando
  el `sizes` del `<Pic>` de ese panel del bento.
- **`img/vicar-marca-240.webp`** (35 KB): mal comprimida para lo que es —
  un logo de 85×92 en pantalla. Recomprimida baja a ~9 KB.

### 7. El CSS bloquea el render — 159 ms

`assets/index-*.css` son 12,6 KB comprimidos que frenan el primer pintado.
Se puede incrustar el CSS crítico en el `<head>` y cargar el resto en
diferido. Es de los cambios con peor relación esfuerzo/beneficio de la
lista: hacelo último, o no lo hagas.

---

## Cosméticos y falsos positivos

### 8. El botón del hero dice una cosa y anuncia otra — arreglar

`src/pages/Home.jsx:89`. Único hallazgo real de accesibilidad:

```jsx
aria-label="Bajar para ver el contenido"   // línea 89
<span className="hero-bajar-txt">Conocé más</span>   // línea 91
```

El `aria-label` pisa el texto visible, así que alguien que maneje el navegador
por voz y diga *"clic en Conocé más"* no lo activa: para el navegador ese
botón se llama otra cosa. Se arregla incluyendo el texto visible en la
etiqueta:

```jsx
aria-label="Conocé más — bajar para ver el contenido"
```

No baja el puntaje (accesibilidad da 100 igual), pero es un problema real
y son treinta segundos.

### 9. `llms.txt` — falso positivo, ignorar

Lighthouse 13 empezó a pedir un archivo `llms.txt` para que los modelos de
lenguaje entiendan el sitio. No afecta a Google ni a los usuarios, y no
tiene sentido para una joyería. Ignoralo.

### 10. `max-potential-fid` — ruido

Va atado al TBT, que ya está en 110 ms (bien) y baja a 30 ms aplicando los
puntos de arriba. No requiere acción propia.

---

## Orden sugerido

1. Fijar los ejes de las fuentes *(punto 1)* — mayor impacto, cero riesgo visual
2. Sacar la precarga de la itálica *(punto 2)* — una línea
3. Diferir el video de la cita *(punto 3)* — –2 MB
4. Comprimir el video del hero *(punto 4)* — –1,9 MB
5. Arreglar el `aria-label` del botón *(punto 8)* — treinta segundos
6. Limpiar los videos muertos *(punto 5)*
7. Las imágenes *(punto 6)*, y el CSS crítico *(punto 7)* sólo si sobra tiempo

Del 1 al 4, medido: **rendimiento 91 → 98, LCP 3,5 s → 2,2 s, peso 4.767 KB → 574 KB.**

---

## Nota sobre cómo se midió

Los números salen del build de producción servido con `vite preview`, nunca
del servidor de desarrollo. Mobile usa la simulación estándar de Lighthouse
(4G lento y CPU 4× más lenta), que es lo que se parece a un cliente mirando
el catálogo con datos en la calle — no a vos probando en la computadora del
local, que es por lo que la sentís fluida.

El aviso de caché no aparece porque `vite preview` ya manda las cabeceras;
verificá que tu hosting también las mande cuando publiques.
