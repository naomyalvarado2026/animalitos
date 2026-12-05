# Navegación AdoptaME · 4 diciembre 2026

## Estructura aplicada

- Inicio.
- Galería - Fichas: refugio, comunidad, proceso e historias de éxito.
- Voluntariado: acceso directo.
- Ayudar: donaciones, apadrinamiento, hogar temporal, santuario, campañas, tienda, apoyo comunitario y alianzas.
- Conócenos: nosotros, historia, memoria, transparencia con ingresos/egresos y detalles, contacto, recursos, preguntas, Android y privacidad.

Las URLs originales se conservan. Desktop y móvil usan `publicNavigation.ts`; títulos y SEO estático comparten `publicPages.ts`. Móvil ofrece Inicio, Galería, Voluntariado, Donar y Más en una barra flotante. Más reutiliza el diálogo nativo accesible existente: foco modal, Escape y retorno al disparador.

## Selección de componentes

Se leyó el Dock local de `D:\COMPONENTES` (ficha y preview), y el registro/código Dock de Magic UI por MCP. Se consultaron Navigation Menu de shadcn/ui, Base UI y Radix, Floating Dock de Aceternity, Navbar de HeroUI y los catálogos RareUI/21st.dev. Beautiful UI no respondió por la herramienta web.

Se eligieron enlaces y botones semánticos, CSS propio y AccessibleDialog existente. El dock conserva las referencias de cápsula, iconos y selección visible sin magnificación de ratón; no añade paquetes ni copia código externo. Sonner ya resuelve avisos; Vaul, cmdk y NumberFlow no aportan al recorrido solicitado. HeroUI v3.2.8 documenta composición nativa porque retiró Navbar. Las alternativas completas no justificaban nuevas dependencias, otra base visual ni coste de mantenimiento. Se respeta reduced-motion y área segura de Android.

Fuentes consultadas:
- https://magicui.design/docs/components/dock
- https://github.com/magicuidesign/magicui/blob/main/LICENSE.md (MIT; código no incorporado)
- https://ui.shadcn.com/docs/components/navigation-menu
- https://base-ui.com/react/components/navigation-menu
- https://www.radix-ui.com/primitives/docs/components/navigation-menu
- https://ui.aceternity.com/components/floating-dock
- https://heroui.com/en/docs/react/migration/navbar
- https://rareui.in (redirige al catálogo renombrado)
- https://21st.dev

## Verificación

Typecheck, lint, tests y build web; navegador a 320, 390 y 1024 px sin desbordamiento horizontal. Galería y Voluntariado muestran título y contexto. Más abre modal, Escape cierra y devuelve foco; Conócenos abre sus subpáginas sin salir de viewport. Página /app confirmó release pública y enlaces oficiales. La comprobación en un teléfono físico queda separada de estas pruebas.

## Ajuste solicitado: Transparencia principal

Transparencia pasa a ser un grupo principal independiente, con acceso directo en escritorio y barra móvil. Incluye resumen, ingresos, desglose por donaciones/eventos, egresos y donadores principales. En el dock móvil sustituye el acceso directo Donar; Donaciones permanece en Ayudar. Por debajo de 360 px se muestra el nombre del destino activo y los demás accesos conservan iconos y nombres accesibles, evitando comprimir los textos. Se reutilizan los mismos componentes y patrón de navegación revisados; no se incorporan bibliotecas.
