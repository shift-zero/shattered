const orders = [
  {
    name: "Windrunners",
    order: "Third",
    spren: "Honorspren",
    surges: ["Adhesion", "Gravitation"],
    ideals: [
      "Life before death. Strength before weakness. Journey before destination.",
      "I will protect those who cannot protect themselves.",
      "I will protect even those I hate, so long as it is right.",
      "I accept that there will be those I cannot protect.",
      "I will protect myself, so that I may continue to protect others."
    ],
    herald: "Jezrien",
    description: "The knights of the Third Order, the Windrunners, are the protectors of the common man. They fly through the air on the winds of passion and live by a code of honor that binds them to protect even their enemies.",
    color: "Blue"
  },
  {
    name: "Skybreakers",
    order: "Fifth",
    spren: "Highspren",
    surges: ["Gravitation", "Division"],
    ideals: [
      "Life before death. Strength before weakness. Journey before destination.",
      "I will put the law before all else.",
      "I will seek justice, not revenge.",
      "I will serve the law, even when I disagree with it.",
      "I will be the law."
    ],
    herald: "Nale",
    description: "The Fifth Order, the Skybreakers, dedicate themselves to law and justice above all other things. They do not bend their principles for anyone, not even themselves.",
    color: "Grey"
  },
  {
    name: "Dustbringers",
    order: "Sixth",
    spren: "Ashspren",
    surges: ["Division", "Abrasion"],
    ideals: [
      "Life before death. Strength before weakness. Journey before destination.",
      "I will seek self-mastery above all else.",
      "I will not fear failure, for it is the path to growth.",
      "I will master destruction before I wield it."
    ],
    herald: "Chana",
    description: "The Dustbringers, the Sixth Order, seek mastery over themselves before mastery over anything else. Their destructive surges require immense discipline and control.",
    color: "Orange-red"
  },
  {
    name: "Edgedancers",
    order: "Seventh",
    spren: "Cultivationspren",
    surges: ["Abrasion", "Progression"],
    ideals: [
      "Life before death. Strength before weakness. Journey before destination.",
      "I will remember those who have been forgotten.",
      "I will listen to those who have been ignored.",
      "I will remember that the small acts of kindness matter more than grand gestures."
    ],
    herald: "Vedel",
    description: "The Edgedancers, the Seventh Order, move with impossible grace and remember those the world has forgotten. They are the healers and listeners, the ones who tend to the wounds no one else sees.",
    color: "Pale green"
  },
  {
    name: "Truthwatchers",
    order: "Eighth",
    spren: "Mistspren",
    surges: ["Progression", "Illumination"],
    ideals: [
      "Life before death. Strength before weakness. Journey before destination.",
      "I will seek truth, even when it is painful.",
      "I will share my discoveries for the betterment of all."
    ],
    herald: "Battar",
    description: "The Truthwatchers of the Eighth Order are searchers for truth in all its forms. They heal both body and spirit, and illuminate the darkness of ignorance with the light of understanding.",
    color: "Pale violet"
  },
  {
    name: "Lightweavers",
    order: "Ninth (formerly Tenth)",
    spren: "Cryptic (Liespren)",
    surges: ["Illumination", "Transformation"],
    ideals: [
      "Life before death. Strength before weakness. Journey before destination.",
      "I will speak truth in a world of lies.",
      "I will face my deepest truths and accept who I am.",
      "I will embrace my past and let it shape me into something better."
    ],
    herald: "Shalash",
    description: "The Lightweavers, the Ninth Order, weave light itself into reality and speak truths that reshape the world. Their power comes not from denying lies, but from embracing truth — including the truth about themselves.",
    color: "Pale blue"
  },
  {
    name: "Elsecallers",
    order: "Tenth",
    spren: "Inkspren",
    surges: ["Transformation", "Transportation"],
    ideals: [
      "Life before death. Strength before weakness. Journey before destination.",
      "I will reach my potential through diligent effort.",
      "I will help others find their own path to greatness."
    ],
    herald: "Kalak",
    description: "The Elsecallers, the Tenth Order, transform the world around them through sheer will and dedication. They journey between realms, reaching ever higher toward their full potential.",
    color: "Silver"
  },
  {
    name: "Willshapers",
    order: "Second",
    spren: "Reachers (Lightspren)",
    surges: ["Transportation", "Cohesion"],
    ideals: [
      "Life before death. Strength before weakness. Journey before destination.",
      "I will inspire others to pursue their own freedom.",
      "I will build rather than destroy."
    ],
    herald: "Kalak",
    description: "The Willshapers, the Second Order, are builders and freedom-fighters. They travel between realms and shape the world with their strong wills, always striving to free themselves and others from all forms of bondage.",
    color: "Tawny"
  },
  {
    name: "Stonewards",
    order: "Fourth",
    spren: "Peakspren",
    surges: ["Cohesion", "Tension"],
    ideals: [
      "Life before death. Strength before weakness. Journey before destination.",
      "I will stand where others fall.",
      "I will be the foundation upon which others build."
    ],
    herald: "Talenel",
    description: "The Stonewards of the Fourth Order are the unshakeable foundation of the Knights Radiant. They stand firm against any foe, their resolve as unbreakable as the stone they command.",
    color: "Brown"
  },
  {
    name: "Bondsmiths",
    order: "First",
    spren: "The Sibling, The Stormfather, The Nightwatcher",
    surges: ["Tension", "Adhesion"],
    ideals: [
      "Life before death. Strength before weakness. Journey before destination.",
      "I will unite instead of divide.",
      "I will take responsibility for what I have done."
    ],
    herald: "Ishar",
    description: "The Bondsmiths, the First Order, are the most unique and rarest of the Radiants. They bond with the three great spren of Roshar — the Stormfather, the Nightwatcher, and the Sibling. They do not merely create bonds; they are the embodiment of unity itself, connecting all things.",
    color: "Stone grey"
  }
];

module.exports = orders;
