import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Eye, EyeOff, Heart, Image, Pencil, Plus, Save, Trash2, X } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/lib/supabase';
import { assetUrl } from '@/lib/assets';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { formatDateOnlyShort } from '@/lib/utils';

type Memorial = {
  id: string;
  animal_name: string;
  tribute: string;
  image_url: string | null;
  rescue_date: string | null;
  passing_date: string | null;
  is_published: boolean;
};
type Form = {
  animal_name: string;
  tribute: string;
  image_url: string;
  rescue_date: string;
  passing_date: string;
  is_published: boolean;
};
const EMPTY: Form = {
  animal_name: '',
  tribute: '',
  image_url: '',
  rescue_date: '',
  passing_date: '',
  is_published: false,
};

export function MemoryManagement() {
  const qc = useQueryClient();
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState<Form>(EMPTY);
  const query = useQuery({
    queryKey: ['admin-memory'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('memory_memorials')
        .select('id, animal_name, tribute, image_url, rescue_date, passing_date, is_published')
        .order('passing_date', { ascending: false, nullsFirst: false })
        .order('animal_name', { ascending: true });
      if (error) throw error;
      return (data ?? []) as Memorial[];
    },
  });

  const save = useMutation({
    mutationFn: async () => {
      const payload = {
        animal_name: form.animal_name.trim(),
        tribute: form.tribute.trim(),
        image_url: form.image_url.trim() || null,
        rescue_date: form.rescue_date || null,
        passing_date: form.passing_date || null,
        is_published: form.is_published,
        updated_at: new Date().toISOString(),
      };
      if (payload.animal_name.length < 2 || payload.tribute.length < 10) {
        throw new Error('Completa el nombre y un homenaje de al menos 10 caracteres. La fecha de despedida es opcional.');
      }
      if (!editing) throw new Error('No se seleccionó un homenaje.');
      const request = editing === 'new'
        ? supabase.from('memory_memorials').insert(payload)
        : supabase.from('memory_memorials').update(payload).eq('id', editing);
      const { error } = await request;
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success(editing === 'new' ? 'Homenaje creado.' : 'Homenaje actualizado.');
      setEditing(null);
      setForm(EMPTY);
      void qc.invalidateQueries({ queryKey: ['admin-memory'] });
    },
    onError: (error: Error) => toast.error(error.message || 'No se pudo guardar.'),
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('memory_memorials').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success('Homenaje eliminado.');
      void qc.invalidateQueries({ queryKey: ['admin-memory'] });
    },
    onError: () => toast.error('No se pudo eliminar el homenaje.'),
  });

  const start = (item?: Memorial) => {
    setEditing(item?.id ?? 'new');
    setForm(item ? {
      animal_name: item.animal_name,
      tribute: item.tribute,
      image_url: item.image_url ?? '',
      rescue_date: item.rescue_date ?? '',
      passing_date: item.passing_date ?? '',
      is_published: item.is_published,
    } : EMPTY);
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2 font-heading text-2xl font-bold">
            <Heart className="h-6 w-6 text-[var(--color-primary)]" aria-hidden="true" />
            En memoria de
          </h1>
          <p className="mt-1 text-sm text-[var(--color-muted-foreground)]">Gestiona homenajes publicados con autorización y respeto.</p>
        </div>
        <Button variant="warm" onClick={() => start()}>
          <Plus className="mr-2 h-4 w-4" aria-hidden="true" />Nuevo homenaje
        </Button>
      </div>

      {query.error && (
        <div role="alert" className="rounded-xl border border-rose-300 bg-rose-50 p-4 text-sm text-rose-900">
          No se pudo cargar el memorial. Verifica que la migración 0012 esté aplicada.
        </div>
      )}
      {query.isLoading && <p role="status" className="text-sm text-[var(--color-muted-foreground)]">Cargando homenajes…</p>}

      {editing && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">{editing === 'new' ? 'Nuevo homenaje' : 'Editar homenaje'}</CardTitle>
            <Button variant="ghost" size="icon" onClick={() => setEditing(null)} aria-label="Cancelar">
              <X className="h-4 w-4" aria-hidden="true" />
            </Button>
          </CardHeader>
          <CardContent>
            <form className="grid gap-4 md:grid-cols-2" onSubmit={(event) => { event.preventDefault(); save.mutate(); }}>
              <div>
                <Label htmlFor="memory-name">Nombre</Label>
                <Input id="memory-name" required value={form.animal_name} onChange={(event) => setForm({ ...form, animal_name: event.target.value })} />
              </div>
              <div>
                <Label htmlFor="memory-passing">Fecha de despedida (opcional)</Label>
                <Input id="memory-passing" type="date" value={form.passing_date} onChange={(event) => setForm({ ...form, passing_date: event.target.value })} />
                <p className="mt-1 text-xs text-[var(--color-muted-foreground)]">Déjala vacía si no está confirmada.</p>
              </div>
              <div>
                <Label htmlFor="memory-rescue">Fecha de rescate (opcional)</Label>
                <Input id="memory-rescue" type="date" value={form.rescue_date} onChange={(event) => setForm({ ...form, rescue_date: event.target.value })} />
              </div>
              <div>
                <Label htmlFor="memory-image">Imagen</Label>
                <div className="relative">
                  <Image className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted-foreground)]" aria-hidden="true" />
                  <Input id="memory-image" className="pl-9" value={form.image_url} onChange={(event) => setForm({ ...form, image_url: event.target.value })} placeholder="URL o ruta pública" />
                </div>
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="memory-tribute">Homenaje</Label>
                <Textarea id="memory-tribute" required rows={6} value={form.tribute} onChange={(event) => setForm({ ...form, tribute: event.target.value })} />
              </div>
              <label className="flex items-center gap-2 text-sm md:col-span-2">
                <input
                  type="checkbox"
                  checked={form.is_published}
                  onChange={(event) => setForm({ ...form, is_published: event.target.checked })}
                  className="h-4 w-4 accent-[var(--color-primary)]"
                />
                Publicar en el sitio público
              </label>
              <Button type="submit" variant="warm" disabled={save.isPending} className="w-fit">
                <Save className="mr-2 h-4 w-4" aria-hidden="true" />
                {save.isPending ? 'Guardando…' : 'Guardar homenaje'}
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {query.data?.map((item) => (
          <Card key={item.id}>
            <CardContent className="flex gap-4 p-5">
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-[var(--color-muted)]">
                {item.image_url ? (
                  <img src={assetUrl(item.image_url)} alt="" className="h-full w-full object-contain" />
                ) : (
                  <Heart className="m-6 text-[var(--color-primary)]" aria-hidden="true" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="font-heading font-bold">{item.animal_name}</h2>
                    <p className="text-xs text-[var(--color-muted-foreground)]">
                      {item.passing_date ? `Despedida: ${formatDateOnlyShort(item.passing_date)}` : 'Fecha no confirmada'}
                    </p>
                  </div>
                  {item.is_published
                    ? <Eye className="h-4 w-4 text-emerald-500" aria-label="Publicado" />
                    : <EyeOff className="h-4 w-4 text-[var(--color-muted-foreground)]" aria-label="Borrador" />}
                </div>
                <p className="mt-2 line-clamp-2 text-sm text-[var(--color-muted-foreground)]">{item.tribute}</p>
                <div className="mt-3 flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => start(item)}>
                    <Pencil className="mr-1 h-4 w-4" aria-hidden="true" />Editar
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => remove.mutate(item.id)}>
                    <Trash2 className="mr-1 h-4 w-4" aria-hidden="true" />Eliminar
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
