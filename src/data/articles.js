// Article metadata in Kamal's series order.
// Question banks are lazy-loaded per article (code-splitting):
// the home page ships without any of the 200 questions.
export const articles = [
  { id: 1, title: 'What Is DNS?', tag: 'Basics', load: () => import('./questions/q01.json') },
  { id: 2, title: 'DNS Lookup', tag: 'How it works', load: () => import('./questions/q02.json') },
  { id: 3, title: 'IP Addresses: IPv4, IPv6, Public and Private IPs', tag: 'Addresses', load: () => import('./questions/q03.json') },
  { id: 4, title: 'DNS Records: A, AAAA, CNAME, MX, TXT, NS and PTR', tag: 'Records', load: () => import('./questions/q04.json') },
  { id: 5, title: 'DNS TTL & DNS Caching and Record Updates', tag: 'Caching', load: () => import('./questions/q05.json') },
  { id: 6, title: 'What Is DNS Propagation', tag: 'Updates', load: () => import('./questions/q06.json') },
  { id: 7, title: 'Domain Registrar vs DNS Provider', tag: 'Providers', load: () => import('./questions/q07.json') },
  { id: 8, title: 'Nameservers? NS Records and DNS Delegation', tag: 'Delegation', load: () => import('./questions/q08.json') },
  { id: 9, title: 'Email DNS Records Explained (MX, SPF, DKIM, and DMARC)', tag: 'Email', load: () => import('./questions/q09.json') },
  { id: 10, title: 'DNS Troubleshooting', tag: 'Debugging', load: () => import('./questions/q10.json') },
];

export const QUESTIONS_PER_ARTICLE = 20;
