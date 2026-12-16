// Town page content. Keep local notes to things that are true and checkable.
export interface AreaContent {
  display: string;
  meta: string;
  local: string[]; // 2 paragraphs
  problems: { service: string; text: string }[];
  neighbourhoods: string[];
  postal: string[];
  nearby: string[];
  faqs: { q: string; a: string }[];
  mapQuery: string;
}

export const areaContent: Record<string, AreaContent> = {
  willoughby: {
    display: 'Willoughby\'s <span class="pipe">local</span> drain crew.',
    meta: 'Drainage, sewer and plumbing in Willoughby, Langley. Based on 71a Ave, minutes from your door. Perimeter drains, backups, 24/7 help. 5.0 on Google.',
    local: [
      'EverFlow is based in Willoughby, just off 196 Street near 72 Avenue, so for most of the neighbourhood we are minutes away. When a storm hits at 2 a.m., that matters.',
      'Willoughby has grown fast, with townhomes and newer houses along the 200 Street and 208 Street corridors. Newer does not mean trouble-free: construction debris in drain tile, settling around new foundations and poorly joined pipes all show up in the first years after a build.',
    ],
    problems: [
      { service: 'perimeter-drains', text: 'Silt and construction debris in newer drain tile' },
      { service: 'sump-pumps-flooded-basements', text: 'Sump pumps working hard through long rainy stretches' },
      { service: 'drain-cleaning', text: 'Kitchen and bathroom clogs in busy family homes' },
    ],
    neighbourhoods: ['Willoughby Town Centre', 'Yorkson', 'Latimer', 'Routley', 'Smith'],
    postal: ['V2Y'],
    nearby: ['walnut-grove', 'langley-city', 'murrayville', 'cloverdale'],
    faqs: [
      { q: 'How fast can you get to Willoughby?', a: 'We are based in Willoughby, so usually very quickly. For emergencies, call (604) 418-8382 any time.' },
      { q: 'My house is only a few years old. Can the drain tile already be blocked?', a: 'Yes. Construction silt and debris can get into new tile, and joints can separate as the ground settles. A camera inspection will show it.' },
    ],
    mapQuery: 'Willoughby, Langley, BC',
  },
  'walnut-grove': {
    display: 'Drainage help for <span class="pipe">Walnut Grove</span>.',
    meta: 'Perimeter drains, sewer lines and plumbing in Walnut Grove, Langley. Many homes here are 30+ years old. Camera first, honest quotes. Free estimates, 24/7.',
    local: [
      'Much of Walnut Grove was built in the 1980s and 1990s. That puts a lot of original perimeter drains and sewer lines at 30 years or more, which is when roots, silt and tired joints start to cause problems.',
      'Walnut Grove also has plenty of mature trees on residential lots. Those roots look for water, and old sewer and drain joints are an easy place to find it. We camera the line first so you know whether it is roots, a break or just build-up.',
    ],
    problems: [
      { service: 'perimeter-drains', text: 'Original drain tile reaching the end of its life' },
      { service: 'sewer-line-repair', text: 'Roots from mature trees in sewer lines' },
      { service: 'camera-inspection', text: 'Pre-purchase checks on older homes' },
    ],
    neighbourhoods: ['Walnut Grove', 'Carvolth', '88 Avenue corridor', 'Glover Road area'],
    postal: ['V1M'],
    nearby: ['willoughby', 'fort-langley', 'langley-city'],
    faqs: [
      { q: 'My Walnut Grove home has its original drain tile. Should I worry?', a: 'Not necessarily, but it is worth a camera inspection, especially if you see damp at the base of the walls or the sump runs a lot after rain.' },
      { q: 'Do you work on townhouse complexes in Walnut Grove?', a: 'Yes. We do residential and commercial work, including strata buildings.' },
    ],
    mapQuery: 'Walnut Grove, Langley, BC',
  },
  'fort-langley': {
    display: 'Fort Langley drains, <span class="pipe">sorted</span>.',
    meta: 'Drainage, sewer and plumbing in Fort Langley. Older homes, big trees and river-side ground. Camera inspections, root removal, 24/7 help. 5.0 on Google.',
    local: [
      'Fort Langley mixes heritage-era homes around the village core with newer builds on the edges. Older houses here can have aging clay or early plastic sewer lines that roots have had decades to find.',
      'The village sits beside the Fraser River and Bedford Channel, and many streets are lined with big, mature trees. Wet ground and thirsty roots together are hard on drains, so regular checks pay off here.',
    ],
    problems: [
      { service: 'sewer-line-repair', text: 'Roots in older sewer lines under tree-lined streets' },
      { service: 'camera-inspection', text: 'Checking heritage-era lines before renovations' },
      { service: 'perimeter-drains', text: 'Basement and crawlspace moisture on wet ground' },
    ],
    neighbourhoods: ['Fort Langley village', 'Bedford Landing', 'Glover Road'],
    postal: ['V1M'],
    nearby: ['walnut-grove', 'willoughby', 'murrayville'],
    faqs: [
      { q: 'Can you work on an older heritage home?', a: 'Yes. We camera the existing lines first and pick the least disruptive repair, which matters on older properties.' },
      { q: 'Why do roots get into sewer lines so often here?', a: 'Mature trees and older pipe joints. Roots find the moisture at the joints and grow in. Clearing them restores flow, and a repair keeps them out.' },
    ],
    mapQuery: 'Fort Langley, BC',
  },
  murrayville: {
    display: 'Murrayville\'s drainage <span class="pipe">people</span>.',
    meta: 'Drainage and plumbing in Murrayville, Langley. Older homes and new infill, both covered. Perimeter drains, sewer lines, 24/7 emergencies. Free estimates.',
    local: [
      'Murrayville is one of Langley\'s older communities, centred around 216 Street and 48 Avenue near Langley Memorial Hospital. Many streets have older homes next to newer infill, so we see everything from original lines to brand-new builds.',
      'On older lots, sewer lines and perimeter drains have had time to collect roots and silt. On new infill, the tie-in between new and old services is a common weak spot. A camera tells us which one we are dealing with.',
    ],
    problems: [
      { service: 'sewer-line-repair', text: 'Aging sewer lines on older lots' },
      { service: 'perimeter-drains', text: 'Damp basements in older homes' },
      { service: 'water-line-replacement', text: 'Replacing old main water lines' },
    ],
    neighbourhoods: ['Murrayville', 'Murrayville Village', '216 Street corridor'],
    postal: ['V2Y', 'V4W'],
    nearby: ['langley-city', 'willoughby', 'brookswood', 'aldergrove'],
    faqs: [
      { q: 'Do you replace old water lines in Murrayville?', a: 'Yes. We locate the leak or assess the old line and replace it, using trenchless methods where the ground allows.' },
      { q: 'Are you available on weekends?', a: 'Yes. We are open 24 hours, 7 days a week.' },
    ],
    mapQuery: 'Murrayville, Langley, BC',
  },
  brookswood: {
    display: 'Big trees. Big lots. <span class="pipe">Clear</span> drains.',
    meta: 'Drainage, sewer and septic help in Brookswood, Langley. Large lots and tall trees mean roots. Camera inspections, line repairs, 24/7 emergencies. 5.0 on Google.',
    local: [
      'Brookswood is known for larger lots and tall, mature trees. That is a big part of its appeal, and a big reason roots end up in sewer lines and drain tile here.',
      'Longer runs from the house to the street, or to a septic tank on some nearby rural properties, mean more pipe for things to go wrong in. We locate the exact trouble spot with a camera so we dig one hole, not a trench across your yard.',
    ],
    problems: [
      { service: 'sewer-line-repair', text: 'Root intrusion from tall trees' },
      { service: 'camera-inspection', text: 'Locating problems on long runs across big lots' },
      { service: 'septic-services', text: 'Septic lines on nearby rural properties' },
    ],
    neighbourhoods: ['Brookswood', 'Fernridge', '200 Street corridor'],
    postal: ['V3A'],
    nearby: ['murrayville', 'langley-city', 'south-surrey'],
    faqs: [
      { q: 'Will you have to dig up my whole yard?', a: 'Usually not. We locate the problem with a camera and dig only where the repair is.' },
      { q: 'Do you work on septic lines in Brookswood?', a: 'Yes. We repair septic lines and improve tank access on properties that are on septic.' },
    ],
    mapQuery: 'Brookswood, Langley, BC',
  },
  aldergrove: {
    display: 'Aldergrove and the <span class="pipe">acreages</span>.',
    meta: 'Drainage, septic and plumbing in Aldergrove, BC. Rural acreages and in-town homes. Septic lines, perimeter drains, sewer backups, 24/7. Free estimates.',
    local: [
      'Aldergrove covers both the town centre along the Fraser Highway and a lot of rural acreage around it. In town, it is sewer lines and perimeter drains. Out on the acreages, it is often septic lines, long water lines and drainage across big properties.',
      'Long drainage runs on rural properties can hide problems far from the house. Cheya and Arsh once tracked a root blockage hundreds of metres out on a rural property. That kind of locating work is what we are set up for.',
    ],
    problems: [
      { service: 'septic-services', text: 'Septic line repairs on acreages' },
      { service: 'camera-inspection', text: 'Finding blockages on long rural drainage runs' },
      { service: 'water-line-replacement', text: 'Long water line runs to the house' },
    ],
    neighbourhoods: ['Aldergrove town centre', 'Otter District', 'Fraser Highway corridor'],
    postal: ['V4W'],
    nearby: ['murrayville', 'abbotsford', 'brookswood'],
    faqs: [
      { q: 'Do you come out to rural Aldergrove properties?', a: 'Yes. Acreages and farms are part of our regular work.' },
      { q: 'Can you help with drainage across a large property?', a: 'Yes. We camera and locate long drainage runs, find the blockage, and repair it with a cleanout added for future maintenance.' },
    ],
    mapQuery: 'Aldergrove, BC',
  },
  'langley-city': {
    display: 'Langley City, <span class="pipe">covered</span>.',
    meta: 'Drainage, sewer and plumbing in Langley City, BC. Older homes, low ground near the Nicomekl. Backups cleared 24/7, camera inspections. 5.0 from 73 reviews.',
    local: [
      'Langley City is the compact city in the middle of the Township, with a lot of homes from the 1950s through the 1970s. Original sewer lines from that era are prone to roots, cracks and sagging.',
      'Parts of the city sit on low ground near the Nicomekl River. In heavy rain, groundwater rises and perimeter drains and sump pumps have to do their job. If yours are not, you will know it in the basement.',
    ],
    problems: [
      { service: 'sewer-line-repair', text: 'Older sewer lines with cracks and sags' },
      { service: 'sump-pumps-flooded-basements', text: 'Flooding in heavy rain on low ground' },
      { service: 'perimeter-drains', text: 'Tired drain tile on older foundations' },
    ],
    neighbourhoods: ['Downtown Langley', 'Douglas Park area', 'Nicomekl area', 'Brydon area'],
    postal: ['V3A'],
    nearby: ['willoughby', 'murrayville', 'brookswood', 'cloverdale'],
    faqs: [
      { q: 'My basement floods in heavy rain. Where do I start?', a: 'Call us. We check the sump pump and the perimeter drain, which are the usual causes, and tell you which one needs work.' },
      { q: 'Do you work on commercial buildings in Langley City?', a: 'Yes. We do residential and commercial drainage and plumbing.' },
    ],
    mapQuery: 'Langley City, BC',
  },
  cloverdale: {
    display: 'Cloverdale drains, <span class="pipe">flowing</span>.',
    meta: 'Drainage, sewer and plumbing in Cloverdale, Surrey. Minutes from our Langley base. Perimeter drains, backups, water lines, 24/7 emergencies. Free estimates.',
    local: [
      'Cloverdale is right next door to our Willoughby base, just across the border into Surrey. It has a historic town centre with older homes around it, plus newer subdivisions on the slopes to the north and west.',
      'Lower areas toward the Serpentine and Nicomekl lowlands deal with high groundwater in wet months, which puts perimeter drains and sump pumps to work. Older homes near the town centre see their share of root-filled sewer lines.',
    ],
    problems: [
      { service: 'perimeter-drains', text: 'High groundwater in wet months' },
      { service: 'sewer-line-repair', text: 'Older sewer lines around the town centre' },
      { service: 'drain-cleaning', text: 'Everyday clogs in family homes' },
    ],
    neighbourhoods: ['Cloverdale town centre', 'Clayton', 'West Cloverdale', 'East Cloverdale'],
    postal: ['V3S', 'V4N'],
    nearby: ['willoughby', 'langley-city', 'south-surrey'],
    faqs: [
      { q: 'Do you serve Cloverdale even though you are in Langley?', a: 'Yes. Our base is minutes from Cloverdale, and we work there regularly.' },
      { q: 'Do you serve Clayton?', a: 'Yes. Clayton is right between Cloverdale and our Willoughby base.' },
    ],
    mapQuery: 'Cloverdale, Surrey, BC',
  },
  'south-surrey': {
    display: 'South Surrey, <span class="pipe">rain ready</span>.',
    meta: 'Drainage, sewer and plumbing in South Surrey. Perimeter drains, sewer backups, camera inspections and 24/7 flood help. 5.0 on Google. Free estimates.',
    local: [
      'South Surrey has everything from established homes near Crescent Beach and Ocean Park to newer neighbourhoods in Grandview Heights and Morgan Creek. Older homes bring aging sewer lines and drain tile; newer ones bring their own settling issues.',
      'Many South Surrey lots back onto ravines and green space with large trees, and roots find their way into drain lines. A camera inspection tells you what is in the line before anything gets dug up.',
    ],
    problems: [
      { service: 'sewer-line-repair', text: 'Roots from ravine-side trees' },
      { service: 'perimeter-drains', text: 'Aging drain tile in established areas' },
      { service: 'camera-inspection', text: 'Pre-purchase inspections' },
    ],
    neighbourhoods: ['Grandview Heights', 'Morgan Creek', 'Ocean Park', 'Crescent Beach', 'Sunnyside'],
    postal: ['V3Z', 'V4A', 'V4P'],
    nearby: ['cloverdale', 'brookswood', 'langley-city'],
    faqs: [
      { q: 'How quickly can you reach South Surrey?', a: 'We come from Langley and serve South Surrey regularly. For emergencies, call 24/7.' },
      { q: 'Do you do pre-purchase sewer inspections?', a: 'Yes. A camera inspection before you buy can save you from an expensive surprise.' },
    ],
    mapQuery: 'South Surrey, BC',
  },
  abbotsford: {
    display: 'Abbotsford, <span class="pipe">rain ready</span>.',
    meta: 'Drainage, sewer and plumbing in Abbotsford, BC. Perimeter drains, sump pumps, flooded basements and sewer lines. 24/7 emergency help. Free estimates.',
    local: [
      'Abbotsford knows what water can do. The November 2021 atmospheric river flooded Sumas Prairie and put drainage at the top of a lot of homeowners\' minds.',
      'Across the city, from older homes near the historic downtown to newer hillside neighbourhoods on Sumas Mountain and in Auguston, the everyday threats are the same: clogged drain tile, tired sump pumps and root-filled sewer lines. We find the cause with a camera and fix it properly.',
    ],
    problems: [
      { service: 'sump-pumps-flooded-basements', text: 'Sump pumps and basement flooding' },
      { service: 'perimeter-drains', text: 'Perimeter drains that can\'t keep up' },
      { service: 'sewer-line-repair', text: 'Root-filled sewer lines in older homes' },
    ],
    neighbourhoods: ['Historic Downtown', 'Clearbrook', 'Abbotsford West', 'Auguston', 'Matsqui'],
    postal: ['V2S', 'V2T', 'V3G', 'V4X'],
    nearby: ['aldergrove', 'murrayville'],
    faqs: [
      { q: 'Do you come out to Abbotsford?', a: 'Yes. We serve Abbotsford from our Langley base, including 24/7 emergencies.' },
      { q: 'How can I make my home more flood-ready?', a: 'Make sure your sump pump works, your perimeter drain is clear and your downspouts carry water away from the foundation. We can check all three in one visit.' },
    ],
    mapQuery: 'Abbotsford, BC',
  },
};
