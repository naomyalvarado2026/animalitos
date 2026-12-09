import { CalendarDays, Heart, Sparkles } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { PawBackground } from '@/components/layout/PawBackground';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { SuccessStory } from '@/types';
import { formatDateOnlyShort } from '@/lib/utils';
import { assetUrl } from '@/lib/assets';
import { ResilientImage } from '@/components/ui/ResilientImage';

export function SuccessStoriesPage() {
  const storiesQuery = useQuery({
    queryKey: ['success-stories-public'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('success_stories')
        .select('*')
        .order('adoption_date', { ascending: false, nullsFirst: false })
        .order('animal_name', { ascending: true });
      if (error) throw error;
      return data as SuccessStory[];
    },
  });

  const stories = storiesQuery.data ?? [];

  return (
    <div className="pt-16">
      <section className="relative isolate overflow-hidden bg-[#fff4ef] py-16 sm:py-20">
        <PawBackground className="pointer-events-none opacity-20" />
        <div aria-hidden="true" className="absolute -right-12 top-8 h-56 w-56 rounded-full bg-[#ffd9ce]/70 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-24 -left-12 h-64 w-64 rounded-full bg-[#f6d8ed]/70 blur-3xl" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#f0c9c0] bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[.16em] text-[#873f57] shadow-sm">
            <Sparkles className="h-4 w-4" aria-hidden="true" /> Historias que inspiran
          </p>
          <h1 className="font-heading text-4xl font-extrabold tracking-tight text-[#27162e] sm:text-6xl">
            Historias de <span className="text-[#bd5d68]">Éxito</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#665665] sm:text-lg">
            Celebramos a los perritos y las nuevas oportunidades que hacen posibles el cuidado y el cariño.
          </p>
        </div>
      </section>

      <section aria-label="Fichas de historias de éxito" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {storiesQuery.error && (
          <div role="alert" className="mb-8 rounded-2xl border border-rose-300 bg-rose-50 p-5 text-sm text-rose-900">
            No pudimos cargar las historias publicadas. Intenta nuevamente más tarde.
          </div>
        )}
        {storiesQuery.isLoading && (
          <p role="status" className="py-12 text-center text-[var(--color-muted-foreground)]">Cargando historias…</p>
        )}
        {!storiesQuery.isLoading && !storiesQuery.error && stories.length === 0 && (
          <div className="rounded-3xl border border-dashed border-[var(--color-border)] bg-[var(--color-card)] p-12 text-center text-[var(--color-muted-foreground)]">
            Pronto compartiremos nuevas historias de adopción.
          </div>
        )}
        {stories.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {stories.map((story) => (
              <article key={story.id} className="h-full">
                <Card className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border-[#eadbd9] bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl motion-reduce:transition-none">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#eee8e5]">
                    <ResilientImage
                      src={assetUrl(story.after_image_url)}
                      alt={`Retrato de ${story.animal_name || 'un perrito'} en Historias de Éxito`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-[center_30%] transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1c1420]/35 via-transparent to-transparent" aria-hidden="true" />
                    <Badge variant="warm" className="absolute left-4 top-4 gap-1.5 border border-white/70 bg-white/95 px-3 py-1.5 text-[#873f57] shadow-sm">
                      <Heart className="h-3.5 w-3.5 fill-current" aria-hidden="true" /> Historia de éxito
                    </Badge>
                  </div>
                  <CardContent className="flex flex-1 flex-col p-6 sm:p-7">
                    <h2 className="font-heading text-2xl font-extrabold text-[#2b1931]">{story.animal_name || 'Un perrito especial'}</h2>
                    <p className="mt-1 text-sm font-semibold text-[#bd5d68]">{story.title || 'Una historia para celebrar'}</p>
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-[var(--color-muted-foreground)]">{story.story}</p>
                    {(story.adopter_name || story.adoption_date) && (
                      <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-[#f0e6e3] pt-4 text-xs text-[#705d70]">
                        {story.adopter_name && <span>Familia: {story.adopter_name}</span>}
                        {story.adoption_date && (
                          <time className="inline-flex items-center gap-1.5" dateTime={story.adoption_date}>
                            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                            {formatDateOnlyShort(story.adoption_date)}
                          </time>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
