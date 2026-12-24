import { site } from '@/lib/page-metadata';
import { identities, professionalProfiles } from '@/data/profile';
import { offers, servicePath, type Offer } from '@/data/services';
import { type Locale } from '@/data/portfolio-v8';
import portrait from '@/assets/portrait/640.webp';
import { answers } from '@/data/answers';
import { decisions } from '@/data/decisions';
import { calculatorTitle, checks } from '@/data/guide-checks';
import { guides, guidePath, type Guide } from '@/data/guides';

export function SearchGraph({locale, path, title, service, guide, summary}: {
  locale: Locale; path: string; title: string; service?: Offer; guide?: Guide; summary?: string;
}) {
  const ar = locale === 'ar';
  const root = site ?? '';
  const base = root + (ar ? '/ar' : '');
  const url = base + path || '/';
  const person = { '@id': root + '/#abdullah' };
  const website = { '@id': root + '/#website' };
  const page = { '@id': url + '#page' };
  const identity = identities[locale];
  const active = offers.filter(o=>o.id!=='consultation');
  const subject = guide && { '@id':base+servicePath(guide.topic)+'#main' };
  const guideForService = service && guides.find(g=>g.topic===service.id);
  const profile = path === '/about';
  const list = path === '/services' || path === '/insights';
  const entity = profile || !path ? person : { '@id': url + '#main' };
  const graph: object[] = [
    { '@type':'Person', ...person, name:identity.footerName, alternateName:identities[ar ? 'en' : 'ar'].footerName,
      givenName:identity.first, familyName:identity.last, jobTitle:identity.role,
      url:base+'/about', image:root+portrait.src, sameAs:professionalProfiles.map(p=>p.url),
      knowsAbout:active.map(o=>answers[o.id][locale].title),
      ...(profile && { description:summary, mainEntityOfPage:page,
        makesOffer:active.map(o=>({'@type':'Offer',url:base+servicePath(o.id),
          itemOffered:{'@type':'Service','@id':base+servicePath(o.id)+'#main',name:answers[o.id][locale].title,provider:person}
        }))}) },
    { '@type':'WebSite', ...website, url:root+'/', name:identities.en.footerName,
      alternateName:identities.ar.footerName, inLanguage:['ar','en'], publisher:person },
    { '@type': profile ? 'ProfilePage' : list ? 'CollectionPage' : 'WebPage', ...page, url, name:title,
      inLanguage:locale, isPartOf:website, mainEntity:entity, description:summary,
      ...(path && {breadcrumb:{'@id':url+'#trail'}}) },
  ];
  if (path) {
    const trail = [[ar?'الرئيسية':'Home', base || '/']];
    if (service) trail.push([ar?'الخدمات':'Services',base+'/services']);
    if (guide) trail.push([ar?'أدلة عملية':'Practical guides',base+'/insights']);
    trail.push([title,url]);
    graph.push({'@type':'BreadcrumbList','@id':url+'#trail', itemListElement:trail.map(([name,item],i)=>({
      '@type':'ListItem',position:i+1,name,item
    }))});
  }
  if (service) graph.push({ '@type':'Service', ...entity, name:title, url, provider:person, mainEntityOfPage:page,
    ...(guideForService && {subjectOf:{'@id':base+guidePath(guideForService)+'#page','@type':'WebPage',
      name:guideForService[locale].title,url:base+guidePath(guideForService)}}),
    serviceType:service[locale].name, description: service.id === 'consultation'
      ? ar ? 'الحجز قريبًا' : 'Booking coming soon' : decisions[service.id][locale].answer });
  if (guide) graph.push({ '@type':'Article', ...entity, headline:title, description:guide[locale].summary,
    author:person, publisher:person, inLanguage:locale, mainEntityOfPage:page, url,
    about:{...subject, '@type':'Service',name:answers[guide.topic][locale].title,provider:person,url:base+servicePath(guide.topic)},
    hasPart:{'@type':'CreativeWork','@id':url+'#check',url:url+'#check',creator:person,
      name:guide.topic==='search'?calculatorTitle[locale]:checks[guide.topic][locale].title,
      inLanguage:locale,isAccessibleForFree:true},
    articleSection:[decisions[guide.topic][locale].worksheet,...guide[locale].steps.map(([heading])=>heading)] });
  if (list) {
    const items = path === '/services' ? offers.map(offer=>[offer[locale].name,servicePath(offer.id)])
      : guides.map(entry=>[entry[locale].title,guidePath(entry)]);
    graph.push({'@type':'ItemList', ...entity, itemListElement:items.map(([name,href],i)=>({
      '@type':'ListItem',position:i+1,name,url:base+href
    }))});
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html:JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c')
  }}/>;
}
