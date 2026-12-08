import { z } from 'zod';

const siteConfigSchema = z.object({
  name: z.string(),
  url: z.string(),
  email: z.string(),
  legalName: z.string(),
  taxId: z.string(),
  address: z.string(),
});

export type SiteConfig = z.infer<typeof siteConfigSchema>;

export const siteConfig: SiteConfig = siteConfigSchema.parse({
  name: '',
  url: '',
  email: '',
  legalName: '',
  taxId: '',
  address: '',
});
