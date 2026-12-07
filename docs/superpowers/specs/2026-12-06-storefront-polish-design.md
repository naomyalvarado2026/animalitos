# Diseño: mejora visual de tienda y fichas AdoptaME

**Estado:** Aprobado por el usuario para ejecución y publicación  
**Fecha:** 2026-12-06  
**Alcance acordado:** mejora de tienda y fichas, más todos los cambios ya pendientes del checkout al iniciar la publicación, según la ampliación explícita del usuario.

## Objetivo

Hacer que la tienda de AdoptaME se sienta cuidada, cálida y confiable, con una presentación más clara de sus propuestas de merchandising y una galería de producto ordenada. Integrar y publicar también el resto del trabajo pendiente que el usuario incluyó expresamente. La tienda debe invitar a explorar y consultar sin insinuar que existe compra o cobro en línea.

## Usuarios y necesidad

Personas que visitan AdoptaME para conocer artículos solidarios, comparar sus diseños y consultar al equipo. Deben entender rápidamente qué se ofrece, qué imágenes corresponden a cada artículo y qué información todavía está pendiente de validación.

## Alcance

- Publicar todos los cambios rastreados y no rastreados que estaban pendientes en el checkout al iniciar esta pasada, después de revisar su contenido, licencias, privacidad y estado respecto de `origin/main`.
- Pulir la tienda en `StorePage.tsx`: encabezado visible y compacto, controles de catálogo y tarjetas, con mejor jerarquía y consistencia.
- Pulir las fichas en `ProductDetailDialog.tsx`: galería legible, miniaturas consistentes, datos del artículo y selector de variantes cuando aplique.
- Corregir las listas de imágenes públicas por producto en `storeProductImages.ts` y el flujo de galería en `useStoreProducts.ts` para que una imagen retirada no reaparezca desde otra fuente o como alternativa de variante.
- Incluir las mejoras públicas de inicio, galería, proceso, perfiles, donaciones y FAQ; las mejoras del panel de administración; los cambios de Android, sus pruebas y documentación; dependencias; campaña gráfica y avisos de terceros que ya formaban parte del snapshot autorizado.
- Mantener el sitio en español, el catálogo y su contenido existente, los precios de referencia y la acción de consulta.

## Fuera de alcance

- Añadir cambios nuevos fuera del snapshot pendiente y de la mejora acordada para tienda y fichas.
- Cambiar contenido persistido, catálogo de base de datos, precios, disponibilidad o lógica administrativa.
- Añadir carrito, órdenes, checkout, pagos, cobros o automatizaciones de venta.
- Instalar una biblioteca nueva, borrar archivos fuente de imágenes o revertir cambios pendientes del repositorio.

## Dirección visual

Usar una estética editorial de tienda solidaria: composición luminosa, fotografías amplias, títulos con personalidad y controles discretos. Mantener espacio en blanco para que cada artículo sea el foco; reducir adornos que compitan con los productos. Reutilizar la tipografía Poppins y componentes, iconos y patrones de interacción existentes.

### Paleta de marca

| Token | Color | Uso |
| --- | --- | --- |
| Tinta nocturna | `#17022b` | Texto principal y superficies oscuras puntuales |
| Morado marca | `#3c096c` | Acciones primarias, precio y selección activa |
| Coral | `#ff8069` | Acentos pequeños, estados y detalles de marca |
| Lavanda | `#e0beff` | Etiquetas y apoyos visuales |
| Lavanda pálida | `#f1e2ff` | Fondos suaves de selección y chips |
| Crema | `#fffdf9` | Fondo principal de tienda y ficha |

Los contrastes de texto y foco deben seguir siendo claros sobre esos fondos. No introducir gradientes decorativos en cada tarjeta ni nuevos colores de marca.

### Composición de tienda

En escritorio, una franja inicial breve identifica la tienda solidaria y explica su propósito. Debajo van búsqueda, categorías y ordenamiento en una línea flexible; luego el catálogo conserva su grilla existente de tres columnas. Cada tarjeta prioriza una imagen nítida con relación de aspecto consistente, título, categoría, precio de referencia, estado de propuesta y acceso claro a la ficha. El control seleccionado, foco de teclado y estados vacíos deben ser reconocibles.

En móvil, el encabezado y los controles se apilan sin ocupar demasiado alto; búsqueda y categorías pueden desplazarse horizontalmente si no caben. Las tarjetas fluyen a una columna, conservan un área cómoda de toque y no recortan el artículo.

### Composición de ficha

En escritorio, mantener el diálogo con dos zonas: galería a la izquierda e información a la derecha. La imagen principal es el foco; flechas, contador y miniaturas quedan vinculados al mismo índice. La columna de información presenta categoría, nombre, descripción breve, precio de referencia, nota de validación, opciones aplicables y el botón de consulta. Especificaciones detalladas siguen debajo cuando el artículo las tenga.

En móvil, apilar galería e información, mostrar miniaturas como tira desplazable y mantener accesible el cierre del diálogo. Evitar que los controles tapen el artículo o que un panel fijo oculte el CTA.

Los bordes, sombras, radios y espacios deben sentirse consistentes con la interfaz existente. El movimiento se limita a transiciones breves de selección y hover, y respeta `prefers-reduced-motion`.

### Boceto de estructura

```text
TIENDA SOLIDARIA
Artículos para acompañar a tu mejor amigo
Propuestas de referencia; detalles y disponibilidad por confirmar.
[ Buscar artículos… ]  [ categorías ]  [ ordenar ]

[ imagen ]       [ imagen ]       [ imagen ]
Nombre           Nombre           Nombre
$00.00 USD       $00.00 USD       $00.00 USD
[ Ver propuesta ][ Ver propuesta ][ Ver propuesta ]

Ficha (escritorio)
┌─────────────────────────────┬──────────────────────────────────┐
│                             │ CATEGORÍA · PROPUESTA             │
│       Imagen principal      │ Nombre del artículo              │
│   anterior   contador sig.  │ Descripción y precio de referencia│
│        miniaturas           │ Variantes si corresponden         │
│                             │ [ Consultar esta propuesta ]      │
└─────────────────────────────┴──────────────────────────────────┘
```

## Curaduría de imágenes solicitada

Las marcas rojas son la referencia de retiro. Solo se quitan las imágenes de las galerías públicas; los originales se conservan. Las imágenes que queden siguen presentándose como material de referencia de una propuesta, sujeto a validación.

| Artículo | Imágenes que se retiran | Imágenes que se conservan |
| --- | --- | --- |
| Camiseta AdoptaME general (`camiseta-adoptame`) | `camiseta-modelo.jpg` | `camiseta-doblada.jpg`, `camiseta-mockup.jpg` |
| Tomatodo (`termo-huellas`) | `tomatodo-frente.jpg`, `tomatodo-angulo.jpg`, `tomatodo-detalle.jpg` | Las 2 miniaturas sin tachar: `tomatodo-estudio.jpg`, `tomatodo-ambiente.jpg` |
| Tote bag (`tote-bag-adoptame`) | `bolso-frente.jpg`, `bolso-paseo.jpg` | `bolso-estudio.jpg`, `bolso-ambiente.jpg` |
| Manta abrazos (`manta-abrazos`) | `toalla-frente.jpg`, `toalla-detalle.jpg` | `toalla-doblada.jpg`, `toalla-en-uso.jpg` |
| Pañuelo (`panuelo-me-eligieron`) | `panuelo-frente.jpg`, `panuelo-detalle.jpg` | `panuelo-estudio.jpg`, `panuelo-en-perro.jpg` |
| Buzo de la manada (`buzo-manada`) | Fotos de camisetas que aparecen en esa ficha | Solo la imagen del buzo |
| Gorra (`gorra-adoptame`) | Foto de camiseta que aparece en esa ficha | Imagen o imágenes de la gorra; conservar variantes de color solo si muestran la gorra |
| Camisetas por perrito (`camiseta-{perrito}`) | Ninguna de las dos nuevas imágenes asociadas a cada perrito | Mantener las 2 imágenes correspondientes al mismo perrito |

La selección del tomatodo sigue la confirmación del usuario: se conservan las dos miniaturas sin tachar en la ficha detallada. Los reemplazos deben ser la fuente efectiva de la galería; imágenes antiguas del catálogo o fallbacks de variantes no deben volver a insertar las fotos retiradas.

## Contenido y comportamiento

- Mantener importes como precios de referencia y mostrar claramente “Sujeto a validación”.
- El CTA se mantiene como “Consultar esta propuesta” y continúa el flujo existente. La consulta no representa una orden ni realiza cobros.
- Mostrar opciones de talla, color o diseño solo cuando correspondan al artículo, con selección visible y controles utilizables por teclado.
- El contador de galería debe reflejar las imágenes disponibles después de la curaduría. Una sola imagen no muestra flechas innecesarias.
- No esconder controles de filtrado u ordenamiento ni cambiar su comportamiento existente.

## Accesibilidad, responsive y rendimiento

- Conservar el diálogo accesible existente: foco contenido, cierre por Escape y retorno de foco al activador.
- Etiquetar flechas, selector de miniaturas y variantes; las imágenes llevan texto alternativo según el producto y la variante.
- Asegurar foco visible, estados no comunicados solo por color, y áreas de toque suficientes en móvil.
- Mantener soporte para movimiento reducido y cargas resilientes de imagen.
- Reutilizar imágenes locales ya preparadas y tamaños responsivos; no sumar dependencias ni transferencias sin necesidad.

## Decisión de componentes y tecnologías

Se conserva React, Tailwind, Motion, Lucide y el diálogo/galería existentes. Los MCP con catálogos que respondieron fueron shadcn, Magic UI y HeroUI. El catálogo de shadcn no tenía registros configurados, así que se revisaron sus fichas oficiales. Para los demás candidatos se consultaron sus catálogos o documentación oficial: Base UI, Radix, Sonner, Vaul, cmdk, NumberFlow, Beautiful UI, Rare UI, Aceternity UI y 21st.dev.

| Candidato y patrón concreto | Hallazgo y decisión |
| --- | --- |
| shadcn Carousel | Usa Embla, que no está instalado. El carrusel actual ya cubre flechas, contador y miniaturas; no se añade dependencia. |
| Base UI / Radix Dialog | Documentan foco, Escape y scroll del diálogo. Son patrones útiles de referencia, pero el `AccessibleDialog` del proyecto ya resuelve este flujo. |
| Magic UI Lens | Amplía una imagen bajo el puntero; no organiza miniaturas ni mejora la selección de la foto activa. No se añade zoom. |
| HeroUI Card | Tarjeta genérica y otro sistema visual; las tarjetas existentes se pueden pulir directamente. |
| Beautiful UI Radio Cards | Ofrece tarjetas de selección para planes y opciones. Las variantes actuales ya tienen controles y no requieren una grilla de opciones con precio. |
| Aceternity UI Cards / Images Slider | Son patrones interactivos de tarjetas y slider. Sus efectos no aportan una ventaja clara para esta galería compacta. |
| 21st.dev Product Rail Gallery | El catálogo contiene patrones de ecommerce y una galería de producto tipo hero; excede la necesidad de refinar el catálogo y la ficha existente. |
| Rare UI | Catálogo centrado en componentes animados; no se encontró una galería de producto que supere el componente local. |
| Sonner | Es una capa de notificaciones; ya existe en dependencias y el rediseño no necesita sumar mensajes toast. |
| Vaul | Es un drawer con gestos; la ficha existente ya usa diálogo en escritorio y móvil. |
| cmdk | Es un menú de comandos/combobox; la tienda solo necesita su búsqueda y filtros actuales. |
| NumberFlow | Anima cambios de números. Los precios son referencias estáticas y no deben sugerir un precio dinámico. |

No se selecciona ni instala una biblioteca nueva. Se mantiene una única base visual. Las licencias de las piezas revisadas no se incorporan al producto porque no se copia ni añade código de terceros; tampoco cambian las versiones del proyecto.

Referencias oficiales consultadas:

- [shadcn Carousel](https://ui.shadcn.com/docs/components/aria/carousel), [Radix Dialog](https://www.radix-ui.com/primitives/docs/components/dialog) y [Base UI Dialog](https://base-ui.com/react/components/dialog)
- [Magic UI Lens](https://magicui.design/docs/components/lens) y [HeroUI Card](https://heroui.com/en/docs/react/components/card)
- [Beautiful UI Radio Cards](https://beautiful-ui.dev/components/radio-cards), [Rare UI](https://www.rareui.com/) y [Aceternity UI Cards](https://ui.aceternity.com/components/cards-free)
- [21st.dev ecommerce catalog](https://21st.dev/community/components/s/ecommerce), [Vaul](https://vaul.emilkowal.ski/getting-started), [cmdk](https://github.com/dip/cmdk), [Sonner](https://github.com/emilkowalski/sonner) y [NumberFlow](https://number-flow.barvian.me/)

## Límites de implementación

- Integrar sobre el código actual sin eliminar cambios ajenos o trabajo pendiente.
- Mantener los originales y las imágenes aprobadas de los diseños por perrito.
- No alterar persistencia, pagos, estados de propuesta ni destinos del flujo de consulta.
- Actualizar documentación de imágenes solo si cambia la asignación pública; no duplicar datos en otro catálogo.

## Criterios de aceptación visual y funcional

1. La tienda y las fichas presentan una jerarquía clara y coherente en escritorio y móvil, usando los tokens y tipografía existentes.
2. Cada producto muestra únicamente las imágenes de la tabla y ninguna imagen retirada reaparece por una ruta alternativa.
3. Navegación de galería, opciones y cierre siguen siendo claros por teclado, tacto y lector de pantalla.
4. Precio, estado de validación y consulta conservan el significado actual: propuestas, sin pedido ni cobro.
5. No se instalan bibliotecas nuevas ni se borran fuentes originales.

## Pregunta pendiente

Ninguna. La cantidad final de imágenes del tomatodo ya fue confirmada: conservar las dos sin tachar.
