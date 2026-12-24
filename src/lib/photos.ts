export type SitePhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  /** External photo credit. Leave unset for custom photos owned by the site. */
  credit?: string;
  creditUrl?: string;
  license?: string;
};

export const photos = {
  autumnBirches: {
    src: "/images/hazardous-dead-tree-leaning-home.jpg",
    alt: "A tree worker in a hard hat and harness looking up at a large dead tree with peeling, cavity-filled bark leaning toward a white colonial house",
    width: 1600,
    height: 1067,
    caption: "Hazardous dead tree leaning toward a home",
  },
  graftonBirches: {
    src: "/images/tree-surgeon-trimming-canopy.jpg",
    alt: "A tree surgeon in an orange helmet and climbing harness working high in the bare branches of a large tree against a blue, cloudy sky",
    width: 1600,
    height: 1067,
    caption: "Tree surgeon trimming high in the canopy",
    credit: "Bryan Ledgard, \"Ben Salter, tree surgeon (11083310774)\"",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Ben_Salter,_tree_surgeon_(11083310774).jpg",
    license: "CC BY 2.0",
  },
  acadiaLakeshore: {
    src: "/images/arborist-dismantling-pine.jpg",
    alt: "An arborist in a red helmet standing on the cut limbs of a leaning pine, holding red rigging ropes while dismantling the tree",
    width: 1600,
    height: 1067,
    caption: "Arborist dismantling a pine with rigging ropes",
    credit: "TS Eriksson, \"Arborist4 1024w\"",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Arborist4_1024w.jpg",
    license: "CC BY 3.0",
  },
  marshIsland: {
    src: "/images/stump-grinding-yard.jpg",
    alt: "A worker in a hard hat and high-visibility vest grinding a large tree stump with a stump grinder, sending chips flying, in front of a white farmhouse",
    width: 1600,
    height: 1067,
    caption: "Stump grinding in a residential yard",
  },
  sunlitWoods: {
    src: "/images/lot-clearing-track-loader.jpg",
    alt: "A compact track loader clearing brush on a wooded lot beside a pile of cut logs, with evergreen forest and houses in the background",
    width: 1600,
    height: 1067,
    caption: "Lot clearing with a compact track loader",
  },
  whitePineCoast: {
    src: "/images/storm-cleanup-fallen-tree.jpg",
    alt: "Two tree workers in high-visibility jackets and helmets cutting up a snow-covered fallen tree with a chainsaw in front of a white house after a winter storm",
    width: 1600,
    height: 1067,
    caption: "Storm cleanup of a snow-laden fallen tree",
  },
} satisfies Record<string, SitePhoto>;
