// Moodboard image data — organized by category.
// To replace a placeholder: swap the `src` string for a local path (/moodboard/filename.jpg)
// or an absolute URL. The layout and rotation are preserved automatically.
//
// Current designer: Mugler (placeholder images from picsum.photos)

const IMG = (seed, w, h) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const moodboardMeta = {
  designer: "Mugler",
  note: "Placeholder images — replace src values with real references as you go.",
};

export const moodboardSections = [
  {
    id: "clothing",
    number: "01",
    label: "Clothing",
    subtitle: "Silhouettes, looks, and key garments",
    items: [
      { src: IMG("mug-c1", 340, 520), alt: "Look 1", w: 340, rotate: -5,  nudge: 0   },
      { src: IMG("mug-c2", 290, 440), alt: "Look 2", w: 290, rotate:  3,  nudge: 40  },
      { src: IMG("mug-c3", 380, 580), alt: "Look 3", w: 380, rotate: -2,  nudge: -20 },
      { src: IMG("mug-c4", 260, 400), alt: "Look 4", w: 260, rotate:  7,  nudge: 60  },
      { src: IMG("mug-c5", 360, 540), alt: "Look 5", w: 360, rotate: -4,  nudge: 10  },
      { src: IMG("mug-c6", 310, 470), alt: "Look 6", w: 310, rotate:  2,  nudge: -30 },
      { src: IMG("mug-c7", 280, 420), alt: "Look 7", w: 280, rotate: -6,  nudge: 50  },
    ],
  },
  {
    id: "shoes",
    number: "02",
    label: "Shoes & Accessories",
    subtitle: "Footwear, bags, jewelry, and hardware",
    items: [
      { src: IMG("mug-s1", 380, 280), alt: "Shoe 1",      w: 380, rotate:  4,  nudge: 0   },
      { src: IMG("mug-s2", 300, 420), alt: "Shoe 2",      w: 300, rotate: -5,  nudge: 30  },
      { src: IMG("mug-s3", 340, 340), alt: "Accessory 1", w: 340, rotate:  6,  nudge: -10 },
      { src: IMG("mug-s4", 260, 380), alt: "Shoe 3",      w: 260, rotate: -3,  nudge: 50  },
      { src: IMG("mug-s5", 420, 300), alt: "Accessory 2", w: 420, rotate:  2,  nudge: 20  },
      { src: IMG("mug-s6", 290, 350), alt: "Shoe 4",      w: 290, rotate: -7,  nudge: -20 },
    ],
  },
  {
    id: "hair-makeup",
    number: "03",
    label: "Hair & Makeup",
    subtitle: "Runway beauty, styling, and face",
    items: [
      { src: IMG("mug-h1", 340, 460), alt: "Hair 1",   w: 340, rotate: -3,  nudge: 0   },
      { src: IMG("mug-h2", 380, 380), alt: "Makeup 1", w: 380, rotate:  5,  nudge: 30  },
      { src: IMG("mug-h3", 300, 440), alt: "Hair 2",   w: 300, rotate: -7,  nudge: -20 },
      { src: IMG("mug-h4", 360, 500), alt: "Beauty 1", w: 360, rotate:  2,  nudge: 50  },
      { src: IMG("mug-h5", 280, 360), alt: "Makeup 2", w: 280, rotate: -4,  nudge: 10  },
    ],
  },
  {
    id: "cultural-references",
    number: "04",
    label: "Cultural References",
    subtitle: "Art, film, music, architecture, and subcultures",
    items: [
      { src: IMG("mug-r1", 460, 320), alt: "Reference 1", w: 460, rotate:  3,  nudge: 0   },
      { src: IMG("mug-r2", 340, 480), alt: "Reference 2", w: 340, rotate: -4,  nudge: 40  },
      { src: IMG("mug-r3", 400, 300), alt: "Reference 3", w: 400, rotate:  6,  nudge: -10 },
      { src: IMG("mug-r4", 320, 440), alt: "Reference 4", w: 320, rotate: -2,  nudge: 20  },
      { src: IMG("mug-r5", 480, 360), alt: "Reference 5", w: 480, rotate:  5,  nudge: -30 },
      { src: IMG("mug-r6", 300, 380), alt: "Reference 6", w: 300, rotate: -6,  nudge: 50  },
    ],
  },
  {
    id: "details",
    number: "05",
    label: "Details",
    subtitle: "Fabrics, textures, hardware, and construction",
    items: [
      { src: IMG("mug-d1", 320, 320), alt: "Detail 1", w: 320, rotate: -6,  nudge: 0   },
      { src: IMG("mug-d2", 280, 360), alt: "Texture 1", w: 280, rotate:  4,  nudge: 30  },
      { src: IMG("mug-d3", 400, 280), alt: "Fabric 1",  w: 400, rotate: -2,  nudge: -15 },
      { src: IMG("mug-d4", 300, 400), alt: "Detail 2",  w: 300, rotate:  7,  nudge: 40  },
      { src: IMG("mug-d5", 360, 260), alt: "Texture 2", w: 360, rotate: -3,  nudge: 10  },
    ],
  },
];
