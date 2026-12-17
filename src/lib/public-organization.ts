import { z } from "zod";
import type { OrgRow } from "@/lib/orgs.functions";

const publicOrganizationSchema = z.object({
  id: z.string().uuid(),
  slug: z.string(),
  name: z.string(),
  category: z.string(),
  city: z.string(),
  country: z.string(),
  bio_so: z.string().nullable(),
  bio_en: z.string().nullable(),
  logo_url: z.string().nullable(),
  brand_color: z.string().nullable(),
  website: z.string().nullable(),
  verification_status: z.enum(["none", "pending", "verified", "official"]),
  trust_score: z.number(),
  completeness: z.number(),
  featured: z.boolean(),
  created_at: z.string(),
  updated_at: z.string(),
  has_phone: z.boolean(),
  has_whatsapp: z.boolean(),
  has_email: z.boolean(),
  has_address: z.boolean(),
});

type PublicOrganizationRecord = z.infer<typeof publicOrganizationSchema>;

function toPublicOrganization({
  has_phone,
  has_whatsapp,
  has_email,
  has_address,
  ...record
}: PublicOrganizationRecord): OrgRow {
  return {
    ...record,
    phone: null,
    whatsapp: null,
    email: null,
    address: null,
    socials: {},
    owner_client_id: null,
    private_fields: {
      phone: has_phone,
      whatsapp: has_whatsapp,
      email: has_email,
      address: has_address,
    },
  };
}

export function parsePublicOrganization(input: unknown): OrgRow {
  return toPublicOrganization(publicOrganizationSchema.parse(input));
}

export function parsePublicOrganizations(input: unknown): OrgRow[] {
  return z.array(publicOrganizationSchema).parse(input).map(toPublicOrganization);
}
