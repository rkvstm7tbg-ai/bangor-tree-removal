export type SitePhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  credit: string;
  creditUrl: string;
  license: string;
};

export const photos = {
  autumnBirches: {
    src: "/images/maine-autumn-birches-acadia.jpg",
    alt: "Golden birch trees turning yellow in autumn below a granite cliff in Acadia National Park, Maine",
    width: 2000,
    height: 1333,
    caption: "Autumn birches, Acadia National Park",
    credit: "Tim Sackton",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Birches_in_Autumn.jpg",
    license: "CC BY-SA 2.0",
  },
  graftonBirches: {
    src: "/images/maine-birches-grafton-notch.jpg",
    alt: "Tall birches and maples in gold and orange fall color lining the road through Grafton Notch State Park, Maine",
    width: 2000,
    height: 980,
    caption: "Fall birches, Grafton Notch State Park",
    credit: "ChrisDag",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Grafton_Notch_State_Park.jpg",
    license: "CC BY 2.0",
  },
  acadiaLakeshore: {
    src: "/images/maine-fall-colors-acadia-lakeshore.jpg",
    alt: "Tall pines and an orange maple beside red autumn shrubs on a lakeshore in Acadia National Park, Maine",
    width: 1600,
    height: 1200,
    caption: "Fall color along an Acadia lakeshore",
    credit: "National Park Service",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:Fall_Colors_at_Acadia_National_Park_(5915f412-1dd8-b71b-0ba1-c782a1788931).JPG",
    license: "Public domain",
  },
  marshIsland: {
    src: "/images/maine-fall-colors-marsh-island-old-town.jpg",
    alt: "Red and orange fall maples and evergreens reflected in a pond on Marsh Island in Old Town, Maine",
    width: 1600,
    height: 1200,
    caption: "Fall colors on Marsh Island, Old Town",
    credit: "Fredlyfish4",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Fall_Colors_on_Marsh_Island.JPG",
    license: "CC BY-SA 3.0",
  },
  sunlitWoods: {
    src: "/images/maine-sunlit-woods-fall-creek.jpg",
    alt: "Morning sunlight filtering through yellow and green trees along a rocky creek in the Maine woods at peak fall color",
    width: 1600,
    height: 1067,
    caption: "Sunlit Maine woods at peak fall color",
    credit: "John D.",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:Morning_creek_in_Maine_at_the_peak_of_fall_colors.jpg",
    license: "CC BY 4.0",
  },
  whitePineCoast: {
    src: "/images/maine-white-pine-acadia-coast.jpg",
    alt: "An eastern white pine overlooking the islands and blue water of the Maine coast in Acadia National Park",
    width: 1600,
    height: 1175,
    caption: "White pine on the Acadia coast",
    credit: "Harvey Barrison",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Pinus_strobus_Acadia_0352.jpg",
    license: "CC BY-SA 2.0",
  },
} satisfies Record<string, SitePhoto>;
