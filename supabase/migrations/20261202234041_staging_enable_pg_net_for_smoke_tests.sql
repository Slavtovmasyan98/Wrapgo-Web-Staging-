-- Staging only: lets the database call edge functions over HTTP for smoke tests.
create extension if not exists pg_net with schema extensions;
