# Cómo cargar productos nuevos

Guía corta para cuando la joyería pasa fotos nuevas.

---

## 1. Poner las fotos en su carpeta

Cada producto vive en **su propia carpeta**, dentro de la categoría que le corresponde:

```
fotos-productos/
├── Joyeria/       → Joya 1, Joya 2, Joya 3 ...
├── Relojes/       → Reloj 1, Reloj 2 ...
├── Mates/         → Mate 1, Mate 2 ...
├── Bombillas/     → Bombilla 1 ...
├── Termos/        → Termo 1 ...
├── Cuchilleria/   → Cuchillo 1 ...
├── Lapiceras/     → Lapicera 1 ...
├── Matriceria/    → Matriz 1 ...
└── Billeteras/    → Billetera 1 ...
```

Reglas simples:

- **Una carpeta = un producto.** Si es la misma pieza vista de tres ángulos, van las tres fotos en la misma carpeta.
- **El número sigue la cuenta.** Si la última es `Joya 21`, la próxima es `Joya 22`. No hay tope de 20.
- **El nombre del archivo no importa** — puede ser el de WhatsApp tal cual. El sistema lo renombra solo.
- **Sólo fotos del producto.** Cualquier otro archivo (capturas, notas, imágenes sueltas) confunde el orden. Si hay algo que no es foto del producto, sacalo de la carpeta.
- **El orden alfabético manda.** La primera foto en orden alfabético es la principal (la que se ve en la tarjeta del catálogo). Si querés forzar el orden, renombralas `1.jpg`, `2.jpg`, `3.jpg`.

---

## 2. Procesar las fotos

Abrí una terminal en la carpeta del proyecto y corré:

```bash
npm run nuevos
```

Esto:

- detecta sólo lo que todavía no fue procesado (podés correrlo cuantas veces quieras, no repite trabajo);
- genera las versiones optimizadas en `public/img` (tres tamaños, en avif/webp/jpg — es lo que hace que el sitio cargue rápido);
- imprime las líneas listas para pegar en el catálogo, y las guarda además en `fotos-productos/_pendientes.txt`.

Para procesar una sola categoría:

```bash
npm run nuevos joyeria
```

---

## 3. Completar los datos en el catálogo

Abrí `src/data/productos.js` y pegá las líneas que imprimió el paso anterior dentro del array `LISTA`, en la sección de su categoría. Cada línea viene así:

```js
{ id: 82, cat: 'joyeria', sub: 'anillos', imgs: ['joya-22', 'joya-22-b'], nombre: 'COMPLETAR — Joya 22', desc: 'COMPLETAR', precio: 'Consultar' },
```

Reemplazá los `COMPLETAR`:

| Campo | Qué va | Ejemplo |
|---|---|---|
| `nombre` | Nombre y material | `'Anillo maestra · Plata 925'` |
| `desc` | Una o dos frases | `'Anillo maestra en plata 925 con bordes en oro.'` |
| `precio` | Con símbolo, o `'Consultar'` | `'$ 7.500'` · `'U$S 205'` · `'Consultar'` |
| `sub` | Sólo en joyería (ver abajo) | `'anillos'` |

**Campos opcionales:**

- `descuentoPct: 15` → muestra el precio tachado y el nuevo calculado. Nada más que agregar.

---

## 4. Subcategorías de joyería

Dentro de Joyería el catálogo tiene un segundo filtro, para que el cliente vea sólo lo que busca. Cada joya lleva un campo `sub` con uno de estos valores:

| `sub` | Se muestra como |
|---|---|
| `anillos` | Anillos |
| `alianzas` | Alianzas |
| `cadenas` | Cadenas |
| `dijes` | Dijes |
| `esclavas` | Esclavas |
| `aros` | Aros |

Si algún día hace falta una categoría nueva (por ejemplo *pulseras*), se agrega en `SUBCATEGORIAS` dentro de `src/data/productos.js` y listo — la fila de filtros se arma sola.

---

## 5. Ver cómo quedó

```bash
npm run dev
```

Abrí la dirección que muestra la terminal y revisá la sección Productos.

---

## Preguntas frecuentes

**¿Y si me equivoqué en un precio o un nombre?**
Editá la línea en `src/data/productos.js`. No hace falta reprocesar fotos.

**¿Y si quiero cambiar la foto principal de un producto?**
Cambiá el orden en la lista `imgs` de esa línea: la primera es la que se ve en la tarjeta.

**¿Y si una foto salió mal y la reemplacé en la carpeta?**
Borrá de `public/img` los archivos que empiecen con ese nombre (ej. todos los `joya-22-*`) y volvé a correr `npm run nuevos`.

**¿Y si un producto se agotó?**
Borrá su línea de `src/data/productos.js`. Las fotos pueden quedar donde están por si vuelve.

**¿Qué es la carpeta `_sin-uso`?**
Material viejo que ya no usa el sitio (fotos de la etapa de prueba, videos sin usar). Se puede borrar entera cuando quieras confirmar que no hace falta nada de ahí.
