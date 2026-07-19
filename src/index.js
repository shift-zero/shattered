#!/usr/bin/env node

const { program } = require('commander');
const { quotes, orders, metals } = require('./data');
const pkg = require('../package.json');

// ── Helpers ──────────────────────────────────────────────

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function formatQuote(q) {
  return `\n  "❝ ${q.quote} ❞"\n  — ${q.speaker}, *${q.book}*\n`;
}

function formatOrder(o) {
  const ideals = o.ideals.map((i, n) => `   ${n + 1}. ${i}`).join('\n');
  return `
  ⚜️  ${o.name} (${o.order} Order)
  Spren: ${o.spren}
  Surges: ${o.surges.join(' & ')}
  Herald: ${o.herald}
  Color: ${o.color}

  ${o.description}

  Ideals:
${ideals}
`;
}

function formatMetal(m) {
  const lines = [`  ${m.name.toUpperCase()}`];

  if (m.type === 'Allomantic') {
    if (m.group === 'God Metal') {
      lines.push(`  Type: God Metal of ${m.note ? m.note.split('.')[0] : 'unknown'}`);
      lines.push(`  Effect: ${m.burn}`);
      if (m.note) lines.push(`  Note: ${m.note}`);
    } else {
      lines.push(`  Type: ${m.type} — ${m.group}`);
      lines.push(`  Alloy of: ${m.alloy}`);
      lines.push(`  When burned: ${m.burn}`);
    }
  } else if (m.type === 'Feruchemical') {
    lines.push(`  Type: ${m.type} — ${m.group}`);
    lines.push(`  Ferring: ${m.ferring}`);
    lines.push(`  Stores: ${m.store}`);
    lines.push(`  Taps to: ${m.tap}`);
  }

  return lines.join('\n') + '\n';
}

// ── Commands ─────────────────────────────────────────────

program
  .name('shattered')
  .description('A CLI companion for the Cosmere — quotes, Radiant orders, metals, and meditations.')
  .version(pkg.version);

program
  .command('fortune')
  .description('Receive a random quote from the Cosmere')
  .action(() => {
    const q = randomItem(quotes);
    console.log(formatQuote(q));
  });

program
  .command('radiant')
  .description('Learn about a random Knights Radiant order')
  .option('-l, --list', 'List all orders instead of random')
  .action((opts) => {
    if (opts.list) {
      console.log('\n  ⚜️  KNIGHTS RADIANT\n');
      orders.forEach(o => {
        console.log(`  ${o.order.padEnd(8)} ${o.name.padEnd(16)} — ${o.spren}`);
      });
      console.log();
    } else {
      const o = randomItem(orders);
      console.log(formatOrder(o));
    }
  });

program
  .command('metal')
  .description('Learn about a random metal (Allomantic or Feruchemical)')
  .option('-a, --allomantic', 'Only allomantic metals')
  .option('-f, --feruchemical', 'Only feruchemical metals')
  .option('-l, --list', 'List all metals')
  .action((opts) => {
    let pool = metals;

    if (opts.allomantic) pool = metals.filter(m => m.type === 'Allomantic');
    if (opts.feruchemical) pool = metals.filter(m => m.type === 'Feruchemical');

    if (opts.list) {
      console.log('\n  ⚒️  METALS\n');
      const allomantic = metals.filter(m => m.type === 'Allomantic');
      const feruchemical = metals.filter(m => m.type === 'Feruchemical');

      console.log('  ALLOMANTIC:');
      allomantic.forEach(m => console.log(`    ${m.name.padEnd(14)} ${m.group.padEnd(32)} ${m.burn.slice(0, 50)}`));

      console.log('\n  FERUCHEMICAL:');
      feruchemical.forEach(m => console.log(`    ${m.name.padEnd(14)} ${m.group.padEnd(12)} Store: ${m.store}`));

      console.log();
    } else {
      const m = randomItem(pool);
      console.log(formatMetal(m));
    }
  });

program
  .command('meditate')
  .description('Pick a random quote and a writing prompt to reflect on')
  .action(() => {
    const q = randomItem(quotes);
    const prompts = [
      `How does this quote apply to your life right now?`,
      `What would the speaker think of your world?`,
      `Write for 2 minutes about the first memory this quote brings to mind.`,
      `What question does this quote raise for you?`,
      `If you could ask ${q.speaker} one thing about this quote, what would it be?`,
      `What's one action you can take today inspired by these words?`,
    ];
    const prompt = randomItem(prompts);

    console.log();
    console.log('  🧘  MEDITATE');
    console.log('  ─────────────');
    console.log(formatQuote(q));
    console.log(`  Reflection prompt: ${prompt}`);
    console.log();
  });

program
  .command('insight')
  .description('Random Cosmere wisdom — from the Sleepless to the Shards')
  .action(() => {
    const insights = [
      { text: "There are sixteen Shards of Adonalsium, each representing a fundamental force of creation.", topic: "Cosmere" },
      { text: "All Investiture is one — different magic systems are just different expressions of the same underlying power.", topic: "Investiture" },
      { text: "Connection is the spiritual attribute that ties people to places, cultures, and even magical systems.", topic: "Realmatic Theory" },
      { text: "The Spiritual Realm contains the ideal version of all things — the soul, Connection, and fortune reside here.", topic: "Realmatic Theory" },
      { text: "The Cognitive Realm is shaped by perception — if nobody believes a mountain exists, it ceases to be there.", topic: "Realmatic Theory" },
      { text: "Aethers are primordial beings that predate even Adonalsium, bonded to specific planets.", topic: "Cosmere" },
      { text: "Breath from Nalthis is a form of Investiture that can be given away, stored, or used to Awaken objects.", topic: "BioChroma" },
      { text: "Sand mastery on Taldain works through the interaction of Investiture with specific microorganisms living in the sand.", topic: "Sand Mastery" },
      { text: "The Dor, the Investiture of Sel, is trapped in the Cognitive Realm and requires complex symbols (AonDor, Forgery) to access.", topic: "Selish Magic" },
      { text: "Adhesion is the surge of Connection — it binds things together on a fundamental level.", topic: "Surgebinding" },
      { text: "The Nightwatcher grants boons and curses, but Cultivation's touch is far more subtle and long-reaching.", topic: "Roshar" },
      { text: "Hemalurgic spikes steal attributes from one person and grant them to another — at the cost of ripping a hole in the soul.", topic: "Hemalurgy" },
      { text: "Shardblades are not swords — they are a bond to a spren made manifest in the Physical Realm.", topic: "Surgebinding" },
      { text: "Dawnshards are the fundamental Commands that were used to create — and destroy — the Cosmere itself.", topic: "Cosmere" },
      { text: "Hoid has been collecting Investiture from every magic system since before the Shattering.", topic: "Hoid" },
    ];
    const insight = randomItem(insights);
    console.log(`\n  💡  ${insight.topic}`);
    console.log('  ───────────────────');
    console.log(`  ${insight.text}\n`);
  });

// ── Run ──────────────────────────────────────────────────

program.parse(process.argv);

// If no command given, show help
if (!process.argv.slice(2).length) {
  program.outputHelp();
}
