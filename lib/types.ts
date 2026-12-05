// Shared TypeScript shapes for everything the pages display

export type Rank = "S" | "A" | "B" | "C";

export type Creature = {
  slug: string; // used in /creatures/[slug]
  name: string;
  rank: Rank;
  origin: string; // habitat / region
  description: string;
  image?: string; 
};

export type BountyStatus = "Active" | "Closed";

export type Bounty = {
  id: number;
  creatureSlug: string;
  task: string;
  reward: number;
  status: BountyStatus;
};

export type Hunter = {
  rank: number;
  name: string;
  guildClass: `${Rank}-Class`;
  hunts: number;
  rewards: number;
};

export type HuntLog = {
  date: string; // ISO yyyy-mm-dd
  creatureSlug: string;
  bounty: string;
  status: "Approved" | "Pending" | "Rejected";
};

export type Achievement = {
  title: string;
  detail: string;
  icon: "heart" | "star";
};
