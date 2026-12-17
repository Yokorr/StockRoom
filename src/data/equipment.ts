import type { Equipment } from '../models/equipment';
export const seed: Equipment[] = [
  {
    id: 'IT-041', name: 'ThinkPad P16 mobile workstation with dedicated graphics and USB-C docking kit',
    quantity: 3, categoryId: 'pc', available: true,
    description: 'For graphics labs and off-site workshops. Each case contains a 170 W adapter, dock, HDMI cable and spare Ethernet adapter. Return the complete kit to the locked cabinet on the second floor.',
  },
  { id: 'IT-053', name: 'Dell UltraSharp 27″', quantity: 8, categoryId: 'display',
    description: 'QHD monitors with adjustable stands.', available: true },
  { id: 'IT-062', name: 'MX Keys Mini', quantity: 4, categoryId: 'input',
    description: 'French layout. Awaiting replacement cables.', available: false },
  { id: 'IT-079', name: 'UniFi U6 Pro', quantity: 2, categoryId: 'net',
    description: 'Ceiling access points for lab B.', available: true },
  { id: 'IT-082', name: 'Jabra Evolve 40', quantity: 12, categoryId: 'extra',
    description: 'USB headsets for language labs.', available: true },
  { id: 'IT-104', name: 'Mac mini M2', quantity: 1, categoryId: 'pc',
    description: 'Reserved for the build station.', available: false },
];
