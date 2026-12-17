CREATE VIEW public.organization_public_profiles AS
SELECT
  id,
  slug,
  name,
  category,
  city,
  country,
  bio_so,
  bio_en,
  logo_url,
  brand_color,
  website,
  verification_status,
  trust_score,
  completeness,
  featured,
  created_at,
  updated_at
FROM public.organizations;

GRANT SELECT ON public.organization_public_profiles TO anon, authenticated;
GRANT ALL ON public.organization_public_profiles TO service_role;

REVOKE SELECT ON public.organizations FROM anon, authenticated;

DROP POLICY "Public can read organizations" ON public.organizations;

COMMENT ON VIEW public.organization_public_profiles IS 'Public directory projection; excludes private contact details, social links, address, and browser ownership identifiers.';