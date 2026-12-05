import { Link } from 'react-router-dom';
import { ResilientImage } from '@/components/ui/ResilientImage';

export interface AdoptionGalleryHeroItem {
  src: string;
  alt: string;
  name: string;
  href: string;
}

export function AdoptionGalleryHero({ items, fallbackSrc }: { items: AdoptionGalleryHeroItem[]; fallbackSrc: string }) {
  const visibleItems = items.slice(0, 3);
  const featured = visibleItems[0];

  return (
    <div className="grid aspect-[1.34] min-h-[320px] max-h-[430px] w-full grid-cols-[1.08fr_.92fr] grid-rows-2 gap-3 rounded-[2rem] border border-white/15 bg-white/[.06] p-3 shadow-2xl shadow-black/25 sm:gap-4 sm:p-4">
      <Link
        aria-label={featured ? `Conocer a ${featured.name}` : 'Explorar los perritos en adopción'}
        className="group relative row-span-2 min-h-0 overflow-hidden rounded-[1.5rem] bg-[#2a0b40] outline-offset-4 focus-visible:outline-2 focus-visible:outline-[#ff8069]"
        to={featured?.href ?? '/adopta'}
      >
        <ResilientImage
          src={featured?.src ?? fallbackSrc}
          alt={featured?.alt ?? 'Perrito en adopción'}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none sm:p-3"
        />
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#17022b]/95 via-[#17022b]/45 to-transparent" />
        <span className="absolute inset-x-4 bottom-4 text-left text-sm font-extrabold text-white sm:inset-x-5 sm:bottom-5 sm:text-xl">
          {featured?.name ? `Conoce a ${featured.name}` : 'Conoce a tu próximo compañero'}
        </span>
      </Link>

      {visibleItems.slice(1, 3).map((item) => (
        <Link
          aria-label={`Conocer a ${item.name}`}
          className="group relative min-h-0 overflow-hidden rounded-[1.5rem] border border-white/15 bg-[#2a0b40] outline-offset-4 focus-visible:outline-2 focus-visible:outline-[#ff8069]"
          key={item.href}
          to={item.href}
        >
          <ResilientImage
            src={item.src}
            alt={item.alt}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-contain p-1.5 transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none sm:p-2"
          />
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#17022b]/95 to-transparent" />
          <span className="absolute inset-x-3 bottom-2 truncate text-left text-xs font-extrabold text-white sm:inset-x-4 sm:bottom-3 sm:text-sm">
            {item.name}
          </span>
        </Link>
      ))}

      {!visibleItems[1] && (
        <div aria-hidden="true" className="row-span-2 flex items-center justify-center rounded-[1.5rem] border border-white/10 bg-[#2a0b40]/65 p-3 text-center text-xs font-semibold leading-relaxed text-[#e0beff] sm:p-5 sm:text-sm">
          Historias reales de perritos que esperan un hogar.
        </div>
      )}
    </div>
  );
}
