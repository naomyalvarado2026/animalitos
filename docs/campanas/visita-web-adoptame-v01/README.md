# AdoptaME — visita la web

Campaña visual v01 preparada el 24 de noviembre de 2026.

## Entrega

- Seis artes PNG en `finales/`: 1080×1920, 1080×1080, 1920×1080, 1440×1080, 1080×1440 y 1944×1080.
- Tres fotografías grupales generadas en `fotos/` y sus versiones optimizadas para la web en `public/images/refugio/`.
- El SVG original del QR, sin editar, está en `qr/adoptame-original.svg`.
- El logo negativo oficial de AdoptaME está en `marca/`.
- Los SVG de composición y el generador están en `arte/`.
- `vista-previa.jpg` reúne los seis artes. `verificacion.json` registra dimensiones, QR, destino y hashes.

## Mensaje y destino

La llamada a la acción es **«Escanea para visitar la web»**. El QR original decodifica a `https://q.me-qr.com/353stcke`; al verificarlo el 24 de noviembre de 2026, redirigió con HTTP 302 a `https://naomyalvarado2026.github.io/animalitos/`, que respondió HTTP 200.

El QR se insertó como vector sin alterar su contenido. Cada arte le reserva un recuadro blanco con margen amplio para conservar la lectura.

## Fotografías

Las tres escenas son representaciones fotográficas generadas a partir de los retratos del refugio. Se muestran doce perros una vez cada uno; Scooby aparece al frente con su pañuelo azul. Son imágenes ilustrativas, no fotografías documentales de una sesión real. La página pública «Cómo funciona» usa las escenas de jardín y porche con esa aclaración en el texto alternativo. La publicación quedó en el commit `a5598523b35a960bdd7b65358921a0ee8466805a`; GitHub Actions completó la ejecución 72 correctamente.

## Marca

Se usaron los colores del sistema de marca AdoptaME y el archivo oficial `logo-negative.webp`, sin filtros, deformación ni redibujo. La tipografía Poppins y su licencia SIL OFL están junto a las fuentes locales usadas para exportar.

