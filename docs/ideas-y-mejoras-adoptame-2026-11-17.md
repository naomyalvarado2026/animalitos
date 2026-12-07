# Ideas y mejora de AdoptaME — 17 de noviembre de 2026

## Alcance y estado observado

Revisión del catálogo público, los componentes actuales y las fuentes consultadas el 17 de noviembre de 2026. La tienda ofrece 21 artículos, 12 camisetas asociadas a las fichas de la manada, filtros por producto y perrito, páginas de producto en diálogo y consultas manuales. El catálogo marca las imágenes como propuestas y los precios como referencias; disponibilidad, materiales, medidas, envío y pago se confirman con el equipo. La colección por perro y la conexión historia↔producto son una ventaja propia que conviene conservar.

La mejor fricción concreta es que las consultas de interés iban al contacto general sin decir qué diseño se eligió. Se corrigió localmente: ambos botones de consulta ahora llevan nombre del artículo y perros relacionados al formulario; el asunto y el mensaje quedan preparados y solicitan validar los datos del producto. El formulario conserva la posibilidad de editar todo. El código está listo para revisión local; esta mejora todavía no está publicada.

## Tres ideas existentes, mejor enfocadas

### 1. «La causa también se lleva puesta» → Colección de historias que se puede consultar

**Versión pulida:** cada producto abre una consulta con el artículo y, si corresponde, el perrito asociado. Desde ahí, la persona puede preguntar por precio final, opciones, medidas y envío. Las fichas del perro enlazan a su colección. Así cada objeto sirve como puerta a una historia real y el equipo recibe una solicitud clara.

**Límite:** los renders, precios de referencia y características propuestas no prometen stock, fabricación ni una donación específica.

**Estado:** el paso de consulta contextual ya está preparado localmente; el enlace entre perfiles y colección ya existe.

### 2. «Una compra, una señal de esperanza» → Validar demanda antes de producir

**Versión pulida:** tratar cada diseño como una propuesta seleccionable. Contar las consultas por producto durante una ventana definida y cotejar después el interés con cotizaciones reales y capacidad de producción. Decidir qué cotizar primero con esa combinación de señales.

**Prueba ligera:** durante cuatro semanas, registrar manualmente cuántas consultas corresponden a cada diseño, sin convertir una consulta en pedido ni pedir datos adicionales. Al final, comparar los productos más consultados con el coste y disponibilidad confirmados por proveedor.

**Éxito observable:** un orden de diseños para cotizar respaldado por consultas registradas y cotizaciones vigentes. No se presupone que el interés se convierta en ventas.

### 3. «Cada pedido ayuda» → Transparencia por actualizaciones comprobables

**Versión pulida:** contar periódicamente qué actividad de la manada se realizó y cuándo, con evidencia autorizada y cifras disponibles. Si todavía no se puede enlazar una venta con un gasto, explicar el propósito general sin atribuir porcentajes ni beneficios concretos a cada compra.

**Éxito observable:** cada publicación de impacto tiene fecha, fuente interna verificable y responsable de validarla antes de aparecer en el sitio.

## Banco de 15 ideas priorizadas

| # | Idea accionable | Motivo y condición |
|---|---|---|
| 1 | **Consulta contextual por diseño y perrito** | Reduce la pérdida de contexto del CTA; ya quedó implementada localmente con los componentes y el formulario existentes. |
| 2 | **Registro manual de interés por artículo** | Da una señal antes de cotizar o producir; primero acordar quién registra las consultas y por cuánto tiempo. No equivale a preventa. |
| 3 | **Ficha de producto con escala y uso** | Una foto contextual junto a una referencia humana/objeto y una vista cercana responde dudas visuales; usar renders claramente identificados y actualizar cuando exista producto real. Baymard recomienda imágenes «en escala» y con modelo para artículos que se visten. |
| 4 | **Galería con toma principal, detalle y contexto** | Ordenar las imágenes para que la primera muestre el producto completo, luego el diseño y al final una escena de uso. Ya hay galerías y fotos de estilo de vida; probar el orden y evitar duplicados. |
| 5 | **Compartir la colección de un perrito** | Enlace directo que abre su filtro y camiseta; permite difusión en redes y WhatsApp sin que la persona reconstruya la búsqueda. El filtro por perrito ya existe, así que priorizar una acción «Compartir» nativa y copiable. |
| 6 | **QR por historia o producto** | Llevar de una tarjeta impresa o feria a la ficha exacta del perro o diseño. Empezar con QR en materiales de campaña que se puedan reimprimir; no fabricar etiquetas permanentes aún. |
| 7 | **Selecciones de regalo curadas** | Mostrar combinaciones visuales (por ejemplo, camiseta + tomatodo) como propuesta editorial. Confirmar coste y disponibilidad antes de ofrecer precio de paquete. Shopify documenta paquetes como opción de catálogo, pero no obliga a instalar su aplicación. |
| 8 | **Guía de tallas y especificaciones verificadas** | Facilita decidir sobre camisetas cuando se hayan confirmado medidas, composición, técnica y proveedor. Mientras tanto, dejar visible qué dato sigue por validar. |
| 9 | **Comparador compacto de diseños** | Permitir comparar perro, paleta y producto a partir de las fichas existentes; construirlo solo si las consultas muestran dificultad para elegir entre camisetas. |
| 10 | **Microhistorias de los 12 perros** | Serie breve con una foto real aprobada, un rasgo confirmado de su relato y enlace a su ficha/colección. Revisar cada texto contra la fuente de historia antes de publicar. |
| 11 | **Difusión de historias hecha por la comunidad** | Invitar a compartir la ficha del perro y ofrecer una pieza descargable. Best Friends recomienda diversificar la difusión y facilitar el boca a boca; las imágenes de adoptantes requieren permiso explícito. |
| 12 | **Actualización periódica de impacto** | Publicar actividad y resultados fechados, respaldados por registros internos; no inventar destino de fondos ni porcentaje de donación. |
| 13 | **Ruta de apoyo para quien no compra** | Desde la tienda enlazar a adopción, voluntariado, hogares temporales o donación según lo que AdoptaME pueda atender hoy. Mantener las opciones vigentes y no prometer cupos. |
| 14 | **Colecciones estacionales acotadas** | Probar una temática temporal solo cuando haya capacidad para validar diseño, cotización y fechas; mantener visible que es una propuesta hasta confirmarla. |
| 15 | **Opiniones reales posteriores a la entrega** | Recoger, con consentimiento, comentarios de personas que realmente recibieron un producto. No sustituirlos con reseñas ficticias ni usar las escenas de IA como prueba de clientes. |

## Orden recomendado

1. Revisar el formulario contextual local con un producto general y uno asociado a un perro; corregir cualquier mensaje ambiguo.
2. Publicar esa mejora tras autorización de despliegue.
3. Medir manualmente el interés por artículo durante cuatro semanas y cotejar los primeros resultados con cotizaciones reales.
4. Preparar 2–3 fotos de uso/escala para diseños que reciban consultas, con aviso de que son ilustrativas mientras no exista muestra de producción.
5. Lanzar QR y piezas de historias a partir de los enlaces directos, con revisión de permisos y datos.
6. Publicar una actualización de impacto únicamente cuando existan cifras y fuente interna aprobada.

## Criterio de priorización

Primero se eligió continuidad de la consulta porque elimina una pérdida observada y reutiliza el formulario actual, sin nueva dependencia, cambio de pagos ni nueva tabla. Después se propone aprender qué diseños merecen cotizar antes de ampliar el catálogo. Las ideas de bundles, reseñas, pagos y producción quedan condicionadas a evidencia/capacidad; no son funciones que se presumen activas.

## Fuentes

- Baymard Institute, «Product Page UX 2026: 10 Pitfalls and Best Practices», actualizado 18-03-2026: https://baymard.com/research-articles/current-state-ecommerce-product-page-ux — evidencia para fotos en escala, fotos con modelo y contenido útil de producto.
- Baymard Institute, «Product List UX Best Practices 2025»: https://baymard.com/research-articles/current-state-product-list-and-filtering — evidencia para revisar listados, filtros y uso móvil; no prueba un problema específico de AdoptaME.
- Nielsen Norman Group, «UX Guidelines for Ecommerce Product Pages»: https://www.nngroup.com/articles/ecommerce-product-pages/ — criterios para información, imágenes, disponibilidad, opciones y recomendaciones.
- Best Friends Animal Society, «Meaningful Social Content on Any Channel»: https://bestfriends.org/network/resources-tools/meaningful-social-content-any-channel — referencia para diversificar contenido y difusión comunitaria.
- Best Friends Animal Society, «Transfer/Transport & Adoptions Marketing & Communications Guide» (PDF): https://network.bestfriends.org/sites/default/files/2025-03/Network-Partner%20Up%20Challenge-Marketing%20%26%20Communications%20Guide.pdf — ideas prácticas de promoción de hogares temporales y adopciones.
- Shopify Help Center, «Product bundles»: https://help.shopify.com/en/manual/products/bundles — referencia de catálogo para agrupar productos; no implica que AdoptaME necesite instalar Shopify.
- Estado del proyecto: `src/components/public/StorePage.tsx`, `src/components/public/ProductDetailDialog.tsx`, `src/components/public/ContactPage.tsx`, `src/components/public/DogProductsSection.tsx`, `src/lib/merchandiseDogs.ts`; catálogo y límites documentados en `docs/store-product-content-2026-11-14.json` y `docs/dog-personalized-products-2026-11-16.md`.

La evidencia de benchmarks internacionales inspira hipótesis; no sustituye entrevistas, métricas ni una prueba con visitantes de AdoptaME. Ningún dato del benchmark se presenta como resultado medido en este sitio.
