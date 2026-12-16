// All service copy lives here so the owner can edit it.
// Tiles and tips are placeholders written by the designer.
export interface Tile {
  title: string
  text: string
}

export interface Service {
  slug: string
  name: string
  formValue: string
  oneLiner: string
  chip: string
  image: string
  width: number
  height: number
  alt: string
  headline: string
  lead: string
  tiles: Tile[]
  tips: string[]
}

export const SERVICES: Service[] = [
  {
    slug: 'drywall',
    name: 'Drywall',
    formValue: 'Drywall',
    oneLiner: 'Hanging, patching, taping and finishing',
    chip: '#e4ddd0',
    image: '/images/drywall.jpg',
    width: 800,
    height: 534,
    alt: 'Room with taped and mudded drywall',
    headline: 'Renew, Restore, Elevate',
    lead: 'New board, repairs and finishing for walls and ceilings',
    tiles: [
      { title: 'Hanging', text: 'New drywall for walls and ceilings' },
      { title: 'Patching', text: 'Holes, cracks and damaged sections' },
      { title: 'Taping', text: 'Joints and corners taped and mudded' },
      { title: 'Finishing', text: 'Sanded and ready for primer' },
    ],
    tips: ['Photos of each wall or ceiling', 'Rough size of the area or hole', 'Whether you also want it painted'],
  },
  {
    slug: 'painting',
    name: 'Painting',
    formValue: 'Painting',
    oneLiner: 'Walls, ceilings and trim',
    chip: '#c4d9e4',
    image: '/images/painting.jpg',
    width: 800,
    height: 559,
    alt: 'Roller laying blue paint on a white wall',
    headline: 'Try the color, then book the painter',
    lead: 'Walls, ceilings and trim, inside your home',
    tiles: [
      { title: 'Walls', text: 'One accent wall or whole rooms' },
      { title: 'Ceilings', text: 'Fresh coats overhead' },
      { title: 'Trim', text: 'Doors, frames and baseboards' },
      { title: 'Preparation', text: 'Filling, sanding and covering first' },
    ],
    tips: ['Number of rooms and rough sizes', 'Colors you are considering', 'Photos of any stains or peeling'],
  },
  {
    slug: 'flooring',
    name: 'Flooring',
    formValue: 'Flooring',
    oneLiner: 'Installation and replacement',
    chip: '#dcc3a0',
    image: '/images/flooring.jpg',
    width: 800,
    height: 533,
    alt: 'Herringbone wood floor',
    headline: 'A new floor underfoot',
    lead: 'Installation and replacement, room by room',
    tiles: [
      { title: 'Removal', text: 'Lifting the old floor' },
      { title: 'Subfloor', text: 'Checking and leveling underneath' },
      { title: 'Installation', text: 'Laying your new flooring' },
      { title: 'Finishing', text: 'Baseboards and transitions' },
    ],
    tips: ['Room sizes', 'The flooring type you want, if you know', 'Photos of the current floor'],
  },
  {
    slug: 'bathroom',
    name: 'Bathroom renovation',
    formValue: 'Bathroom renovation',
    oneLiner: 'Tile, fixtures, vanities and tubs',
    chip: '#c9dcd8',
    image: '/images/bathroom.jpg',
    width: 800,
    height: 533,
    alt: 'Bathroom with marble shower, plant and round mirror',
    headline: 'A bathroom you enjoy using',
    lead: 'From a fixture swap to a full renovation',
    tiles: [
      { title: 'Tile', text: 'Floors, walls and shower surrounds' },
      { title: 'Fixtures', text: 'Toilets, taps and shower heads' },
      { title: 'Vanities', text: 'Cabinets, counters and mirrors' },
      { title: 'Tubs and showers', text: 'Replacement and conversion' },
    ],
    tips: ['Photos from the doorway and each wall', 'What stays and what goes', 'Any leaks or soft spots'],
  },
  {
    slug: 'full-home',
    name: 'Full home renovation',
    formValue: 'Full home renovation',
    oneLiner: 'Whole-home projects, room by room',
    chip: '#bccbb2',
    image: '/images/full-home.jpg',
    width: 800,
    height: 533,
    alt: 'Open living room and kitchen with wood floors',
    headline: 'Your whole home, planned room by room',
    lead: 'One request for the whole project',
    tiles: [
      { title: 'Walls and ceilings', text: 'Drywall and paint' },
      { title: 'Floors', text: 'Replacement throughout' },
      { title: 'Bathrooms', text: 'Tile, fixtures and vanities' },
      { title: 'Installs', text: 'TV mounting and furniture assembly' },
    ],
    tips: ['List of rooms and what each needs', 'When you would like to start', 'Whether you will be living there during work'],
  },
  {
    slug: 'tv-mounting',
    name: 'TV mounting',
    formValue: 'TV mounting',
    oneLiner: 'Secure wall mounting and setup',
    chip: '#c9cfda',
    image: '/images/tv-mounting.jpg',
    width: 800,
    height: 1200,
    alt: 'Television mounted on a marble wall',
    headline: 'Your TV, level and on the wall',
    lead: 'Secure wall mounting and setup',
    tiles: [
      { title: 'Mounting', text: 'Fixed to suit your wall type' },
      { title: 'Placement', text: 'Height and position agreed with you' },
      { title: 'Cables', text: 'Tidied around the screen' },
      { title: 'Setup', text: 'Screen connected and checked' },
    ],
    tips: ['TV size and model', 'Wall type, if you know it', 'Whether you already have a bracket'],
  },
  {
    slug: 'furniture',
    name: 'Furniture assembly',
    formValue: 'Furniture assembly and installation',
    oneLiner: 'Assembly and installation',
    chip: '#ecd99c',
    image: '/images/furniture.jpg',
    width: 800,
    height: 450,
    alt: 'Hand fixing a bracket with a screwdriver',
    headline: 'Flat pack to finished',
    lead: 'Assembly and installation for home furniture',
    tiles: [
      { title: 'Beds and wardrobes', text: 'Frames, doors and drawers' },
      { title: 'Tables and desks', text: 'Assembled and leveled' },
      { title: 'Shelving', text: 'Fitted and fixed to the wall' },
      { title: 'Installation', text: 'Placed where you want it' },
    ],
    tips: ['Product links or photos of the boxes', 'How many pieces', 'Anything that must be fixed to a wall'],
  },
  {
    slug: 'emergency',
    name: 'Damage restoration',
    formValue: 'Emergency damage restoration',
    oneLiner: 'Emergency restoration and reconstruction',
    chip: '#dcb49b',
    image: '/images/emergency.jpg',
    width: 800,
    height: 600,
    alt: 'Ceiling with fallen plaster and exposed lath',
    headline: 'Water, fire or storm damage at home',
    lead: 'Emergency property damage restoration and reconstruction',
    tiles: [
      { title: 'Assessment', text: 'Looking at what was damaged' },
      { title: 'Removal', text: 'Taking out ruined material' },
      { title: 'Drying and cleanup', text: 'Making the space ready to rebuild' },
      { title: 'Reconstruction', text: 'Drywall, floors and paint' },
    ],
    tips: ['Photos of the damage', 'What happened and when', 'Whether water or power is off'],
  },
  {
    slug: 'general-handyman',
    name: 'General Handyman',
    formValue: 'General Handyman',
    oneLiner: 'Small repairs, maintenance and installations',
    chip: '#e8dfd2',
    image: '/images/furniture.jpg',
    width: 800,
    height: 450,
    alt: 'Hand holding a screwdriver during a home installation',
    headline: 'The small jobs around your home, handled',
    lead: 'Reliable repairs, maintenance and installations',
    tiles: [
      { title: 'Repairs', text: 'Fixing everyday wear and minor damage' },
      { title: 'Installations', text: 'Fixtures, shelving and home accessories' },
      { title: 'Assembly', text: 'Furniture and equipment assembled securely' },
      { title: 'Maintenance', text: 'Small upkeep tasks around the home' },
    ],
    tips: ['A short list of jobs you need done', 'Photos of the items or areas involved', 'Whether you have any materials already'],
  },
]

export const SAFETY_STEPS = [
  'If anyone is in danger, there is a fire or you smell gas, leave and call emergency services',
  'Turn off water or power only if you can reach the controls safely',
  'Stay out from under sagging ceilings',
  'Take photos of the damage for your records and your insurer',
]

export const getService = (slug: string | undefined) => SERVICES.find((s) => s.slug === slug)
