// Sample catalogue for the /store demo. Nothing here is for sale: the prices
// are placeholders and the balance exists only in the browser tab.

export type StoreKind = 'look' | 'scene' | 'companion' | 'emblem';

export type StoreItem = {
  id: string;
  kind: StoreKind;
  name: string;
  desc: string;
  price: number;
  image: string;
  width: number;
  height: number;
};

export const DEMO_BALANCE = 1000;

export const STORE_KINDS: { id: StoreKind; label: string }[] = [
  { id: 'look', label: 'Hero looks' },
  { id: 'scene', label: 'Arenas' },
  { id: 'companion', label: 'Companions' },
  { id: 'emblem', label: 'Emblems' },
];

const item = (kind: StoreKind, slug: string, name: string, desc: string, price: number, width: number, height: number): StoreItem => ({
  id: `${kind}-${slug}`, kind, name, desc, price, width, height, image: `/store/${kind}-${slug}.webp`,
});

export const STORE_ITEMS: StoreItem[] = [
  item('look', 'starweaver', 'Starweaver', 'A night-sky coat and a ring of forged starlight.', 240, 781, 1000),
  item('look', 'tidecaller', 'Tidecaller', 'Silver plate with a wave that follows every step.', 280, 900, 859),
  item('look', 'duneblade', 'Duneblade', 'Twin curved blades wrapped in desert linen.', 240, 900, 978),
  item('look', 'sandkeeper', 'Sandkeeper', 'Golden robes that carry their own hourglass.', 260, 900, 921),
  item('scene', 'starfall', 'Starfall', 'Fight on a floating deck under a meteor shower.', 180, 1100, 1948),
  item('scene', 'sunken-court', 'Sunken Court', 'A drowned temple lit by drifting jellyfish.', 180, 1100, 1948),
  item('scene', 'obsidian-dunes', 'Obsidian Dunes', 'Black glass paving between old obelisks.', 160, 1100, 1948),
  item('scene', 'void-gate', 'Void Gate', 'The last platform before a collapsing star.', 220, 1100, 1948),
  item('companion', 'sphinx', 'Brass Sphinx', 'Walks beside your team. Offers no riddles.', 140, 520, 503),
  item('companion', 'reefclaw', 'Reefclaw', 'An armoured crab with a coral garden on its back.', 120, 520, 370),
  item('companion', 'copperhorn', 'Copperhorn', 'A patient beetle in hammered copper.', 120, 520, 312),
  item('emblem', 'amethyst', 'Amethyst Archive', 'A hollow planet full of books, for your profile.', 60, 520, 503),
  item('emblem', 'aurora', 'Aurora World', 'Frozen seas and a green polar light.', 60, 520, 514),
  item('emblem', 'gilded-moon', 'Gilded Moon', 'A small golden moon with deep craters.', 80, 520, 516),
  item('emblem', 'worldtree', 'Worldtree', 'One white tree that covers a whole world.', 80, 520, 514),
];
