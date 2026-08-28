# Auditoría SEO — Joyería Vicar

Hecha el 27/08/2026 sobre el código del sitio, antes del primer deploy.
Framework: skill `seo-audit`. Dos preguntas concretas: **"joyería uruguay"** y
**"joyería vicar"**.

---

## Respuesta corta a las dos búsquedas

### "joyería vicar" → sí, se puede ser primero. Con una condición.

Es tu marca. Nadie más compite por ese nombre, y una web propia bien hecha
gana casi siempre. **Pero hoy hay dos sitios de la misma joyería:**

- `joyeriavicar.com` — ya existe y está online
- `joyeriavicar.com.uy` — el que estamos por publicar

Esto se llama **canibalización**: Google ve dos sitios de la misma marca, reparte
la autoridad entre los dos y termina posicionando peor a los dos de lo que
posicionaría a uno solo. Además, Instagram, TikTok y Facebook también compiten
por ese nombre.

**Lo que hay que hacer, antes que cualquier otra cosa:** elegir un dominio y
redirigir el otro con un 301 permanente. Si el viejo tiene años de antigüedad y
enlaces, conviene quedarse con ese y montarle el sitio nuevo encima. Si arrancás
de cero con el `.com.uy`, el `.com` tiene que redirigir ahí.

Sin resolver esto, ninguna otra optimización rinde lo que debería.

### "joyería uruguay" → no, y te explico por qué no conviene perseguirla

Los primeros resultados hoy son [Facello](https://www.facellojoyeros.com.uy/),
[Riviera](https://www.rivierajoyas.com.uy/),
[Olimpo](https://www.joyeriaolimpo.com.uy/),
[Revello](https://www.joyeriarevello.com.uy/) y
[Brescia](https://bresciajoyas.com/): joyerías de Montevideo con tiendas online,
años de antigüedad y cientos de enlaces apuntándoles.

Alcanzarlas llevaría años de trabajo sostenido de contenido y enlaces. Y aun
lográndolo, el que busca "joyería uruguay" desde Montevideo casi nunca va a
comprarle a una joyería de Tacuarembó: busca una cerca suyo.

Es una búsqueda cara, lenta y con poca intención de compra para vos.

---

## Dónde sí podés ser primero, y rápido

Estas búsquedas tienen menos volumen pero **muchísima más intención de compra**,
y la competencia es floja o inexistente:

| Búsqueda | Quién rankea hoy | Dificultad |
|---|---|---|
| joyería tacuarembó | Sólo directorios (1122, PlanetaUruguay) | **Muy fácil** |
| joyero tacuarembó | Directorios | **Muy fácil** |
| cuchillos criollos artesanales uruguay | Disperso, sin dominante claro | Fácil |
| mates con iniciales uruguay | MercadoLibre y vendedores sueltos | Fácil |
| grabado láser tacuarembó | Prácticamente nadie | **Muy fácil** |
| alianzas de oro tacuarembó | Nadie | **Muy fácil** |
| matricería uruguay | Muy poco | Fácil |
| arreglo de relojes tacuarembó | Nadie | **Muy fácil** |

Los directorios que rankean hoy en "joyería tacuarembó" son páginas genéricas sin
fotos ni contenido real. Un sitio propio con 50 piezas fotografiadas les pasa por
arriba sin esfuerzo.

**Mi recomendación de estrategia:** ser el número uno indiscutido en Tacuarembó y
en los nichos artesanales (cuchillos, mates, grabado, matricería), y dejar
"joyería uruguay" como algo que puede llegar solo, con los años, si el sitio
crece. Perseguirla de entrada es gastar en la pelea equivocada.

---

## Lo más importante no está en la web: Google Business Profile

Para "joyería tacuarembó" y todas las búsquedas locales, lo que decide quién
aparece primero **no es la web, es la ficha de Google Business Profile** — el
recuadro con el mapa, las estrellas y el horario que sale arriba de todo.

Si no está creada o está incompleta, ninguna optimización del sitio compensa eso.
Qué hace falta:

1. Reclamar la ficha en google.com/business con la dirección de 25 de Mayo 381.
2. Categoría principal **Joyería**; secundarias: Taller de reparación de joyas,
   Relojería.
3. Subir fotos reales — las mismas piezas del catálogo sirven. Las fichas con
   muchas fotos reciben bastante más clics.
4. Horarios, teléfono y web exactamente iguales a los del sitio (Google cruza
   esos datos; si no coinciden, desconfía).
5. **Pedir reseñas.** Es el factor que más mueve la aguja en el mapa. Diez
   reseñas reales de clientes valen más que cualquier cosa que hagamos en el
   código.
6. Publicar novedades cada tanto — las piezas nuevas del mes sirven.

Lo mismo para la sucursal de Montevideo, con su propia ficha.

---

## Lo que arreglé en el sitio hoy

### 1. Canonical y etiquetas de compartir apuntaban siempre a la home — *era un error real*

Al ser una SPA, todas las rutas comparten el `<head>` del `index.html`. El
`canonical` estaba fijo en la home, así que **Google veía /productos, /nosotros y
/contacto diciendo "la página buena es la home"** — y podía terminar indexando
una sola. Lo mismo con `og:url` y `og:title`: compartir cualquier página por
WhatsApp mostraba siempre el título de la portada.

Ahora `src/hooks/usePage.js` reescribe canonical, `og:url`, `og:title` y
`og:description` en cada ruta. Este era el hallazgo más importante de la
auditoría técnica.

### 2. Títulos y descripciones fuera de rango

Google corta los títulos a ~60 caracteres y las descripciones a ~160. Tres
títulos se cortaban y dos descripciones también:

| Página | Antes | Ahora |
|---|---|---|
| Home | 80 car. (cortado) | **53** |
| Productos | 70 car. (cortado) | **46** |
| Nosotros | 71 car. (cortado) | **48** |
| Descripción Home | 181 car. | **157** |
| Descripción Productos | 174 car. | **147** |

Además metí "envíos a todo el Uruguay" en la descripción de la home: es lo que
resuelve la duda de alguien que busca desde otro departamento.

### 3. Cada categoría ahora tiene su propio título

Antes, filtrar por Mates o Cuchillería no cambiaba nada para Google. Ahora
`/productos?cat=mates` se anuncia como *"Mates — Joyería Vicar | Tacuarembó,
Uruguay"*, con su descripción propia. Son varias búsquedas distintas cubiertas
en vez de una sola.

### 4. Datos estructurados de producto

Agregué el `ItemList` con cada pieza, su precio, su moneda y su foto. Es lo que
habilita que Google muestre **el precio y la imagen directamente en el
resultado** en vez de un enlace pelado. Se arma con lo que está a la vista y se
actualiza según el filtro.

### 5. Redes sociales enlazadas de verdad

Instagram, TikTok y Facebook ahora apuntan a los perfiles reales (@joyeriavicar)
y están declarados en `sameAs` del schema, que es como Google asocia las cuentas
al negocio.

### 6. Sitemap con fechas

Le agregué `lastmod` y `changefreq`. Ayuda a que Google vuelva a pasar por
/productos seguido, que es la página que va a cambiar todos los meses.

---

## Lo que queda pendiente, por orden de impacto

### 1. Definir un solo dominio — *crítico, antes de publicar*

Ya explicado arriba. Es la decisión que más pesa de toda esta lista.

### 2. Google Business Profile — *crítico, y no es trabajo de código*

Ya explicado arriba. Para las búsquedas locales, esto vale más que el sitio.

### 3. El HTML sale vacío — *importante, tiene solución en dos niveles*

El sitio es una SPA: el HTML que se sirve es `<div id="root"></div>` y todo el
contenido lo dibuja JavaScript después. Google sabe ejecutar JavaScript, pero lo
hace en una segunda pasada más lenta y menos confiable. Bing y varios de los
rastreadores de IA (que cada vez traen más gente) directamente no lo hacen bien.

Dos caminos:

- **Ahora, gratis:** publicar así. Para un negocio local con pocas páginas, Google
  lo va a indexar igual. Se verifica a la semana con `site:tudominio.com` en
  Google: si aparecen las cuatro páginas, está funcionando.
- **Cuando quieras dar el salto:** agregar prerenderizado al build. El sitio queda
  igual para el visitante, pero cada ruta se guarda como HTML completo. Es un
  cambio de configuración, no una reescritura. Lo dejo señalado para hacerlo con
  calma después del primer deploy, no antes.

### 4. Los H1 son poéticos, no descriptivos — *decisión de diseño, tuya*

Google le da bastante peso al H1 de cada página. Hoy son *"Piezas con historia."*,
*"Hablemos."*, *"Veinte años de oficio."* — hermosos, pero no le dicen a Google de
qué trata la página.

No lo cambié porque es la voz del sitio y me parece un acierto de diseño. Si
quisieras ganar ese punto sin perder el tono, la salida elegante es usar la línea
chiquita dorada de arriba (la "ceja"): en vez de *"La colección"* podría decir
*"Catálogo de joyería y artesanía criolla — Tacuarembó"*. Se mantiene el título
poético abajo y Google se lleva las palabras que necesita. Decime si querés que
lo pruebe.

### 5. URLs de categoría con parámetros

Hoy es `/productos?cat=mates`. Google lo indexa, pero `/productos/mates` rankea
mejor y se lee mejor cuando alguien lo comparte. Es un cambio de rutas de tamaño
medio; lo dejaría para una segunda etapa, junto con el prerenderizado.

### 6. Nombres de archivo de las fotos

`joya-16-800.avif` no le dice nada a Google. `anillo-policia-plata-925.avif`
sí, y ayuda en Google Imágenes — que para joyería trae bastante tráfico. No es
urgente y renombrar ahora rompería el catálogo; lo natural es aplicarlo de acá en
adelante para las piezas nuevas, si te resulta cómodo.

### 7. Contenido que hoy no existe y traería búsquedas

El sitio muestra piezas, pero no responde preguntas. Cada una de estas es una
búsqueda real con gente detrás:

- "¿Cómo saber mi talle de anillo?" — se busca muchísimo y termina en compra
- "¿Cuál es la diferencia entre plata 925 y 900?"
- "¿Cómo curar un mate nuevo?" — mucho volumen, y engancha con lo que vendés
- "¿Cuánto cuesta grabar una alianza?"
- "¿Cómo cuidar un cuchillo criollo?"

Cuatro o cinco notas cortas, escritas por vos con lo que sabés del oficio, valen
más que cualquier truco técnico. Google premia justamente eso: experiencia real
de primera mano. Y son las páginas que después atraen enlaces.

---

## Estado técnico general

Lo bueno, para que quede constancia:

- ✅ **Schema de negocio local completo** — JewelryStore con dirección, teléfono,
  horarios, coordenadas y la sucursal de Montevideo. Muchos sitios de este rubro
  no lo tienen.
- ✅ **robots.txt correcto**, sin bloqueos accidentales, con el sitemap declarado.
- ✅ **100 en SEO, accesibilidad y buenas prácticas** en Lighthouse.
- ✅ **CLS en 0** — la página no salta al cargar. Google lo mide y lo premia.
- ✅ **Responsive real**, viewport bien configurado, mobile-first.
- ✅ **NAP consistente** (nombre, dirección, teléfono iguales en todo el sitio).
- ✅ **Imágenes en avif/webp con lazy loading** y alt descriptivo en el catálogo.
- ✅ **Datos de contacto visibles** y HTTPS (lo dará el hosting).

---

## Los tres pasos concretos, en orden

1. **Elegir el dominio** y redirigir el otro con 301. Antes de publicar.
2. **Reclamar y completar el Google Business Profile**, y empezar a pedir
   reseñas a los clientes del mostrador. Esto gana "joyería tacuarembó".
3. **Publicar el sitio** y, a la semana, buscar `site:tudominio.com` en Google
   para confirmar que las cuatro páginas quedaron indexadas.

Con eso, "joyería vicar" debería ser tuyo en pocas semanas. "Joyería tacuarembó",
en unos meses. "Joyería uruguay" es otra liga y no la buscaría.
