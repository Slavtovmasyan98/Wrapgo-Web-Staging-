# Archived migrations

These two files predate the staging baseline
(`supabase/migrations/20261202233450_baseline_copy_of_wrapgo_prod.sql`).

- `20260901000000_add_campaign_start_dates.sql`: already reflected in the
  baseline (`original_start_at`, `effective_start_at` exist, as `text`).
- `20260913000000_add_campaign_actual_wrap_date.sql`: was never applied to
  production (`actual_wrap_at` does not exist there). Re-add it as a new
  migration after the baseline when fixing the Billing invoice query.

They were moved out of `supabase/migrations` so that `supabase db push` and the
Supabase GitHub integration see one consistent history starting at the baseline.
