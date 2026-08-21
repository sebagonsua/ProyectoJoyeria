# Cómo cargar productos

Todo el catálogo vive en un solo archivo: **`src/data/productos.js`**. No hace falta tocar nada más.

---

## 1. Agregar un producto

Buscá el bloque de la categoría que corresponde y pegá una línea nueva copiando la de arriba:

```js
{ id: 38, cat: 'joyeria', img: 'esclava-plata', nombre: 'Esclava gruesa rayada · Plata 925', desc: 'Con dije y medalla de borde labrado. Plata certificada.', precio: '$ 3.200' },
```

Los seis campos:

| campo    | qué va                                                                 |
| -------- | ---------------------------------------------------------------------- |
| `id`     | Un número que **no se repita** con ningún otro. Seguí de largo: 38, 39, 40… |
| `cat`    | La categoría. Tiene que ser una de las claves de la lista de abajo.    |
| `img`    | Nombre de la foto **sin extensión**, o `null` si todavía no tenés foto. |
| `nombre` | Título de la card. Lo que se lee primero.                              |
| `desc`   | Una o dos frases. Lo que en WhatsApp mandás como detalle.              |
| `precio` | Texto libre: `'$ 3.200'`, o `'Consultar'` si no querés publicarlo.     |

**Cuidado con la coma final** de cada línea, y que las comillas sean simples `'`.
Si te comés una coma, el sitio queda en blanco — es el error más común.

### Categorías válidas

`joyeria` · `relojes` · `mates` · `bombillas` · `termos` · `cuchillos` · `lapiceras` · `matrices`

El orden en que se muestran las categorías (y los filtros) sale de la lista `CATEGORIAS`, arriba del todo del archivo. Si cambiás ese orden, cambia en toda la web sola.

---

## 2. Agregar la foto

1. Poné la foto original en la carpeta **`fotos-nuevas/`** (creála si no está).
2. Nombrala en minúsculas y con guiones: `esclava-plata.jpg`. Sin espacios ni tildes.
3. Corré una sola vez:

   ```
   npm install
   ```

   y después, cada vez que agregues fotos:

   ```
   npm run imagenes
   ```

4. La consola te va a mostrar `✓ esclava-plata.jpg -> img: 'esclava-plata'`.
   Ese texto entre comillas es lo que ponés en el campo `img`.

El script genera solo las 8 versiones que el sitio necesita (distintos tamaños y formatos) para que cargue rápido en el celular. No copies fotos a mano a `public/img`.

**Si todavía no tenés la foto:** poné `img: null`. La card muestra un ícono dorado de la categoría y el texto "Consultá en el local". Queda prolijo, no roto.

---

## 3. Sacar o esconder un producto

- **Sacarlo:** borrá la línea entera.
- **Esconderlo un rato:** ponele `//` adelante. Queda ahí, sin mostrarse.

```js
// { id: 12, cat: 'cuchillos', img: 'escotto', nombre: 'Pieza de colección · Escotto', ... },
```

---

## 4. Cambiar los destacados de la portada

Al final del archivo hay una línea así:

```js
export const DESTACADOS = [1, 5, 17, 16, 20, 4].map(...)
```

Esos son los `id` de las piezas que salen en el carrusel de la home, en ese orden. Cambiá los números por los que quieras. Podés poner más o menos de seis.

---

## 5. Ver los cambios

```
npm run dev
```

Abrí la dirección que te muestra la consola. Se actualiza solo cada vez que guardás el archivo.

Cuando esté como querés:

```
npm run build
```

y subís la carpeta `dist/`.

---

## Si algo se rompe

El sitio queda en blanco casi siempre por lo mismo: una coma de más, una coma de menos, o una comilla sin cerrar. Abrí la consola del navegador (F12) — la primera línea roja te dice la línea del archivo.

Antes de tocar, hacé una copia de `productos.js`. Y si podés, poné el proyecto en git: es la única forma de volver atrás si algo se pierde.
