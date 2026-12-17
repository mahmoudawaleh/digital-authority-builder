CREATE OR REPLACE VIEW public.organization_public_profiles AS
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
  updated_at,
  (phone IS NOT NULL AND btrim(phone) <> '') AS has_phone,
  (whatsapp IS NOT NULL AND btrim(whatsapp) <> '') AS has_whatsapp,
  (email IS NOT NULL AND btrim(email) <> '') AS has_email,
  (address IS NOT NULL AND btrim(address) <> '') AS has_address
FROM public.organizations;

COMMENT ON VIEW public.organization_public_profiles IS 'Public directory projection; excludes private contact values, social links, and browser ownership identifiers while retaining presence-only score evidence.';