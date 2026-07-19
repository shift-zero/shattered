const metals = [
  // Allomantic — Physical
  { name: "Steel", type: "Allomantic", group: "Physical (External)", burn: "Pushes on nearby sources of metal.", alloy: "Iron", alloyOf: null },
  { name: "Iron", type: "Allomantic", group: "Physical (External)", burn: "Pulls on nearby sources of metal.", alloy: "Steel", alloyOf: null },
  { name: "Pewter", type: "Allomantic", group: "Physical (Internal)", burn: "Enhances physical strength, endurance, and speed. Heals minor wounds.", alloy: "Tin", alloyOf: null },
  { name: "Tin", type: "Allomantic", group: "Physical (Internal)", burn: "Enhances all five senses to superhuman levels.", alloy: "Pewter", alloyOf: null },

  // Allomantic — Mental
  { name: "Zinc", type: "Allomantic", group: "Mental (External)", burn: "Enflames emotions, making them stronger.", alloy: "Brass", alloyOf: null },
  { name: "Brass", type: "Allomantic", group: "Mental (External)", burn: "Soothes emotions, dampening them.", alloy: "Zinc", alloyOf: null },
  { name: "Copper", type: "Allomantic", group: "Mental (Internal)", burn: "Hides nearby allomantic pulses from Bronze burners. Creates a 'coppercloud.'", alloy: "Bronze", alloyOf: null },
  { name: "Bronze", type: "Allomantic", group: "Mental (Internal)", burn: "Allows the user to detect nearby allomancy by sensing the pulses.", alloy: "Copper", alloyOf: null },

  // Allomantic — Enhancement
  { name: "Cadmium", type: "Allomantic", group: "Enhancement (External)", burn: "Slows time in a bubble around the user.", alloy: "Bendalloy", alloyOf: null },
  { name: "Bendalloy", type: "Allomantic", group: "Enhancement (External)", burn: "Speeds up time in a bubble around the user.", alloy: "Cadmium", alloyOf: null },
  { name: "Gold", type: "Allomantic", group: "Enhancement (Internal)", burn: "Reveals a vision of who you might have been — a past self from a different choice.", alloy: "Electrum", alloyOf: null },
  { name: "Electrum", type: "Allomantic", group: "Enhancement (Internal)", burn: "Shows a vision of your immediate future, allowing you to see potential outcomes.", alloy: "Gold", alloyOf: null },

  // Allomantic — Temporal
  { name: "Duralumin", type: "Allomantic", group: "Temporal (Internal)", burn: "Instantly burns off any other metal being burned, releasing a massive surge of power all at once.", alloy: "Aluminum", alloyOf: null },
  { name: "Aluminum", type: "Allomantic", group: "Temporal (Internal)", burn: "Instantly empties your own allomantic reserves. Useful for escaping copperclouds.", alloy: "Duralumin", alloyOf: null },
  { name: "Nicrosil", type: "Allomantic", group: "Temporal (External)", burn: "Enhances the allomancy of someone else touching you, burning through their reserves.", alloy: "Chromium", alloyOf: null },
  { name: "Chromium", type: "Allomantic", group: "Temporal (External)", burn: "Wipes the allomantic reserves of someone touching you.", alloy: "Nicrosil", alloyOf: null },

  // Lerasium (God Metal)
  { name: "Lerasium", type: "Allomantic", group: "God Metal", burn: "Transforms a mundane person into a full Mistborn.", alloy: null, alloyOf: null, note: "God metal of Preservation. Legendary — only one known bead was used." },
  { name: "Atium", type: "Allomantic", group: "God Metal", burn: "Shows the user a few seconds into the future by revealing the shadows of others' bodies.", alloy: null, alloyOf: null, note: "God metal of Ruin. Burned by Mistborn and Mistings during the Final Empire." },
  { name: "Harmonium (Ettmetal)", type: "Allomantic", group: "God Metal", burn: "An alloy of Lerasium and Atium. Explosively reactive with water.", alloy: null, alloyOf: null, note: "God metal of Harmony. Treacherously unstable." },

  // Feruchemical — Physical
  { name: "Iron", type: "Feruchemical", group: "Physical", store: "Physical weight.", tap: "Increase weight.", ferring: "Skimmer" },
  { name: "Steel", type: "Feruchemical", group: "Physical", store: "Physical speed.", tap: "Increase speed.", ferring: "Steelrunner" },
  { name: "Tin", type: "Feruchemical", group: "Physical", store: "Senses.", tap: "Enhance senses.", ferring: "Windwhistler" },
  { name: "Pewter", type: "Feruchemical", group: "Physical", store: "Physical strength.", tap: "Increase strength.", ferring: "Brute" },

  // Feruchemical — Cognitive
  { name: "Zinc", type: "Feruchemical", group: "Cognitive", store: "Mental speed.", tap: "Increase mental speed.", ferring: "Sparker" },
  { name: "Brass", type: "Feruchemical", group: "Cognitive", store: "Warmth.", tap: "Generate warmth.", ferring: "Firesoul" },
  { name: "Copper", type: "Feruchemical", group: "Cognitive", store: "Memories.", tap: "Retrieve stored memories.", ferring: "Archivist" },
  { name: "Bronze", type: "Feruchemical", group: "Cognitive", store: "Wakefulness.", tap: "Stay awake / reduce need for sleep.", ferring: "Sentry" },

  // Feruchemical — Spiritual
  { name: "Cadmium", type: "Feruchemical", group: "Spiritual", store: "Breath.", tap: "Hold breath / survive without air.", ferring: "Gasper" },
  { name: "Bendalloy", type: "Feruchemical", group: "Spiritual", store: "Energy / calories.", tap: "Sustain without food.", ferring: "Subsumer" },
  { name: "Gold", type: "Feruchemical", group: "Spiritual", store: "Health.", tap: "Heal rapidly.", ferring: "Bloodmaker" },
  { name: "Electrum", type: "Feruchemical", group: "Spiritual", store: "Determination.", tap: "Increase determination.", ferring: "Pinnacle" },

  // Feruchemical — Hybrid
  { name: "Duralumin", type: "Feruchemical", group: "Hybrid", store: "Connection.", tap: "Strengthen spiritual connections.", ferring: "Connector" },
  { name: "Aluminum", type: "Feruchemical", group: "Hybrid", store: "Identity / sense of self.", tap: "Blank identity for use by others.", ferring: "Trueself" },
  { name: "Nicrosil", type: "Feruchemical", group: "Hybrid", store: "Investiture.", tap: "Tap stored Investiture.", ferring: "Soulbearer" },
  { name: "Chromium", type: "Feruchemical", group: "Hybrid", store: "Fortune.", tap: "Manipulate luck.", ferring: "Spinner" },
];

module.exports = metals;
