export const PUBLIC_PAGES = [
  { path: '/', title: 'Inicio | AdoptaME', description: 'Conoce perros rescatados, adopta responsablemente y apoya su recuperación con AdoptaME.' },
  { path: '/inicio-clasico', title: 'Inicio clásico | AdoptaME', description: 'Versión clásica de la página de inicio de AdoptaME.' },
  { path: '/adopta', title: 'Galería - Fichas | AdoptaME', description: 'Conoce perros rescatados y encuentra el compañero que encaja contigo.' },
  { path: '/comunidad', title: 'Adopciones de la comunidad | AdoptaME', description: 'Conoce animales que buscan una familia a través de la comunidad.' },
  { path: '/apadrina', title: 'Apadrina un perro rescatado | AdoptaME', description: 'Acompaña el cuidado de un integrante de la manada mientras llega su familia.' },
  { path: '/como-funciona', title: 'Cómo funciona la adopción | AdoptaME', description: 'Conoce el proceso responsable para adoptar un perro rescatado.' },
  { path: '/santuario', title: 'Santuario y padrinazgo | AdoptaME', description: 'Acompaña a los residentes permanentes que necesitan cuidados especiales.' },
  { path: '/en-memoria', title: 'En memoria de | AdoptaME', description: 'Honramos a los perros que dejaron una huella en nuestra manada.' },
  { path: '/recursos', title: 'Recursos de tenencia responsable | AdoptaME', description: 'Guías para cuidar, adaptar y convivir mejor con un perro.' },
  { path: '/campanas', title: 'Campañas de temporada | AdoptaME', description: 'Conoce las propuestas de temporada y descubre formas de apoyar a la manada.' },
  { path: '/hogar-temporal', title: 'Hogar temporal | AdoptaME', description: 'Conoce el proceso para ofrecer un hogar temporal y acompañar a un perro rescatado.' },
  { path: '/apoyo-comunitario', title: 'Apoyo comunitario | AdoptaME', description: 'Solicita orientación, reporta un animal perdido o encontrado y consulta recursos verificados.' },
  { path: '/tienda', title: 'Tienda solidaria | AdoptaME', description: 'Compra productos con propósito y ayuda a financiar el rescate de perros.' },
  { path: '/nosotros', title: 'Quiénes somos | AdoptaME', description: 'Conoce al equipo y la misión de AdoptaME.' },
  { path: '/nosotros/historia', title: 'Nuestra historia | AdoptaME', description: 'La historia del refugio y el trabajo por una vida mejor para cada perro.' },
  { path: '/historias-de-exito', title: 'Historias de adopción | AdoptaME', description: 'Historias de perros rescatados que encontraron una familia.' },
  { path: '/voluntariado', title: 'Voluntariado | AdoptaME', description: 'Súmate como voluntario en AdoptaME. Paseos, salud, fotografía, eventos y hogares temporales para los 12 perritos rescatados.' },
  { path: '/faq', title: 'Preguntas frecuentes | AdoptaME', description: 'Respuestas sobre adopción, cuidado y apoyo a AdoptaME.' },
  { path: '/transparencia', title: 'Transparencia | AdoptaME', description: 'Consulta la información pública sobre el trabajo y los recursos de AdoptaME.' },
  { path: '/transparencia/ingresos', title: 'Ingresos | Transparencia AdoptaME', description: 'Consulta los ingresos registrados para apoyar el trabajo de AdoptaME.' },
  { path: '/transparencia/ingresos/donaciones', title: 'Donaciones recibidas | AdoptaME', description: 'Consulta el registro público de donaciones recibidas por AdoptaME.' },
  { path: '/transparencia/ingresos/eventos', title: 'Ingresos de eventos | AdoptaME', description: 'Consulta los ingresos de eventos solidarios registrados por AdoptaME.' },
  { path: '/transparencia/egresos', title: 'Egresos | Transparencia AdoptaME', description: 'Consulta los gastos registrados para el cuidado y rescate de perros.' },
  { path: '/donaciones', title: 'Dona y salva una vida | AdoptaME', description: 'Tu apoyo cubre alimento, salud y recuperación para perros rescatados.' },
  { path: '/donaciones/donadores-principales', title: 'Personas que apoyan | AdoptaME', description: 'Conoce a quienes contribuyen al bienestar de los perros rescatados.' },
  { path: '/contacto', title: 'Contacto | AdoptaME', description: 'Comunícate con el equipo de AdoptaME.' },
  { path: '/contacto/quiero-apoyar', title: 'Quiero apoyar | AdoptaME', description: 'Encuentra una forma de contribuir al cuidado de los perros rescatados.' },
  { path: '/app', title: 'Descargar App Android (APK) | AdoptaME', description: 'Descarga e instala la app oficial de AdoptaME para Android (.apk) desde GitHub o agrégala a tu pantalla de inicio.' },
  { path: '/privacidad', title: 'Privacidad y métricas | AdoptaME', description: 'Conoce cómo protegemos tus datos y cómo usamos métricas anónimas en AdoptaME.' },
];

export function getPublicPage(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/';
  const exact = PUBLIC_PAGES.find((page) => page.path === path);
  if (exact) return { ...exact, label: exact.title.split(' | ')[0] };
  if (path.startsWith('/adopta/')) return { path, title: 'Ficha de adopción | AdoptaME', label: 'Ficha de adopción', description: 'Conoce su historia, personalidad y necesidades para una adopción responsable.' };
  if (path.startsWith('/comunidad/')) return { path, title: 'Adopción de la comunidad | AdoptaME', label: path.endsWith('/solicitud') ? 'Solicitud de adopción' : 'Adopción de la comunidad', description: 'Información y solicitudes de adopciones compartidas por la comunidad.' };
  if (path.startsWith('/apadrina/')) return { ...PUBLIC_PAGES.find((page) => page.path === '/apadrina')!, path, label: 'Apadrinar' };
  return { path, title: 'Página no encontrada | AdoptaME', label: 'Página no encontrada', description: 'Explora las páginas y recursos de AdoptaME.' };
}
