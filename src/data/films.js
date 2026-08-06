// Film series data — edit this file to update the schedule and notes.

export const films = [
  {
    id: 1,
    title: "Unzipped",
    year: 1995,
    director: "Douglas Keeve",
    type: "Documentary",
    date: "2026-08-12",
    status: "upcoming", // upcoming | watched
    description:
      "An intimate look at Isaac Mizrahi's creative process leading up to his Fall 1994 collection.",
    tags: ["documentary", "behind-the-scenes", "90s", "NYC"],
    notes: null,
  },
  {
    id: 2,
    title: "Dior and I",
    year: 2014,
    director: "Frédéric Tcheng",
    type: "Documentary",
    date: "2026-08-19",
    status: "upcoming",
    description:
      "Raf Simons's first haute couture collection for Christian Dior, made in just eight weeks.",
    tags: ["documentary", "haute-couture", "Paris", "Dior"],
    notes: null,
  },
  {
    id: 3,
    title: "The September Issue",
    year: 2009,
    director: "R.J. Cutler",
    type: "Documentary",
    date: "2026-08-26",
    status: "upcoming",
    description:
      "Inside the making of Vogue's legendary September 2007 issue with Anna Wintour and Grace Coddington.",
    tags: ["documentary", "editorial", "Vogue", "power"],
    notes: null,
  },
];

export const statusLabel = {
  upcoming: "Upcoming",
  watched: "Watched",
};
