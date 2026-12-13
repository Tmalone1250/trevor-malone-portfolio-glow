BEGIN;

-- 0001_portfolio_content_schema.sql
-- Version-controlled schema and least-privilege RLS for portfolio labs & research.
-- Does not touch tables outside portfolio-owned public.labs, public.research_initiatives, public.research_publications.

CREATE TABLE public.labs (
  id text PRIMARY KEY,
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  summary text NOT NULL,
  category text NOT NULL CHECK (
    category IN (
      'Network Fundamentals',
      'Routing & Switching',
      'Network Services',
      'Network Security',
      'Monitoring & Troubleshooting',
      'Infrastructure & Automation'
    )
  ),
  difficulty text NOT NULL CHECK (difficulty IN ('Foundational', 'Intermediate', 'Advanced')),
  completion_status text NOT NULL CHECK (completion_status IN ('planned', 'in-progress', 'completed')),
  publication_status text NOT NULL DEFAULT 'draft' CHECK (publication_status IN ('draft', 'published', 'archived')),
  completed_at text,
  revised_at text,
  version text,
  initiative text,
  environment text,
  technologies text[] NOT NULL DEFAULT '{}',
  topology_image text,
  physical_topology_image text,
  payload jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(payload) = 'object'),
  sort_order integer NOT NULL DEFAULT 100,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.research_initiatives (
  id text PRIMARY KEY,
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  summary text NOT NULL,
  objectives text[] NOT NULL DEFAULT '{}',
  research_questions text[] NOT NULL DEFAULT '{}',
  scope text NOT NULL,
  progress_status text NOT NULL DEFAULT 'planned' CHECK (
    progress_status IN ('completed', 'active', 'ongoing-study', 'planned', 'proposed')
  ),
  publication_status text NOT NULL DEFAULT 'draft' CHECK (publication_status IN ('draft', 'published', 'archived')),
  priority text CHECK (priority IS NULL OR priority IN ('initial-priority')),
  related_technologies text[] NOT NULL DEFAULT '{}',
  related_project_slugs text[] NOT NULL DEFAULT '{}',
  last_updated text,
  sort_order integer NOT NULL DEFAULT 100,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.research_publications (
  id text PRIMARY KEY,
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  abstract text NOT NULL,
  publication_status text NOT NULL DEFAULT 'draft' CHECK (publication_status IN ('draft', 'published', 'archived')),
  author text NOT NULL,
  published_at text,
  revised_at text,
  primary_initiative_id text REFERENCES public.research_initiatives(id) ON DELETE SET NULL,
  related_initiative_ids text[] NOT NULL DEFAULT '{}',
  body_markdown text NOT NULL,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(metadata) = 'object'),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Deterministic ordering & lookup indexes
CREATE INDEX idx_labs_pub_sort
  ON public.labs (publication_status, sort_order ASC, id ASC);

CREATE INDEX idx_research_init_pub_sort
  ON public.research_initiatives (publication_status, sort_order ASC, id ASC);

CREATE INDEX idx_research_pub_status
  ON public.research_publications (publication_status, published_at DESC, id ASC);

-- Enable Row Level Security
ALTER TABLE public.labs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.research_initiatives ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.research_publications ENABLE ROW LEVEL SECURITY;

-- Least-privilege table grants scoped exclusively to portfolio-owned tables
REVOKE ALL ON TABLE public.labs FROM PUBLIC, anon, authenticated;
REVOKE ALL ON TABLE public.research_initiatives FROM PUBLIC, anon, authenticated;
REVOKE ALL ON TABLE public.research_publications FROM PUBLIC, anon, authenticated;

GRANT SELECT ON TABLE public.labs TO anon, authenticated;
GRANT SELECT ON TABLE public.research_initiatives TO anon, authenticated;
GRANT SELECT ON TABLE public.research_publications TO anon, authenticated;

-- Read-only policies for published records only
DROP POLICY IF EXISTS "public_read_published_labs" ON public.labs;
CREATE POLICY "public_read_published_labs"
  ON public.labs
  FOR SELECT
  TO anon, authenticated
  USING (publication_status = 'published');

DROP POLICY IF EXISTS "public_read_published_research_initiatives" ON public.research_initiatives;
CREATE POLICY "public_read_published_research_initiatives"
  ON public.research_initiatives
  FOR SELECT
  TO anon, authenticated
  USING (publication_status = 'published');

DROP POLICY IF EXISTS "public_read_published_research_publications" ON public.research_publications;
-- Note: RLS cannot inspect prose inside body_markdown or metadata; pre-publication OPSEC review is required.
CREATE POLICY "public_read_published_research_publications"
  ON public.research_publications
  FOR SELECT
  TO anon, authenticated
  USING (
    publication_status = 'published'
    AND (
      primary_initiative_id IS NULL
      OR EXISTS (
        SELECT 1 FROM public.research_initiatives i
        WHERE i.id = primary_initiative_id AND i.publication_status = 'published'
      )
    )
    AND NOT EXISTS (
      SELECT 1 FROM unnest(related_initiative_ids) AS rid
      WHERE NOT EXISTS (
        SELECT 1 FROM public.research_initiatives i
        WHERE i.id = rid AND i.publication_status = 'published'
      )
    )
  );

COMMIT;
