-- rls_authorization.sql
-- Comprehensive transaction-wrapped PostgreSQL RLS, ACL, and constraint tests
-- for anon and authenticated roles across all three portfolio tables.

BEGIN;

-- Insert isolated test fixtures (including omitted publication_status -> default 'draft' on all 3 tables)
INSERT INTO public.labs (id, slug, title, summary, category, difficulty, completion_status, publication_status, sort_order)
VALUES
  ('LAB-TEST-PUB', 'test-pub-lab', 'Test Published Lab', 'Summary', 'Network Security', 'Intermediate', 'completed', 'published', 901),
  ('LAB-TEST-DRAFT', 'test-draft-lab', 'Test Draft Lab', 'Summary', 'Network Security', 'Intermediate', 'in-progress', 'draft', 902),
  ('LAB-TEST-ARCH', 'test-arch-lab', 'Test Archived Lab', 'Summary', 'Network Security', 'Intermediate', 'completed', 'archived', 903);

INSERT INTO public.labs (id, slug, title, summary, category, difficulty, completion_status, sort_order)
VALUES ('LAB-TEST-DEF', 'test-def-lab', 'Test Default Draft Lab', 'Summary', 'Network Security', 'Intermediate', 'planned', 904);

INSERT INTO public.research_initiatives (id, slug, title, summary, scope, progress_status, publication_status, sort_order)
VALUES
  ('R-TEST-PUB', 'test-pub-init', 'Test Published Initiative', 'Summary', 'Lab', 'planned', 'published', 901),
  ('R-TEST-DRAFT', 'test-draft-init', 'Test Draft Initiative', 'Summary', 'Lab', 'planned', 'draft', 902),
  ('R-TEST-ARCH', 'test-arch-init', 'Test Archived Initiative', 'Summary', 'Lab', 'planned', 'archived', 903);

INSERT INTO public.research_initiatives (id, slug, title, summary, scope, sort_order)
VALUES ('R-TEST-DEF', 'test-def-init', 'Test Default Draft Init', 'Summary', 'Lab', 904);

INSERT INTO public.research_publications (id, slug, title, abstract, publication_status, author, primary_initiative_id, related_initiative_ids, body_markdown)
VALUES
  ('PUB-TEST-PUB', 'test-pub-article', 'Test Published Pub', 'Abstract', 'published', 'Trevor Malone', 'R-TEST-PUB', ARRAY['R-TEST-PUB']::text[], 'Body'),
  ('PUB-TEST-LEAK-PRI', 'test-leak-pri', 'Test Leak Primary', 'Abstract', 'published', 'Trevor Malone', 'R-TEST-DRAFT', ARRAY['R-TEST-PUB']::text[], 'Body'),
  ('PUB-TEST-LEAK-REL', 'test-leak-rel', 'Test Leak Related', 'Abstract', 'published', 'Trevor Malone', 'R-TEST-PUB', ARRAY['R-TEST-DRAFT']::text[], 'Body'),
  ('PUB-TEST-DRAFT', 'test-draft-article', 'Test Draft Pub', 'Abstract', 'draft', 'Trevor Malone', 'R-TEST-PUB', ARRAY['R-TEST-PUB']::text[], 'Body'),
  ('PUB-TEST-ARCH', 'test-arch-article', 'Test Archived Pub', 'Abstract', 'archived', 'Trevor Malone', 'R-TEST-PUB', ARRAY['R-TEST-PUB']::text[], 'Body');

INSERT INTO public.research_publications (id, slug, title, abstract, author, primary_initiative_id, body_markdown)
VALUES ('PUB-TEST-DEF', 'test-def-article', 'Test Default Draft Pub', 'Abstract', 'Trevor Malone', 'R-TEST-PUB', 'Body');

-- 1. Verify PostgreSQL ACLs (no PUBLIC grants) and has_table_privilege() for anon & authenticated
DO $$
DECLARE
  t text;
  r text;
  pub_acl_cnt int;
BEGIN
  FOREACH t IN ARRAY ARRAY['public.labs', 'public.research_initiatives', 'public.research_publications'] LOOP
    SELECT count(*) INTO pub_acl_cnt
    FROM pg_class c
    CROSS JOIN LATERAL aclexplode(COALESCE(c.relacl, acldefault('r', c.relowner))) a
    WHERE c.oid = t::regclass AND a.grantee = 0;

    IF pub_acl_cnt <> 0 THEN
      RAISE EXCEPTION 'PUBLIC (grantee=0) unexpectedly has % ACL entries on %', pub_acl_cnt, t;
    END IF;

    FOREACH r IN ARRAY ARRAY['anon', 'authenticated'] LOOP
      IF NOT has_table_privilege(r, t, 'SELECT') THEN
        RAISE EXCEPTION '% missing SELECT on %', r, t;
      END IF;
      IF has_table_privilege(r, t, 'INSERT') OR has_table_privilege(r, t, 'UPDATE') OR has_table_privilege(r, t, 'DELETE') OR has_table_privilege(r, t, 'TRUNCATE') THEN
        RAISE EXCEPTION '% has unexpected write privilege on %', r, t;
      END IF;
    END LOOP;
  END LOOP;
END $$;

-- 2. Verify exact visible IDs (IS DISTINCT FROM), unknown slugs, and 24 write-denial cases
DO $$
DECLARE
  r text;
  ids text[];
  cnt int;
BEGIN
  FOREACH r IN ARRAY ARRAY['anon', 'authenticated'] LOOP
    EXECUTE format('SET LOCAL ROLE %I', r);

    SELECT array_agg(id ORDER BY id) INTO ids FROM public.labs WHERE id LIKE 'LAB-TEST-%';
    IF ids IS DISTINCT FROM ARRAY['LAB-TEST-PUB'] THEN RAISE EXCEPTION '%: unexpected labs visible: %', r, ids; END IF;

    SELECT array_agg(id ORDER BY id) INTO ids FROM public.research_initiatives WHERE id LIKE 'R-TEST-%';
    IF ids IS DISTINCT FROM ARRAY['R-TEST-PUB'] THEN RAISE EXCEPTION '%: unexpected initiatives visible: %', r, ids; END IF;

    SELECT array_agg(id ORDER BY id) INTO ids FROM public.research_publications WHERE id LIKE 'PUB-TEST-%';
    IF ids IS DISTINCT FROM ARRAY['PUB-TEST-PUB'] THEN RAISE EXCEPTION '%: unexpected publications visible: %', r, ids; END IF;

    SELECT count(*) INTO cnt FROM public.labs WHERE slug = 'unknown-slug-999';
    IF cnt <> 0 THEN RAISE EXCEPTION '%: unknown lab slug returned rows', r; END IF;
    SELECT count(*) INTO cnt FROM public.research_initiatives WHERE slug = 'unknown-slug-999';
    IF cnt <> 0 THEN RAISE EXCEPTION '%: unknown initiative slug returned rows', r; END IF;
    SELECT count(*) INTO cnt FROM public.research_publications WHERE slug = 'unknown-slug-999';
    IF cnt <> 0 THEN RAISE EXCEPTION '%: unknown publication slug returned rows', r; END IF;

    -- 4 write ops x 3 tables = 12 per role (24 total)
    BEGIN INSERT INTO public.labs (id, slug, title, summary, category, difficulty, completion_status) VALUES ('X','x','x','x','Network Security','Intermediate','completed'); RAISE EXCEPTION '%: INSERT labs', r; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
    BEGIN UPDATE public.labs SET publication_status = 'draft' WHERE id = 'LAB-TEST-PUB'; RAISE EXCEPTION '%: UPDATE labs', r; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
    BEGIN DELETE FROM public.labs WHERE id = 'LAB-TEST-PUB'; RAISE EXCEPTION '%: DELETE labs', r; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
    BEGIN TRUNCATE public.labs; RAISE EXCEPTION '%: TRUNCATE labs', r; EXCEPTION WHEN insufficient_privilege THEN NULL; END;

    BEGIN INSERT INTO public.research_initiatives (id, slug, title, summary, scope) VALUES ('X','x','x','x','x'); RAISE EXCEPTION '%: INSERT init', r; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
    BEGIN UPDATE public.research_initiatives SET publication_status = 'draft' WHERE id = 'R-TEST-PUB'; RAISE EXCEPTION '%: UPDATE init', r; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
    BEGIN DELETE FROM public.research_initiatives WHERE id = 'R-TEST-PUB'; RAISE EXCEPTION '%: DELETE init', r; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
    BEGIN TRUNCATE public.research_initiatives; RAISE EXCEPTION '%: TRUNCATE init', r; EXCEPTION WHEN insufficient_privilege THEN NULL; END;

    BEGIN INSERT INTO public.research_publications (id, slug, title, abstract, author, body_markdown) VALUES ('X','x','x','x','x','x'); RAISE EXCEPTION '%: INSERT pub', r; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
    BEGIN UPDATE public.research_publications SET publication_status = 'draft' WHERE id = 'PUB-TEST-PUB'; RAISE EXCEPTION '%: UPDATE pub', r; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
    BEGIN DELETE FROM public.research_publications WHERE id = 'PUB-TEST-PUB'; RAISE EXCEPTION '%: DELETE pub', r; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
    BEGIN TRUNCATE public.research_publications; RAISE EXCEPTION '%: TRUNCATE pub', r; EXCEPTION WHEN insufficient_privilege THEN NULL; END;

    RESET ROLE;
  END LOOP;
END $$;

-- 3. Verify archiving R-TEST-PUB hides PUB-TEST-PUB from anon & authenticated
UPDATE public.research_initiatives SET publication_status = 'archived' WHERE id = 'R-TEST-PUB';
DO $$
DECLARE
  r text;
  cnt int;
BEGIN
  FOREACH r IN ARRAY ARRAY['anon', 'authenticated'] LOOP
    EXECUTE format('SET LOCAL ROLE %I', r);
    SELECT count(*) INTO cnt FROM public.research_publications WHERE id = 'PUB-TEST-PUB';
    IF cnt <> 0 THEN RAISE EXCEPTION '%: archived initiative did not hide PUB-TEST-PUB', r; END IF;
    RESET ROLE;
  END LOOP;
END $$;

-- 4. Invalid publication_status CHECK constraints across all 3 tables
DO $$
BEGIN
  BEGIN INSERT INTO public.labs (id, slug, title, summary, category, difficulty, completion_status, publication_status) VALUES ('B','b','b','b','Network Security','Intermediate','completed','bad'); RAISE EXCEPTION 'labs check'; EXCEPTION WHEN check_violation THEN NULL; END;
  BEGIN INSERT INTO public.research_initiatives (id, slug, title, summary, scope, publication_status) VALUES ('B','b','b','b','b','bad'); RAISE EXCEPTION 'init check'; EXCEPTION WHEN check_violation THEN NULL; END;
  BEGIN INSERT INTO public.research_publications (id, slug, title, abstract, author, body_markdown, publication_status) VALUES ('B','b','b','b','b','b','bad'); RAISE EXCEPTION 'pub check'; EXCEPTION WHEN check_violation THEN NULL; END;
END $$;

ROLLBACK;
