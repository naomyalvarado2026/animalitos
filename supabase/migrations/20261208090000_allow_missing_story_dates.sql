-- Dates and adopter names can be omitted when source material does not confirm them.
ALTER TABLE public.success_stories
  ALTER COLUMN adopter_name DROP NOT NULL,
  ALTER COLUMN adoption_date DROP DEFAULT,
  ALTER COLUMN adoption_date DROP NOT NULL;

ALTER TABLE public.memory_memorials
  ALTER COLUMN passing_date DROP NOT NULL;
