import type { MetadataRoute } from 'next';
import { enderecoSite } from '@/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${enderecoSite}/` }];
}
