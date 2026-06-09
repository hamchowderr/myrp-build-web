// Curated stock imagery (Unsplash) for the "Los Santos After Dark" look.
// All IDs verified to resolve. Photos are neon night-city / car shots — they
// evoke the GTA-roleplay mood without using any actual GTA/Rockstar artwork.
const U = (id: string, w = 1600, q = 80) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const heroImage = {
  src: U("photo-1535391879778-3bae11d29a24", 2400),
  alt: "A downtown city skyline glowing teal and red after dark",
};

export interface ShowcaseShot {
  src: string;
  alt: string;
  caption: string;
  tag: string;
}

export const showcase: ShowcaseShot[] = [
  {
    src: U("photo-1600998837340-4887228e311f", 1200),
    alt: "A car cruising a quiet neon-lit street at night",
    caption: "Open the city's car dealership and let players buy rides.",
    tag: "Vehicles",
  },
  {
    src: U("photo-1608690158878-1a96b29b455b", 1200),
    alt: "A rain-soaked downtown street washed in pink and purple light",
    caption: "Run a 24/7 store, a bar, or a pawn shop on Main Street.",
    tag: "Businesses",
  },
  {
    src: U("photo-1551726742-e7fef3db157e", 1200),
    alt: "A bright neon city square lit up at night",
    caption: "Spin up jobs — police, EMS, taxi — with a few words.",
    tag: "Jobs",
  },
  {
    src: U("photo-1542416409-400da26855b5", 1200),
    alt: "Traffic moving down a purple-lit city avenue at night",
    caption: "Add garages, gangs, and turf to make the streets feel alive.",
    tag: "Street life",
  },
];
