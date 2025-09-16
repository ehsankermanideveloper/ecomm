import {MetadataRoute} from 'next';
import {getPathname} from '@/i18n/routing';
 
const host = process.env.NEXT_PUBLIC_SITE_URL
 
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    {
      url: host!,
      lastModified: new Date(),
      alternates: {
        languages: {
          es: host + (await getPathname({locale: 'en', href: '/'})),
          ps: host + (await getPathname({locale: 'ps', href: '/'})),
          'fa-AF': host + (await getPathname({locale: 'fa-AF', href: '/'}))
        }
      }
    }
  ];
}