import { CalendarDays, Heart, Sparkles } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { assetUrl } from '@/lib/assets';
import { ResilientImage } from '@/components/ui/ResilientImage';
import { Card, CardContent } from '@/components/ui/card';
import { formatDateOnlyShort } from '@/lib/utils';

type Memorial = {
  id: string;
  animal_name: string;
  tribute: string;
  image_url: string | null;
  passing_date: string | null;
};

export function MemoryPage() {
  const memorialQuery = useQuery({
    queryKey: ['public-memory-memorials'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('memory_memorials')
        .select('id, animal_name, tribute, image_url, passing_date')
        .eq('is_published', true)
        .order('passing_date', { ascending: false, nullsFirst: false })
        .order('animal_name', { ascending: true });
      if (error) throw error;
      return (data ?? []) as Memorial[];
    },
    staleTime: 60_000,
  });
  const memorials = memorialQuery.data ?? [];

  return (
    <div className="pt-16">
      <section className="relative isolate overflow-hidden bg-[#24172b] py-20 text-[#fffaf6] sm:py-24">
        <div aria-hidden="true" className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-[#775168]/40 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-24 -left-12 h-64 w-64 rounded-full bg-[#9d665e]/30 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
          <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#ffb19e]">
            <Heart className="h-6 w-6 fill-current" aria-hidden="true" />
          </span>
          <p className="mt-6 text-xs font-bold uppercase tracking-[.2em] text-[#ffb19e]">En memoria de</p>
          <h1 className="mt-3 font-heading text-4xl font-extrabold leading-tight tracking-[-.04em] sm:text-6xl">
            Las huellas que siguen con nosotros.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            Guardamos sus nombres y retratos con cariño. Cada huella merece un lugar en nuestra memoria.
          </p>
          <Sparkles className="mx-auto mt-8 h-5 w-5 text-[#ffb19e]/80" aria-hidden="true" />
        </div>
      </section>

      <section aria-label="Homenajes en memoria" className="bg-[#f8f3f0] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          {memorialQuery.error && (
            <div role="alert" className="mb-8 rounded-2xl border border-rose-300 bg-rose-50 p-5 text-sm text-rose-900">
              No pudimos cargar los homenajes. Intenta nuevamente más tarde.
            </div>
          )}
          {memorialQuery.isLoading && (
            <p role="status" className="py-12 text-center text-[var(--color-muted-foreground)]">Cargando recuerdos…</p>
          )}
          {!memorialQuery.isLoading && !memorialQuery.error && memorials.length === 0 && (
            <div className="mx-auto max-w-3xl rounded-[2rem] border border-[#eadedc] bg-white px-7 py-12 text-center shadow-sm sm:px-12">
              <Heart className="mx-auto h-10 w-10 fill-current text-[#bd5d68]" aria-hidden="true" />
              <h2 className="mt-5 font-heading text-3xl font-extrabold text-[#2b1931]">Un espacio para recordar.</h2>
              <p className="mt-4 leading-relaxed text-[var(--color-muted-foreground)]">
                Los homenajes aparecerán aquí cuando el equipo los publique con autorización y respeto.
              </p>
            </div>
          )}
          {memorials.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {memorials.map((item) => (
                <article key={item.id} className="h-full">
                  <Card className="h-full overflow-hidden rounded-[1.75rem] border-[#e6dddc] bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg motion-reduce:transition-none">
                    <div className="relative aspect-square overflow-hidden bg-white p-2">
                      {item.image_url ? (
                        <ResilientImage
                          src={assetUrl(item.image_url)}
                          alt={`Retrato en memoria de ${item.animal_name}`}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full rounded-[1.25rem] object-contain"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center rounded-[1.25rem] bg-[#f5efed]">
                          <Heart className="h-12 w-12 fill-current text-[#bd5d68]" aria-hidden="true" />
                        </div>
                      )}
                    </div>
                    <CardContent className="px-6 pb-6 pt-5 sm:px-7 sm:pb-7">
                      <p className="text-xs font-bold uppercase tracking-[.17em] text-[#a85e69]">Con cariño, en memoria</p>
                      <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#2b1931]">{item.animal_name}</h2>
                      <p className="mt-4 leading-relaxed text-[var(--color-muted-foreground)]">{item.tribute}</p>
                      {item.passing_date && (
                        <time className="mt-5 inline-flex items-center gap-2 border-t border-[#f0e8e6] pt-4 text-xs text-[#705d70]" dateTime={item.passing_date}>
                          <CalendarDays className="h-4 w-4" aria-hidden="true" />
                          {formatDateOnlyShort(item.passing_date)}
                        </time>
                      )}
                    </CardContent>
                  </Card>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
