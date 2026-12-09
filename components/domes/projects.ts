// Earth domes gallery (/domes). Every photograph is a real one with its
// source. `local` photos are openly licensed and stored in
// public/images/domes (resized and re-encoded only); the others are shown
// from their owner's own server, with a credit and a link to the page they
// come from. The full list is in docs/image-credits.md.

export interface DomePhoto {
  src: string;
  alt: string;
  w: number;
  h: number;
  credit: string;
  /** the photo's own page (Flickr, Commons) or the page it is shown on */
  creditUrl: string;
  /** set for openly licensed photographs */
  license?: string;
  position?: string;
}

export interface DomeProject {
  id: string;
  name: string;
  place: string;
  year?: string;
  by?: string;
  /** one plain sentence: what it is */
  line: string;
  href: string;
  hrefLabel: string;
  photos: DomePhoto[];
}

const CE = "https://calearth.org/blogs/superadobe-at-calearth";
const CDN = "https://calearth.org/cdn/shop/files";
const LP = "London Permaculture";
const NCSA = "CC BY-NC-SA 2.0";

const calearth = (file: string, alt: string, page: string, position?: string): DomePhoto => ({
  src: `${CDN}/${file}?width=1600`,
  alt,
  w: 900,
  h: 707,
  credit: "CalEarth",
  creditUrl: `${CE}/${page}`,
  position,
});

const flickr = (name: string, alt: string, credit: string, id: string, position?: string): DomePhoto => ({
  src: `/images/domes/${name}.webp`,
  alt,
  w: 1024,
  h: 768,
  credit,
  creditUrl: `https://www.flickr.com/photos/${id}`,
  license: NCSA,
  position,
});

/** CalEarth's own campus in Hesperia, groups and courtyards first. */
export const CAMPUS: DomeProject[] = [
  {
    id: "water-village",
    name: "Water Village",
    place: "CalEarth, Hesperia, California",
    line: "Small domes and vaults, each a little different, set around a shared paved court. Each can be built in about a day by five to seven people.",
    href: `${CE}/water-village`,
    hrefLabel: "Water Village at calearth.org",
    photos: [
      flickr("calearth-water-village-court", "Pointed vaults with white-rimmed arched openings curving around a paved court with a built-in bench", LP, "7371031@N08/2769165654"),
      calearth("Water_Village.png", "The Water Village domes lit from inside at dusk, around their court", "water-village"),
      flickr("calearth-water-village-vaults", "A row of small plastered vaults and domes stepping around the court, in tree shade", LP, "7371031@N08/2768310617"),
      calearth("Water_Village-4.png", "Domes and a curved sandbag wall meeting at the edge of the court", "water-village"),
    ],
  },
  {
    id: "fire-village",
    name: "Fire Village",
    place: "CalEarth, Hesperia, California",
    line: "A second group of small domes, built one at a time by workshop groups over three years, around a patterned brick court with a fire at the centre.",
    href: `${CE}/fire-village`,
    hrefLabel: "Fire Village at calearth.org",
    photos: [
      calearth("Fire_Village-4.png", "Four small domes, plastered in pale and red earth, facing a round court paved in brick patterns", "fire-village"),
      calearth("Fire_Village-2.png", "Looking down on the brick court, laid in rings and star shapes, with domes around it", "fire-village"),
      calearth("Fire_Village-3.png", "The village seen from a sunken seating circle, domes among young trees", "fire-village"),
    ],
  },
  {
    id: "rumi-dome",
    name: "Rumi Dome",
    place: "CalEarth, Hesperia, California",
    line: "The first structure on the site: a brick dome, open at the top, with bands of missing bricks that let light and views through all the way round.",
    href: `${CE}/rumi-dome`,
    hrefLabel: "Rumi Dome at calearth.org",
    photos: [
      calearth("Rumi_Dome.png", "The brick Rumi Dome from above, open at the crown, with patterned gaps in the brickwork", "rumi-dome"),
      calearth("Rumi_Dome-1.png", "Inside the dome: beams of sunlight through the gaps fall across the brick floor", "rumi-dome"),
      flickr("calearth-rumi-dome-oculus", "Looking up through the dome's open crown into tree branches and sky", LP, "7371031@N08/2769216292"),
      calearth("Rumi_Dome-7.png", "The curved inner wall with round windows, a ring of small arches at floor level and rows of light holes", "rumi-dome"),
    ],
  },
  {
    id: "earth-one",
    name: "Earth One",
    place: "CalEarth, Hesperia, California",
    year: "permitted 2007",
    line: "A three-bedroom house made of nine vaults side by side, permitted as a home by the City of Hesperia.",
    href: `${CE}/earth-one-vaulted-house`,
    hrefLabel: "Earth One at calearth.org",
    photos: [
      flickr("calearth-earth-one", "A long low house of joined vaults with a stone-studded tower in the middle and a Joshua tree in front", LP, "7371031@N08/2768391081"),
      calearth("Earth_One-3.png", "Inside: white vaults crossing over a dining table, a round skylight above", "earth-one-vaulted-house"),
      flickr("calearth-earth-one-niche", "A small pot standing in a pointed niche in a white plastered wall", LP, "7371031@N08/2768379257"),
    ],
  },
  {
    id: "triple-vault",
    name: "Triple Vault",
    place: "CalEarth, Hesperia, California",
    year: "early 1990s",
    line: "The first vaulted building on the site, sunk about a metre into the ground, with the first wind scoop built there.",
    href: `${CE}/triple-vault`,
    hrefLabel: "Triple Vault at calearth.org",
    photos: [
      flickr("calearth-triple-vault-side", "Two vaults studded with rounded earth balls, a pointed doorway, and a wind scoop rising behind", LP, "7371031@N08/2768364929"),
      calearth("Triple_Vault-2.png", "The vault's buttressed side with low arched openings and a glazed fan-shaped doorway", "triple-vault"),
      calearth("Triple_Vault.png", "Inside: steps down from a glazed arched doorway into a white vaulted room with pointed windows", "triple-vault"),
    ],
  },
  {
    id: "eco-dome",
    name: "Eco-Dome",
    place: "CalEarth, Hesperia, California",
    year: "1998",
    line: "One main dome with four smaller rounded rooms opening off it, about 37 square metres in all.",
    href: `${CE}/eco-dome`,
    hrefLabel: "Eco-Dome at calearth.org",
    photos: [
      calearth("Frame_6_9f91fc27-665e-4455-be78-1121af8f388e.png", "A cluster of rounded plastered forms with arched windows, joined around a central dome", "eco-dome"),
      calearth("Frame_4.png", "Inside the main dome: white walls, arched windows, a built-in seat and a round woven rug", "eco-dome"),
    ],
  },
  {
    id: "hesperia-lake",
    name: "Rumi Dome at Hesperia Lake",
    place: "Hesperia Lake Park, California",
    year: "mid-1990s",
    line: "A larger brick dome with two entrances and bands of coloured glazed brick, built for a museum and nature centre the city had planned.",
    href: `${CE}/hesperia-lake-rumi-dome`,
    hrefLabel: "Hesperia Lake Rumi Dome at calearth.org",
    photos: [
      calearth("Hesperia_Lake_Rumi_Dome.png", "A wide brick dome banded in red, cream and turquoise glazed brick, with round windows and a ring of arches at its base", "hesperia-lake-rumi-dome"),
      calearth("Hesperia_Lake_Rumi_Dome_r.png", "The same dome at night, its ring of low arches glowing", "hesperia-lake-rumi-dome"),
    ],
  },
];

CAMPUS.push({
  id: "around-the-campus",
  name: "Around the campus",
  place: "CalEarth, Hesperia, California",
  line: "The site has been built on since 1991, from one-person shelters to a full house. Some structures are finished and others are left as experiments.",
  href: CE,
  hrefLabel: "All the structures at calearth.org",
  photos: [
    flickr("calearth-wind-scoop-dome", "A plastered dome with a tall rounded wind scoop rising from it, small round windows along its side", LP, "7371031@N08/2769175234"),
    flickr("calearth-campus-arches", "Two free-standing brick arches in front of a small brick dome, a larger plastered dome and a stone-studded dome", "Earthworm", "20734950@N00/4695258620"),
  ],
});


export { WORLD } from "./world";
