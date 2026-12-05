// Mock data for the whole site

import type {
  Achievement,
  Bounty,
  Creature,
  Hunter,
  HuntLog,
} from "./types";

export const creatures: Creature[] = [
  {
    slug: "starlight-peryton",
    name: "Starlight Peryton",
    rank: "S",
    origin: "Whispering Alpine Meadows",
    description:
      "A winged deer whose antlers glow at twilight. Shy around crowds; best observed from a distance.",
    image: "/images/creatures/starlight-peryton.png",
  },
  {
    slug: "sugarplum-kelpie",
    name: "Sugarplum Kelpie",
    rank: "A",
    origin: "Misty Lochs",
    description:
      "A water horse that leaves iridescent, sugar-crystal hoofprints along the shore before dawn.",
    image: "/images/creatures/sugarplum-kelpie.png",
  },
  {
    slug: "cloudberry-griffin",
    name: "Cloudberry Griffin",
    rank: "A",
    origin: "Pastel Peaks",
    description:
      "Nests high in the Pastel Peaks and lines its nest with cloudberries and soft down.",
    image: "/images/creatures/cloudberry-griffin.png",
  },
  {
    slug: "strawberry-kitsune",
    name: "Strawberry Kitsune",
    rank: "B",
    origin: "Blossom Shrine",
    description:
      "A playful fox spirit drawn to sweet offerings. Fox-fire sightings are common at dusk.",
    image: "/images/creatures/strawberry-kitsune.png",
  },
  {
    slug: "lemon-chiffon-moth",
    name: "Lemon Chiffon Moth",
    rank: "B",
    origin: "Sunbeam Orchard",
    description:
      "A large, gentle moth with powdery yellow wings that smell faintly of lemon cake.",
    image: "/images/creatures/lemon-chiffon-moth.png",
  },
  {
    slug: "dewdrop-sprite",
    name: "Dewdrop Sprite",
    rank: "C",
    origin: "Clover Glade",
    description:
      "Tiny sprites that carry lanterns of morning dew. Easy to spot, hard to photograph.",
    image: "/images/creatures/dewdrop-sprite.png",
  },
  {
    slug: "marshmallow-yeti",
    name: "Marshmallow Yeti",
    rank: "A",
    origin: "Pastel Peaks",
    description: "Soft, enormous and very polite. Leaves sticky pawprints in fresh snow.",
  },
  {
    slug: "honeydew-hippogriff",
    name: "Honeydew Hippogriff",
    rank: "B",
    origin: "Sunbeam Orchard",
    description: "Grazes orchard rows at noon and naps in the shade of melon vines.",
  },
  {
    slug: "peppermint-wisp",
    name: "Peppermint Wisp",
    rank: "C",
    origin: "Misty Lochs",
    description: "A cool, minty glow that drifts over the water on foggy evenings.",
  },
  {
    slug: "rosewater-phoenix",
    name: "Rosewater Phoenix",
    rank: "S",
    origin: "Blossom Shrine",
    description: "Reborn every spring in a burst of rose petals. Sightings are once-a-season events.",
  },
  {
    slug: "mochi-tanuki",
    name: "Mochi Tanuki",
    rank: "C",
    origin: "Clover Glade",
    description: "Round, bouncy and fond of rice cakes. Often mistaken for a large dumpling.",
  },
  {
    slug: "lavender-basilisk",
    name: "Lavender Basilisk",
    rank: "A",
    origin: "Whispering Alpine Meadows",
    description: "Its gaze makes you sleepy rather than stone. Bring a friend to keep watch.",
  },
];

const uniqueRegions = new Set(creatures.map((creature) => creature.origin));
export const regions = Array.from(uniqueRegions).sort();

export function getCreature(slug: string) {
  return creatures.find((c) => c.slug === slug);
}

export const bounties: Bounty[] = [
  {
    id: 1,
    creatureSlug: "starlight-peryton",
    task: "Document twilight antler glow without disturbing herd.",
    reward: 4500,
    status: "Active",
  },
  {
    id: 2,
    creatureSlug: "sugarplum-kelpie",
    task: "Collect 3 iridescent sugar-crystal hoofprint samples before dawn.",
    reward: 2400,
    status: "Active",
  },
  {
    id: 3,
    creatureSlug: "strawberry-kitsune",
    task: "Leave a sweet mochi offering and record fox-fire sightings.",
    reward: 1250,
    status: "Active",
  },
  {
    id: 4,
    creatureSlug: "cloudberry-griffin",
    task: "Survey nesting sites across the Pastel Peaks.",
    reward: 2100,
    status: "Active",
  },
  {
    id: 5,
    creatureSlug: "lemon-chiffon-moth",
    task: "Photograph a full wingspan under orchard lanterns.",
    reward: 1100,
    status: "Active",
  },
  {
    id: 6,
    creatureSlug: "dewdrop-sprite",
    task: "Log lantern patterns for three consecutive mornings.",
    reward: 600,
    status: "Active",
  },
  {
    id: 7,
    creatureSlug: "rosewater-phoenix",
    task: "Capture the spring rebirth from a safe distance.",
    reward: 5200,
    status: "Active",
  },
  {
    id: 8,
    creatureSlug: "marshmallow-yeti",
    task: "Cast a pawprint in fresh snow.",
    reward: 1900,
    status: "Active",
  },
];

export const activeBountyCount = 18; // shown in the header pill

export const hunters: Hunter[] = [
  { rank: 1, name: "MochiClover", guildClass: "S-Class", hunts: 42, rewards: 14850 },
  { rank: 2, name: "BerryBreeze", guildClass: "S-Class", hunts: 38, rewards: 12400 },
  { rank: 3, name: "RibbonDew", guildClass: "A-Class", hunts: 31, rewards: 9920 },
  { rank: 4, name: "HoneyPuff", guildClass: "A-Class", hunts: 27, rewards: 8150 },
  { rank: 5, name: "LemonSpark", guildClass: "B-Class", hunts: 21, rewards: 6340 },
  { rank: 6, name: "PeachPetal", guildClass: "B-Class", hunts: 18, rewards: 5100 },
];

// The logged-in hunter (hard-coded until auth exists)
export const currentHunter = {
  name: "MochiClover",
  title: "S-Class Hunter",
  balance: 14850,
  hunts: 42,
  memberSince: "Spring 2025",
  preferredRegion: "Whispering Alpine Meadows",
  avatar: "/images/avatar.png",
  highestRanked: "S-Rank Peryton",
};

export const achievements: Achievement[] = [
  { title: "Rainbow Tracker", detail: "Completed 25 verified creature sightings", icon: "heart" },
  { title: "Starlight Witness", detail: "Photographed an S-Rank Starlight Peryton", icon: "star" },
];

export const recentHunts: HuntLog[] = [
  { date: "2026-12-01", creatureSlug: "starlight-peryton", bounty: "Twilight Antler Photo", status: "Approved" },
  { date: "2026-11-28", creatureSlug: "cloudberry-griffin", bounty: "Pastel Peaks Nest Survey", status: "Approved" },
  { date: "2026-11-24", creatureSlug: "dewdrop-sprite", bounty: "Clover Glade Lantern Log", status: "Approved" },
];

export const notices = {
  default:
    "Dec 2, 2026 — Starlight Peryton tracks spotted near Whispering Alpine Meadows! Double Raindrop rewards active this week.",
  bounties:
    "Remember to attach clear field photos when submitting proof for S-Rank bounties!",
};
