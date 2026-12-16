// Long-form content for each service page. Facts about EverFlow come from business.json; this is trade explanation.
export interface ServiceContent {
  title: string; // <title>
  meta: string;
  h1: string; // keyword eyebrow
  display: string; // big headline (HTML allowed: <span class="pipe">)
  intro: string;
  signsTitle: string;
  signs: string[];
  body: { h: string; p: string }[];
  photos: [string, string];
  chips: [string, string];
  faqs: { q: string; a: string }[];
  quiz: string;
}

export const serviceContent: Record<string, ServiceContent> = {
  'perimeter-drains': {
    title: 'Perimeter Drain Repair & Replacement in Langley, BC',
    meta: 'Perimeter drain inspection, flushing, repair and replacement in Langley and the Fraser Valley. Camera first, honest quotes, 5.0 on Google. Free estimates.',
    h1: 'Perimeter Drain Services in Langley, BC',
    display: 'Keep your basement <span class="pipe">dry</span>.',
    intro: 'Your perimeter drain (drain tile) runs around the footing of your house and carries groundwater away before it reaches the basement. When it clogs, separates or collapses, the water has nowhere to go but in.',
    signsTitle: 'Signs your drain tile needs attention',
    signs: ['Water where the basement wall meets the floor', 'A damp or musty crawlspace', 'White, chalky crust on the foundation', 'A sump pump that runs nonstop after rain'],
    body: [
      { h: 'Camera first, then a plan', p: 'We run a camera through the tile from a cleanout so we can see roots, silt, breaks and separated joints before anyone digs. Often a flush is all it needs. Randy P. had three access holes dug for an inspection, and his tile only needed a flush.' },
      { h: 'Repair or full replacement', p: 'If a section has failed, we dig it out, replace it and add a cleanout so future maintenance is quick. When the whole system is done, we replace the tile around the house, connect it properly to the sump or storm line and backfill with clean drain rock.' },
      { h: 'Your yard, left tidy', p: 'Perimeter work means digging along your foundation. We protect what we can, backfill carefully and clean up. Reviewers say it looked like we were never there.' },
    ],
    photos: ['perimeter-drain-trench', 'perimeter-drain-foundation'],
    chips: ['Shoring along a foundation', 'New drain tile and membrane'],
    faqs: [
      { q: 'How long does perimeter drain replacement take?', a: 'It depends on the size of the house and how easy the access is. A flush or spot repair is often done in a day. A full replacement usually takes several days. We give you a clear timeline with the quote.' },
      { q: 'Do I need to replace my whole perimeter drain?', a: 'Not always. A camera inspection shows whether a flush, a spot repair or a full replacement is the right call. We only recommend replacement when the tile has actually failed.' },
      { q: 'How often should drain tile be flushed?', a: 'There is no single rule. Many homeowners have it checked every few years, and after any flooding. Trees close to the house and older tile mean it is worth checking more often.' },
    ],
    quiz: 'Drain tile inspection',
  },
  'sewer-line-repair': {
    title: 'Sewer Line Repair & Backups in Langley, BC | EverFlow',
    meta: 'Sewer backups cleared 24/7, roots removed and broken sewer lines repaired or replaced to the city connection in Langley, BC. 5.0 from 73 Google reviews.',
    h1: 'Sewer Line Repair in Langley, BC',
    display: 'Sewer backed up? We pick up <span class="pipe">24/7</span>.',
    intro: 'Your sewer line carries everything from the house to the city connection. Tree roots, sags and broken joints are the usual causes of backups, and they rarely fix themselves.',
    signsTitle: 'Signs of a sewer line problem',
    signs: ['Toilets that gurgle or flush slowly', 'Sewage coming up the floor drain', 'Several drains backing up at once', 'A sewage smell in the basement or yard'],
    body: [
      { h: 'Cleared first, then diagnosed', p: 'When sewage is backing up, we clear the line first so the house is usable again. Then we run a camera to find out why it happened, so you are not calling us again next month.' },
      { h: 'Roots, breaks and sags', p: 'Roots get into old joints and keep growing. A sag holds water and solids. A broken section lets soil in. Each has a different fix, from root cutting to a spot repair to a new line.' },
      { h: 'Replacement to the city line', p: 'When the line is done, we replace it from the house to the city connection. Clinton W. had his replaced on a tricky grade with a rock wall in the way, after others could not find the problem.' },
    ],
    photos: ['sewer-line-trench', 'roots-in-drain-tile'],
    chips: ['Exposing a sewer line', 'Roots pulled from a line'],
    faqs: [
      { q: 'What should I do while my sewer is backed up?', a: 'Stop running water, flushing toilets and using the washer or dishwasher, then call us. Every litre you send down the line ends up on the basement floor.' },
      { q: 'Will roots grow back after you clear them?', a: 'Roots come back if the joint they got through is still open. Clearing restores flow. A camera inspection tells you whether a repair will stop them for good.' },
      { q: 'Who is responsible for the sewer line?', a: 'In most of the Lower Mainland the homeowner is responsible for the line from the house to the property line connection. We can tell you where your connection is when we camera it.' },
    ],
    quiz: 'Sewer backup',
  },
  'camera-inspection': {
    title: 'Sewer & Drain Camera Inspection in Langley, BC',
    meta: 'Sewer and drain camera inspections with line locating in Langley, BC. See exactly what is wrong and where before anyone digs. Same-day results. Free estimates.',
    h1: 'Camera Inspection in Langley, BC',
    display: 'See the problem <span class="pipe">first</span>.',
    intro: 'A camera inspection puts a waterproof camera down your sewer or drain line so we can see roots, breaks, sags and blockages, and locate exactly where they are from the surface.',
    signsTitle: 'When a camera inspection makes sense',
    signs: ['Repeat clogs or backups', 'Before buying an older home', 'Before digging up a yard or driveway', 'Water in the basement with no obvious cause'],
    body: [
      { h: 'Exact location, less digging', p: 'We locate the camera head from the surface and mark the spot. That means one small hole instead of a long trench. On one property, Cheya and Arsh found a blockage in a 6-inch line hundreds of metres from the house.' },
      { h: 'Results the same day', p: 'You get a straight answer on what we saw while we are there. Monette booked a perimeter drainage inspection and had the results the same day.' },
      { h: 'Honest about what you need', p: 'Sometimes the camera shows the line is fine. If so, we tell you, and you do not pay for work you do not need.' },
    ],
    photos: ['camera-inspection-pit', 'cleanout-drain-rock'],
    chips: ['Camera reel at an access pit', 'Cleanout for future inspections'],
    faqs: [
      { q: 'Do I need a camera inspection before buying a house?', a: 'For older homes or homes with big trees near the sewer line, it is cheap insurance. A broken sewer line is an expensive surprise after closing.' },
      { q: 'Can you inspect my perimeter drain with a camera?', a: 'Yes, if there is a cleanout or other access point. If there is no access, we can add a cleanout so future inspections are easy.' },
      { q: 'How long does a camera inspection take?', a: 'Most take about an hour or two on site, depending on access and how long the line is.' },
    ],
    quiz: 'Slow or backed-up drain',
  },
  'drain-cleaning': {
    title: 'Drain Cleaning & Hydro Jetting in Langley, BC | EverFlow',
    meta: 'Clogged sink, tub, toilet or main line? Fast drain cleaning and hydro jetting in Langley, BC, with advice to stop it coming back. 5.0 on Google. Call 24/7.',
    h1: 'Drain Cleaning in Langley, BC',
    display: 'Clogged? We\'ll clear it <span class="pipe">today</span>.',
    intro: 'From a plugged kitchen sink to a main line full of roots, we clear drains properly and tell you what caused it, so it does not come straight back.',
    signsTitle: 'Common drain problems we clear',
    signs: ['Kitchen sinks plugged with grease', 'Slow tubs and showers', 'Toilets that clog or overflow', 'Main lines and floor drains'],
    body: [
      { h: 'The right tool for the clog', p: 'Small clogs come out with a hand snake. Main lines get a machine. Grease and scale build-up get hydro jetting, which scours the pipe walls with high-pressure water instead of just punching a hole through.' },
      { h: 'Fast, clean, respectful', p: 'Scott H. was away for work when his kitchen sink plugged. A technician arrived promptly and had it working again in no time. Iman A. says Arsh was respectful, clean and kind.' },
      { h: 'Advice to prevent the next one', p: 'Before we leave we tell you what caused it and how to keep it from happening again. Ryan D. got pointers to stop his kitchen drain clogging again.' },
    ],
    photos: ['root-clogged-pipe', 'kitchen-sink'],
    chips: ['Roots and debris from a drain', 'Kitchen sink cleared'],
    faqs: [
      { q: 'Should I use chemical drain cleaner first?', a: 'We would rather you did not. It rarely clears a real clog and it can damage older pipes. It also makes the job unsafe for whoever clears it next.' },
      { q: 'What is hydro jetting?', a: 'A high-pressure water hose that cleans the inside of the pipe, removing grease, scale and roots. It cleans the whole pipe wall rather than just opening a hole through the clog.' },
      { q: 'Can you come the same day?', a: 'Usually, yes. We are available 24/7 for emergencies, and many reviews mention same-day visits.' },
    ],
    quiz: 'Slow or backed-up drain',
  },
  'water-line-replacement': {
    title: 'Water Line Replacement & Leak Repair in Langley, BC',
    meta: 'Main water line leaks found and fixed in Langley, BC, including trenchless replacement. Honest pricing that reviewers say beat bigger outfits. Free estimates.',
    h1: 'Water Line Replacement in Langley, BC',
    display: 'Leak found. Line <span class="pipe">fixed</span>.',
    intro: 'The main water line runs from the city connection to your house. When it leaks, you lose pressure, the yard stays wet and your water bill climbs.',
    signsTitle: 'Signs your main water line is leaking',
    signs: ['A wet patch in the yard in dry weather', 'Low water pressure in the house', 'A water bill that jumped for no reason', 'The sound of running water when everything is off'],
    body: [
      { h: 'Find it before we dig', p: 'We locate the leak first so we dig in the right place, not along the whole line.' },
      { h: 'Repair or replace, trenchless where it fits', p: 'A single leak can often be repaired. An old, corroded line is better replaced. Where the ground allows, trenchless replacement pulls the new line through with minimal digging.' },
      { h: 'Fair pricing, no surprises', p: 'Sam A. had his main line replaced for substantially less than larger outfits quoted. Another homeowner was quoted 15 times more elsewhere for the same job.' },
    ],
    photos: ['water-line-fitting', 'new-pvc-drain'],
    chips: ['New water line connection', 'Line run along a side yard'],
    faqs: [
      { q: 'What is trenchless water line replacement?', a: 'Instead of digging a trench the length of the line, the new pipe is pulled through the ground between two small pits. It saves landscaping and driveways where the soil allows.' },
      { q: 'Is a water line leak an emergency?', a: 'A major leak or burst is. Shut off your main valve and call us 24/7. A slow leak is still worth fixing soon, because it wastes water and can undermine the ground.' },
      { q: 'Who owns the water line?', a: 'Usually the homeowner owns the line from the city connection at the property line to the house. We can confirm where the connection is on your property.' },
    ],
    quiz: 'Leak or water line problem',
  },
  'sump-pumps-flooded-basements': {
    title: 'Sump Pumps & Flooded Basements in Langley, BC | 24/7',
    meta: 'Flooded basement? 24/7 emergency response in Langley, BC, plus sump pump repair and installation. We save pumps that can be saved. 5.0 from 73 Google reviews.',
    h1: 'Sump Pumps and Flooded Basements in Langley, BC',
    display: 'Water coming in? Call us <span class="pipe">now</span>.',
    intro: 'When water is coming into the basement, every minute counts. We answer 24/7, stop the water, and then find out where it came from.',
    signsTitle: 'Call us right away if',
    signs: ['Water is on the basement or crawlspace floor', 'The sump pit is full and the pump is silent', 'The pump runs nonstop and can\'t keep up', 'Sewage is coming up a floor drain'],
    body: [
      { h: 'Stop the water first', p: 'We get the water under control first. On one job we set up a dehumidifier to start drying the space right away and head off mould.' },
      { h: 'Then find the cause', p: 'A flooded basement is a symptom. The cause is usually a failed sump pump, a clogged perimeter drain or a sewer backup. We find which one so it does not happen next storm.' },
      { h: 'Repair before replace', p: 'Ritz P. was told by another plumber to replace a fairly new sump pump. We diagnosed it, saved the pump, and saved them thousands. If yours needs replacing, we will tell you straight.' },
    ],
    photos: ['sump-basin', 'sump-sideyard'],
    chips: ['Inside a sump basin', 'Sump access beside a home'],
    faqs: [
      { q: 'What should I do if my basement is flooding?', a: 'Stay safe: keep away from water near outlets or the electrical panel. Stop using water in the house, move what you can, and call us at (604) 418-8382. We answer 24/7.' },
      { q: 'How do I know if my sump pump is failing?', a: 'It runs constantly, cycles on and off quickly, makes new noises, or the pit fills without the pump starting. Any of these is worth a call before the next big rain.' },
      { q: 'Do you install new sump pits?', a: 'Yes. We install new sump pits and pumps, often as part of a perimeter drain replacement.' },
    ],
    quiz: 'Water in my basement or crawlspace',
  },
  'plumbing-repairs': {
    title: 'Plumbing Repairs in Langley, BC | EverFlow Drainage',
    meta: 'Taps, toilets, tubs and leaks fixed properly in Langley, BC by the same honest crew behind our drainage work. Free advice over the phone. Call 24/7.',
    h1: 'Plumbing Repairs in Langley, BC',
    display: 'Small jobs, done <span class="pipe">right</span>.',
    intro: 'Not every call is a flood. We also fix the everyday plumbing: leaking taps, running toilets, tub and shower valves, and leaking pipes.',
    signsTitle: 'Everyday plumbing we take care of',
    signs: ['Dripping taps and worn cartridges', 'Running or leaking toilets', 'Tub and shower valves', 'Leaking pipes under sinks'],
    body: [
      { h: 'Help over the phone first', p: 'If it is something you can do yourself, we will tell you how. Lisa M. could not get a toilet locknut off, and Cheya walked her through it over the phone at no charge.' },
      { h: 'Done properly when we come', p: 'Randy P. had the taps in his bathtub replaced, done in no time. Bobbi M. got a leak-free toilet install. We use proper parts and test before we leave.' },
      { h: 'One crew for everything', p: 'Because we do drainage and plumbing, you do not need a different company for every pipe in the house.' },
    ],
    photos: ['kitchen-sink', 'bathtub-install'],
    chips: ['Kitchen plumbing', 'Bathtub installation'],
    faqs: [
      { q: 'Do you do small plumbing jobs?', a: 'Yes. Taps, toilets, tubs and leaks are all part of what we do.' },
      { q: 'Can you install a new toilet or tub?', a: 'Yes. We install toilets, tubs and the valves and drains that go with them.' },
      { q: 'Do you charge to give advice over the phone?', a: 'No. If we can help you fix it yourself, we will.' },
    ],
    quiz: 'Something else',
  },
  'septic-services': {
    title: 'Septic Line & Tank Services in Langley, BC | EverFlow',
    meta: 'Septic line repairs, tank access and camera inspections for rural Langley, Aldergrove and Fraser Valley properties. Licensed and insured. Free estimates.',
    h1: 'Septic Services in Langley, BC',
    display: 'Septic trouble on the <span class="pipe">acreage</span>?',
    intro: 'Plenty of properties around rural Langley, Aldergrove and the Fraser Valley are on septic. When the line between the house and the tank fails, the symptoms look a lot like a sewer backup.',
    signsTitle: 'Signs of a septic line problem',
    signs: ['Slow drains throughout the house', 'Gurgling toilets', 'Odours near the tank or the house', 'Soggy ground between the house and the tank'],
    body: [
      { h: 'Find the problem with a camera', p: 'We camera the line from the house to the tank to find roots, breaks or blockages, so we fix the right thing.' },
      { h: 'Line repairs and tank access', p: 'We repair and replace septic lines and can add or raise access so future pumping and inspection is easier.' },
      { h: 'Know what you are getting', p: 'If the problem is in the field or needs a septic specialist, we will tell you so up front.' },
    ],
    photos: ['cleanout-pit', 'new-drain-pipe'],
    chips: ['Excavated line access', 'New line in drain rock'],
    faqs: [
      { q: 'Do you pump septic tanks?', a: 'We focus on the lines and access. If your tank needs pumping, we will tell you and can point you to a pumping company.' },
      { q: 'Is a septic backup an emergency?', a: 'Sewage in the house is. Stop using water and call us 24/7.' },
      { q: 'Can roots get into septic lines?', a: 'Yes, just like sewer lines. A camera inspection shows whether roots are the cause.' },
    ],
    quiz: 'Sewer backup',
  },
};
