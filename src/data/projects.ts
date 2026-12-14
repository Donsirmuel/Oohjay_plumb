import { Project } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'copper-manifold-installation',
    number: '1',
    title: 'New House Copper Pipework',
    location: 'ABEOKUTA',
    year: '2024',
    category: 'New Build Plumbing',
    image: '/plumber-laying-pipes.webp',
    description:
      'Running neat copper water lines for a family home under construction in Abeokuta, with easy-to-reach shutoff valves and full pressure checks before any wall was plastered.',
    client: 'Family home build, Abeokuta',
    scope: [
      'Clean copper water lines laid out neatly',
      'Shutoff valves placed where you can easily reach them',
      'Hot water lines insulated so heat isn’t lost',
      'Tested thoroughly under pressure before tiling',
    ],
    metrics: [
      { label: 'Priority', value: 'Easy future access' },
      { label: 'Layout', value: 'Neat and labelled' },
      { label: 'Pipework', value: 'Durable copper' },
    ],
  },
  {
    id: 'mechanical-plant-room',
    number: '2',
    title: 'Quiet Pump & Water Filter Room',
    location: 'LAGOS',
    year: '2024',
    category: 'Pumps & Clean Water',
    image: '/pressure-pump-installs.webp',
    description:
      'Replaced a noisy, shaking pump setup with rubber-mounted booster pumps, sediment filters, and clearly labelled valves so taps across the compound run smoothly and quietly.',
    client: 'Residential compound, Lagos',
    scope: [
      'Booster pumps set for steady pressure on every floor',
      'Whole-house sediment and clean water filters',
      'Rubber mountings to stop vibration noise',
      'Labelled shutoff taps for easy servicing',
    ],
    metrics: [
      { label: 'Result', value: 'Quiet & steady flow' },
      { label: 'Water', value: 'Filtered & clear' },
      { label: 'Upkeep', value: 'Easy to service' },
    ],
  },
  {
    id: 'victoria-island-master-bath',
    number: '3',
    title: 'Master Bathroom & Wet Room',
    location: 'ABEOKUTA',
    year: '2024',
    category: 'Bathrooms & Showers',
    image: '/master-bathroom-ensuite.webp',
    description:
      'Complete master bathroom fitting with concealed shower mixers, waterproof wall seals, and a flush floor drain sloped properly so standing water clears straight away.',
    client: 'Private home, Abeokuta',
    scope: [
      'Concealed shower mixers fitted level with tiles',
      'Proper pipe slope so drains clear quickly',
      'Waterproof membrane sealed behind tiles and floor',
      'Tight silicone seals around basin and shower',
    ],
    metrics: [
      { label: 'Built for', value: 'Daily family use' },
      { label: 'Finish', value: 'Clean & watertight' },
      { label: 'Pipes', value: 'Tested before tiling' },
    ],
  },
  {
    id: 'pressure-testing-valving',
    number: '4',
    title: 'Leak Tracing & Pressure Check',
    location: 'ABEOKUTA',
    year: '2024',
    category: 'Leak Repairs',
    image: '/leak-tester.jpg',
    description:
      'Checking concealed pipes with pressure gauges and listening tools to pinpoint a hidden leak without breaking open healthy tiled walls.',
    client: 'Homeowner inspection, Abeokuta',
    scope: [
      'Pinpoint leak check without needless wall breaking',
      'Pressure test across hot and cold lines',
      'Replacing weak plastic valves with solid brass',
      'Balancing taps so showers stay steady',
    ],
    metrics: [
      { label: 'Check', value: 'Gauge pressure tested' },
      { label: 'Walls', value: 'Tiles kept intact' },
      { label: 'Parts', value: 'Solid brass valves' },
    ],
  },
  {
    id: 'subterranean-drainage-build',
    number: '5',
    title: 'Soakaway & Outdoor Drainage',
    location: 'OGUN STATE',
    year: '2024',
    category: 'Drainage & Building',
    image: '/soakaways.webp',
    description:
      'Built a new soakaway and underground waste run sloped properly so rainwater and bathroom waste flow away smoothly with zero bad smells returning indoors.',
    client: 'Residential plot, Ogun State',
    scope: [
      'Outdoor storm and wastewater drainage trenches',
      'Deep water-seal traps to block sewer smells',
      'Inspection chambers built for easy future clearing',
      'Clean backfilling and tidy compound handover',
    ],
    metrics: [
      { label: 'Flow', value: 'Sloped properly' },
      { label: 'Odour', value: 'Deep-seal traps' },
      { label: 'Handover', value: 'Left clean & level' },
    ],
  },
  {
    id: 'commercial-hydronic-risers',
    number: '6',
    title: 'Apartment Block Supply Lines',
    location: 'ABUJA',
    year: '2023',
    category: 'Apartments & Commercial',
    image: '/industrial-plumbing.webp',
    description:
      'Installed main overhead water risers and floor shutoffs for a multi-storey building so every flat receives steady pressure and maintenance never disrupts the whole building.',
    client: 'Multi-unit residential block, Abuja',
    scope: [
      'Main water risers sized for every floor',
      'Individual shutoff valves per apartment',
      'Pumps and waste lines coordinated neatly',
      'Labelled pipe runs for facility caretakers',
    ],
    metrics: [
      { label: 'Building', value: 'Multi-storey' },
      { label: 'Control', value: 'Per-flat isolation' },
      { label: 'Access', value: 'Easy maintenance' },
    ],
  },
];
