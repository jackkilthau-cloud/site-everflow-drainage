import type { APIRoute } from 'astro';
import b from '../data/business.json';

export const GET: APIRoute = () => {
  const d = b.domain;
  const lines = [
    `# ${b.name}`,
    '',
    `> ${b.name} is a licensed and insured drainage and plumbing company in Langley, British Columbia, run by owner ${b.owners[0].name}. It handles perimeter drains, sewer lines, camera inspections, drain cleaning, water lines, sump pumps and flooded basements, plumbing repairs and septic lines for homes and businesses across Langley and the Fraser Valley. Open 24 hours, 7 days a week. Free estimates. Rated ${b.rating.value.toFixed(1)} from ${b.rating.count} Google reviews (checked ${b.rating.checked}).`,
    '',
    '## Contact',
    `- Phone: ${b.phone}`,
    `- Address: ${b.address.street}, ${b.address.city}, ${b.address.region} ${b.address.postal}, Canada`,
    `- Hours: ${b.hoursText}`,
    `- Languages: ${b.languages.join(', ')}`,
    `- Free estimate: ${d}/quote`,
    '',
    '## Services',
    ...b.services.map((s) => `- [${s.name}](${d}/services/${s.slug}): ${s.short}`),
    '',
    '## Service area',
    ...b.areas.map((a) => `- [${a.name}](${d}/service-area/${a.slug})`),
    '',
    '## Promise',
    `- ${b.guarantee}`,
    '',
    '## FAQ',
    ...b.faqs.map((f) => `- ${f.q} ${f.a}`),
  ];
  return new Response(lines.join('\n') + '\n', { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
