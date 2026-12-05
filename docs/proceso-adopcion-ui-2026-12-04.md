# Proceso de adopción: imagen, títulos y superficies

Fecha: 4 diciembre 2026. Referencia: captura proporcionada por Nicola de /como-funciona/.

## Causas y correcciones

- La imagen del hero salía del grid con posición absoluta al 55% del viewport, mientras el texto permitía700px: ocasionaba solapamiento y desequilibrio. El encuadre se cortaba con object-cover. Se reemplazó por dos columnas reales en contenedor centrado1320px; ambas imágenes grupales conservan su proporción1400×788 con ancho100% y alto automático, sin degradado sobre los perros. Móvil apila y muestra primero la imagen.
- H1 usaba interlineado0.96 y tracking−0.06em. Los títulos de esta página usan interlineado1.12 y tracking moderado, sin cambiar los títulos del resto del sitio.
- Una regla global nav/header/aside aplicaba fondo card a etiquetas semánticas de contenido, creando bandas detrás de breadcrumbs, encabezados y laterales. Se retiró esa regla; los menús y paneles auténticos conservan sus fondos explícitos.

Se preservaron ambas imágenes originales, sus alt que identifican representación generada, settings editables, enlaces, pasos y pestañas Radix. No se reemplazaron ilustraciones por supuestas fotografías documentales.

## Componentes y revisión

Se revisó la ficha local Kokonut Swipe Tabs y su código smooth-tab (MIT), y la documentación oficial de Radix Tabs y shadcn Tabs. Se conserva Radix1.2.1 ya instalado (MIT): resuelve teclado, foco y activación automática sin introducir gestos o dependencias ajenas al arreglo. Layout CSS local; sin paquetes nuevos.

- https://www.radix-ui.com/primitives/docs/components/tabs
- https://ui.shadcn.com/docs/components/tabs
- Fuente local: D:\COMPONENTES\src\catalog\entries\kokonut-swipe-tabs.catalog.ts y src\components\kokonutui\smooth-tab.tsx.

Verificación: typecheck, lint y53 tests pasan. Navegador local en claro/oscuro,320/390/1024/1536px; sin desbordamiento horizontal, imagen a proporción natural, texto e imagen sin solape, títulos line-height1.12, encabezados/breadcrumb transparentes y ArrowRight activa segunda pestaña. Hogar temporal también comprobado: aside de contenido transparente y header público mantiene su superficie. El panel administrativo autenticado no se recorrió; sus fondos explícitos se revisaron en código. Prueba física Android separada.
