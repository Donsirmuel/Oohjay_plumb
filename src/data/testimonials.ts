import { Testimonial, ProcessStep } from '../types';

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    quote:
      'We used to deal with weak showers and noisy pumps shaking the walls. OOH JAY came in, sorted out the pump setup and water treatment cleanly, and water has been running steadily across all four houses ever since.',
    author: 'Chief Olumide Adeleke',
    role: 'Homeowner',
    organization: 'Admiralty Crest Residences',
    location: 'Lekki Phase 1, Lagos',
  },
  {
    id: 'test-2',
    quote:
      'Whenever we hand them an architectural drawing, we don’t have to worry about crooked mixers or messy pipe chases. Every shower fitting and floor drain lands exactly where it is meant to go.',
    author: 'Arc. Chioma Nwosu',
    role: 'Principal Architect',
    organization: 'Studio Form & Space',
    location: 'Victoria Island, Lagos',
  },
  {
    id: 'test-3',
    quote:
      'Having one reliable team handle both the concrete work and the hidden plumbing saved us so much stress on site. Our house was finished solidly and we haven’t had a single leak since moving in.',
    author: 'Engr. Babatunde Alabi',
    role: 'Homeowner',
    organization: 'Apex Urban Developments',
    location: 'Ikoyi, Lagos',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: 'First',
    title: 'We listen to what you need',
    duration: 'Initial chat',
    description:
      'Tell us about the leak, the bathroom you want redone, or the house you are building. Send photos or a quick video on WhatsApp if you have them, so we can understand the job clearly.',
    deliverables: [
      'A straight, honest conversation about your options',
      'Clear look at your site plans or photos',
      'Realistic idea of timelines and next steps',
    ],
    image: '/plumber-working-in-kitchen.webp',
    imageCaption: 'Checking existing supply lines carefully before giving any quote',
  },
  {
    number: 'Second',
    title: 'We inspect and give a written price',
    duration: 'Site check & quote',
    description:
      'We visit the property if needed, check water sources and pipe routes, and hand you a clear written quotation separating labour from materials so nothing feels hidden.',
    deliverables: [
      'Site check and water pressure assessment',
      'Simple pipe routing plan that makes sense',
      'Written materials list and labour cost upfront',
    ],
    image: '/industrial-plumbing.webp',
    imageCaption: 'Mapping out pipe routes and shutoffs cleanly before installation begins',
  },
  {
    number: 'Third',
    title: 'We do the work neatly',
    duration: 'On site',
    description:
      'Our own trained plumbers handle the job carefully—fitting solid valves and rated pipes, protecting your floors, and sending regular WhatsApp photos and videos if you are away.',
    deliverables: [
      'Neat water supply and drainage installation',
      'Clean work areas with floor coverings down',
      'Photo and video updates sent to your phone',
    ],
    image: '/plumber-laying-pipes.webp',
    imageCaption: 'Laying straight, well-supported pipes before walls are sealed',
  },
  {
    number: 'Fourth',
    title: 'We test everything and leave it clean',
    duration: 'Handover',
    description:
      'Before any tiler closes a wall or we pack our bag, we run water through every line under pump pressure, check every joint for drips, and sweep and mop the room clean.',
    deliverables: [
      'Full water pressure test before tiling starts',
      'Taps, showers, heaters, and pumps checked with you',
      'Clean bathroom or site handover and continued support',
    ],
    image: '/leak-tester.jpg',
    imageCaption: 'Checking water pressure with gauges to make sure every joint holds tight',
  },
];
