export const products = [
  {
    slug: "roller",
    name: "Roller Shades",
    first: 7,
    summary: "Soften glare while keeping your space bright.",
    description:
      "One continuous panel rolls neatly above the glass. Choose a light-filtering weave for a bright kitchen or a denser fabric for a street-facing room.",
    detail:
      "Consider the direction your windows face and how much of the view you want to keep. We’ll help you compare fabrics in your own light.",
    scenes: [
      "Living room",
      "Kitchen window",
      "Light filtering",
      "Roller detail",
    ],
  },
  {
    slug: "zebra",
    name: "Zebra Blinds",
    first: 11,
    summary: "Adjust daylight and privacy with layered bands.",
    description:
      "Two layers of sheer and opaque stripes slide past each other. Line up the sheer bands for a view or overlap them for more privacy.",
    detail:
      "A versatile option for living rooms and home offices where light changes through the day. For a darker bedroom, explore blackout shades.",
    scenes: ["Living room", "Open bands", "Closed bands", "Layered fabric"],
  },
  {
    slug: "blackout",
    name: "Blackout Shades",
    first: 15,
    summary: "Make bedrooms darker for a better rest.",
    description:
      "Opaque fabric blocks light through the shade, helping you settle in for a daytime nap or sleep past sunrise.",
    detail:
      "Light can still enter around the edges. We check the frame and mounting position with you to find the best coverage for your room.",
    scenes: ["Bedroom", "Shade raised", "Shade lowered", "Edge detail"],
  },
  {
    slug: "motorized",
    name: "Motorized Shades",
    first: 19,
    summary: "Control tall or hard-to-reach shades with ease.",
    description:
      "Operate your shades from across the room. Motorized options are especially useful for high windows and wide banks of glass.",
    detail:
      "Tell us how many windows you want to control together. We’ll check power options, remote controls and compatibility with your selected fabric.",
    scenes: [
      "Tall windows",
      "Remote control",
      "System detail",
      "Individual control",
    ],
  },
];
export const options = ["Not sure yet", ...products.map((p) => p.name)];
