import { Resonator, Echo, GameEvent } from './types';

export const RESONATORS_DATA: Resonator[] = [
  {
    id: 'rover',
    name: 'Rover (Spectro)',
    rarity: 5,
    element: 'Spectro',
    weapon: 'Sword',
    role: 'Main DPS / Hybrid Support',
    quote: '"Awakened in an unfamiliar world, the echoes of the past guide my blade."',
    specialty: 'Time Slow & Resonance Burst',
    description: 'The mysterious protagonist who awoke with forgotten memories. Commands the power of Spectro to manipulate time, halt enemies in their tracks, and deal devastating explosive light damage.',
    stats: { hp: 10120, atk: 412, def: 382 },
    skills: [
      { name: 'Terratone Slash', type: 'Normal Attack', description: 'Performs up to 4 consecutive strikes, dealing Spectro DMG.' },
      { name: 'Resonance Skill: Resonating Slash', type: 'Active Skill', description: 'Slashes forward, deals Spectro DMG and generates a Sound Field that slows down surrounding targets.' },
      { name: 'Resonance Liberation: Echoing Orochi', type: 'Ultimate Skill', description: 'Unleashes a massive energy field, dealing high Spectro DMG in a wide area and triggering heavy impact.' }
    ],
    avatarColor: 'from-[#e5c158]/20 to-[#e5c158]/5',
    accentColor: '#e5c158'
  },
  {
    id: 'jiyan',
    name: 'Jiyan',
    rarity: 5,
    element: 'Aero',
    weapon: 'Broadblade',
    role: 'Main DPS / Crowdburst',
    quote: '"Where the wind blows, my spear shall clear the path to victory."',
    specialty: 'Qingloong Descent & Air Combat',
    description: 'General of the Midnight Rangers in Jinzhou. A man of formidable resolve who commands the wind to summon a spectral dragon, sweeping away enemies in continuous, swirling gale attacks.',
    stats: { hp: 11200, atk: 435, def: 350 },
    skills: [
      { name: 'Lone Wind', type: 'Normal Attack', description: 'Swings the heavy Broadblade up to 5 times with rapid wind-infused strikes.' },
      { name: 'Resonance Skill: Windqueller', type: 'Active Skill', description: 'Dashes forward in a swift aerial pierce, dealing Aero DMG and gathering nearby enemies.' },
      { name: 'Resonance Liberation: Emerald Storm', type: 'Ultimate Skill', description: 'Enters the Qingloong state. Attacks are replaced with Lance Strikes that summon a green dragon, knocking up and crushing opponents.' }
    ],
    avatarColor: 'from-[#00ffcc]/20 to-[#00aa88]/5',
    accentColor: '#00ffcc'
  },
  {
    id: 'yinlin',
    name: 'Yinlin',
    rarity: 5,
    element: 'Electro',
    weapon: 'Rectifier',
    role: 'Sub DPS / Coordinated Attacker',
    quote: '"Do you think you can hide your secrets from my strings?"',
    specialty: 'Chameleon Puppetry & Shock Stacking',
    description: 'A brilliant and beautiful investigator working under deep cover. She uses her electromagnetic strings and Zapstress puppet "Zapstress" to snare enemies, dealing massive damage over time as a coordinated Sub-DPS.',
    stats: { hp: 9450, atk: 425, def: 324 },
    skills: [
      { name: 'Zapstress Waltz', type: 'Normal Attack', description: 'Commands the puppet to attack up to 4 times, inflicting Electro DMG and applying Sinner Marks.' },
      { name: 'Resonance Skill: Magnetic Roar', type: 'Active Skill', description: 'Summons lightning strikes to strike targets and enters Execution Mode, boosting normal attack speed and applying electric links.' },
      { name: 'Resonance Liberation: Thundering Tempest', type: 'Ultimate Skill', description: 'Explodes all Marks in a lightning nexus, dealing high-frequency Electro DMG and leaving a buff that increases the next resonator\'s Electro/Liberation damage.' }
    ],
    avatarColor: 'from-purple-500/20 to-purple-800/5',
    accentColor: '#a855f7'
  },
  {
    id: 'changli',
    name: 'Changli',
    rarity: 5,
    element: 'Fusion',
    weapon: 'Sword',
    role: 'Main DPS / Fusion Buff Support',
    quote: '"In this grand game of chess, every move must be played to perfection."',
    specialty: 'Enflamed Slashes & True Sight',
    description: 'Counselor to the Jinzhou Magistrate, formerly a grand master in the capital. She attacks with elegant, blazing phoenix slashes, executing continuous aerial combos with high critical damage.',
    stats: { hp: 10450, atk: 442, def: 338 },
    skills: [
      { name: 'Blazing Chess', type: 'Normal Attack', description: 'Elegant sword dance dealing swift Fusion DMG. Enter True Sight state under specific combos.' },
      { name: 'Resonance Skill: Tripartite Focus', type: 'Active Skill', description: 'Performs a swift forward dash, dealing Fusion DMG and immediately granting the True Sight buff.' },
      { name: 'Resonance Liberation: Radiance of Genesis', type: 'Ultimate Skill', description: 'Summons a fiery phoenix that engulfs the battlefield, dealing colossal Fusion DMG and maximizing True Sight charges instantly.' }
    ],
    avatarColor: 'from-orange-500/20 to-orange-800/5',
    accentColor: '#f97316'
  },
  {
    id: 'camellya',
    name: 'Camellya',
    rarity: 5,
    element: 'Havoc',
    weapon: 'Sword',
    role: 'Main DPS / Form Shifting',
    quote: '"You look gorgeous when you struggle. Let me guide your beautiful end."',
    specialty: 'Vine Form Shifting & High Mobility',
    description: 'An enigmatic member of the Black Shores. Seditious and playful, she fights using biological Havoc vines that morph her basic attacks into mid-air executioner blades and rapid-fire needle storms.',
    stats: { hp: 9850, atk: 450, def: 310 },
    skills: [
      { name: 'Bramble Sonata', type: 'Normal Attack', description: 'Lashes enemies with Havoc-infused steel vines up to 5 times.' },
      { name: 'Resonance Skill: Ephemeral Tryst', type: 'Active Skill', description: 'Switches Camellya into Blossom Mode, floating in the air. Attacks become fast, chaotic mid-air sweeps.' },
      { name: 'Resonance Liberation: Crimson Requiem', type: 'Ultimate Skill', description: 'Unleashes a massive thorn burst from the earth, impaling all hostile targets and dealing continuous Havoc DMG.' }
    ],
    avatarColor: 'from-[#ff2e63]/20 to-[#ff2e63]/5',
    accentColor: '#ff2e63'
  },
  {
    id: 'jinhsi',
    name: 'Jinhsi',
    rarity: 5,
    element: 'Spectro',
    weapon: 'Broadblade',
    role: 'Main Burst DPS',
    quote: '"For the future of Jinzhou, and the dreams we hold, I shall raise the standard."',
    specialty: 'Incandescence Charges & Sentinel Jué Burst',
    description: 'The Magistrate of Junzhou. Having bound her resonance with the mystical Sentinel Jué, Jinhsi commands a giant divine dragon to rain pure light from the heavens.',
    stats: { hp: 10890, atk: 455, def: 342 },
    skills: [
      { name: 'Sentinel Blade', type: 'Normal Attack', description: 'Heavy Broadblade strikes dealing Spectro DMG. Consumes Incandescence to transition into special forms.' },
      { name: 'Resonance Skill: Overflowing Light', type: 'Active Skill', description: 'Launches Jinhsi in an elegant spin. If Incandescence is maxed, transitions to Illuminous Epiphany, shooting a continuous laser of light.' },
      { name: 'Resonance Liberation: Purging Radiance', type: 'Ultimate Skill', description: 'Summons Sentinel Jué to rain down celestial lightning, dealing massive burst Spectro DMG in a massive circle.' }
    ],
    avatarColor: 'from-yellow-400/20 to-yellow-600/5',
    accentColor: '#facc15'
  },
  {
    id: 'shorekeeper',
    name: 'Shorekeeper',
    rarity: 5,
    element: 'Spectro',
    weapon: 'Rectifier',
    role: 'Buffer / Healer / Reviver',
    quote: '"This shoreline holds the weight of all memories. I will keep them safe for you."',
    specialty: 'Critical Rate/DMG Buffs & Butterfly Domain',
    description: 'The mysterious keeper of the Black Shores. She takes form of a glowing butterfly, creating a digital domain that continuously heals and provides critical rate and crit damage buffs directly to Rover and allies.',
    stats: { hp: 12100, atk: 298, def: 420 },
    skills: [
      { name: 'Binary Star', type: 'Normal Attack', description: 'Fires stellar butterflies that track targets and deal Spectro DMG.' },
      { name: 'Resonance Skill: Chaos Bloom', type: 'Active Skill', description: 'Laumes healing streams that restore HP to all party members based on her Max HP.' },
      { name: 'Resonance Liberation: Endorheic Domain', type: 'Ultimate Skill', description: 'Deploys the Black Shores Virtual Domain. Healing inside is automatic, and characters receive up to 15% Crit Rate and 30% Crit DMG.' }
    ],
    avatarColor: 'from-[#38bdf8]/20 to-[#38bdf8]/5',
    accentColor: '#38bdf8'
  },
  {
    id: 'sanhua',
    name: 'Sanhua',
    rarity: 4,
    element: 'Glacio',
    weapon: 'Sword',
    role: 'Fast Sub DPS / Basic Attack Attuner',
    quote: '"My world is frozen, but my blade still defends the warmth I found."',
    specialty: 'Ice Detonation & Glacio Glaciers',
    description: 'A devoted and quiet bodyguard to Jinhsi who cannot see normal colors, but perceives the world through resonance frequencies. Sanhua creates frost paths and detonates them with remarkable speed.',
    stats: { hp: 8900, atk: 350, def: 310 },
    skills: [
      { name: 'Frostbite Slashes', type: 'Normal Attack', description: 'Quick sword swings that stack Frost, ending in a heavy dash.' },
      { name: 'Resonance Skill: Frigid Whisper', type: 'Active Skill', description: 'Leaps and slashes down, creating a solid Glacier wall on the ground that acts as a structural hazard.' },
      { name: 'Resonance Liberation: Glacial Bloom', type: 'Ultimate Skill', description: 'Swings her sword in a wide arc, creating a huge field of ice thorns. Any heavy attack detonates all existing glaciers for explosive Glacio DMG.' }
    ],
    avatarColor: 'from-cyan-500/10 to-blue-500/5',
    accentColor: '#06b6d4'
  },
  {
    id: 'mortefi',
    name: 'Mortefi',
    rarity: 4,
    element: 'Fusion',
    weapon: 'Pistols',
    role: 'Sub DPS / Heavy Attack Enabler',
    quote: '"Do not touch my instruments! Science requires absolute, burning focus."',
    specialty: 'Coordinated Dragon-flame Attacks',
    description: 'A hot-tempered researcher at the Jinzhou Academy of Sciences. He channels his volatile emotions into draconic fire bullets, adding a continuous stream of coordinate explosive support to active teammates.',
    stats: { hp: 8600, atk: 365, def: 290 },
    skills: [
      { name: 'Red-hot Trigger', type: 'Normal Attack', description: 'Fires high-speed elemental bullets up to 4 times.' },
      { name: 'Resonance Skill: Passionate Tune', type: 'Active Skill', description: 'Throws a thermal grenade and shoots it, dealing Fusion DMG over a wide area, reducing enemy defense.' },
      { name: 'Resonance Liberation: Violent Sonata', type: 'Ultimate Skill', description: 'Creates a cooperative fiery status. Every time any active resonator performs a basic or heavy attack, Mortefi triggers coordinated dragon fire strikes.' }
    ],
    avatarColor: 'from-red-500/10 to-orange-500/5',
    accentColor: '#ef4444'
  }
];

export const ECHO_CLASS_INFO = [
  { className: 'Calamity Class', cost: 4, count: 1, desc: 'Bosses with high-impact utility. Drops have game-changing active skills with huge multipliers. (e.g. Dreamless, Crownless)' },
  { className: 'Overlord Class', cost: 4, count: 1, desc: 'Slightly smaller bosses that provide immense shield or crowd control. (e.g. Bell-Borne Geochelone)' },
  { className: 'Elite Class', cost: 3, count: 2, desc: 'Heavy field monsters providing intermediate buffs, elemental buffs, and swift dashes. (e.g. Havoc Dreadstar, Cyan Heron)' },
  { className: 'Common Class', cost: 1, count: 2, desc: 'Standard field mobs, fast summon animations, good for filling sets. (e.g. Gulpuff, Cruisewing)' }
];

export const ECHOES_DATA: Echo[] = [
  {
    id: 'dreamless',
    name: 'Dreamless',
    cost: 4,
    classType: 'Calamity',
    setName: 'Sun-sinking Eclipse',
    setBonus: 'Havoc DMG buff (10% standard, up to 15% after basic/heavy attack)',
    activeSkill: 'Dreamblade Slash',
    description: 'Transforms into the Dreamless. Executes rapid multi-stage aerial slashes that deal massive Havoc DMG. If used immediately after Rover (Havoc) Unleashes, damage increases by 50%.'
  },
  {
    id: 'bell_borne',
    name: 'Bell-Borne Geochelone',
    cost: 4,
    classType: 'Overlord',
    setName: 'Rejuvenating Glow',
    setBonus: 'Healing output buff + Party ATK buff when healing is applied',
    activeSkill: 'Tectonic Shield',
    description: 'Transforms into Bell-Borne Geochelone. Deploys a massive ice barrier that reduces incoming DMG of all party members by 50% for 3 hits and boosts standard damage output by 10%.'
  },
  {
    id: 'impermanence_heron',
    name: 'Impermanence Heron',
    cost: 4,
    classType: 'Overlord',
    setName: 'Moonlit Clouds',
    setBonus: 'Energy Regen buff (10%) + Outro Resonance Buff (Next character gains 22.5% ATK boost)',
    activeSkill: 'Skyward Sweep',
    description: 'Transforms into Impermanence Heron. Flies up and breaths fire, dealing Havoc DMG. If you switch characters during the attack, the target character receives 12 Energy and 15% damage boost immediately.'
  },
  {
    id: 'feilian_beringal',
    name: 'Feilian Beringal',
    cost: 4,
    classType: 'Overlord',
    setName: 'Sierra Gale',
    setBonus: 'Aero DMG buff (10%) + Aero DMG increases after using standard dashes',
    activeSkill: 'Primal Slam',
    description: 'Transforms into Feilian Beringal. Leaps forward to slam the ground dealing Aero DMG, followed by a sweeping kick that increases the current Resonator\'s Aero DMG by 12%.'
  },
  {
    id: 'cyan_heron',
    name: 'Cyan Heron',
    cost: 3,
    classType: 'Elite',
    setName: 'Sierra Gale',
    setBonus: 'Aero DMG / Moonlit Clouds hybrid',
    activeSkill: 'Counter Dash',
    description: 'Transforms into Cyan Heron. Charges forward to parry enemy attacks. If parry succeeds, deals Aero DMG and interrupts small enemies perfectly.'
  },
  {
    id: 'violet_mephis',
    name: 'Thundering Mephis',
    cost: 4,
    classType: 'Calamity',
    setName: 'Void Thunder',
    setBonus: 'Electro DMG buff (10%) + Electro DMG increases after using active skills',
    activeSkill: 'Lightning Assault',
    description: 'Transforms into Thundering Mephis. Performs 6 rapid lightning-fast shadow strikes, dealing Electro DMG and leaving a lingering buff that increases Electro DMG and heavy attacks.'
  },
  {
    id: 'lampylumen_myriad',
    name: 'Lampylumen Myriad',
    cost: 4,
    classType: 'Overlord',
    setName: 'Freezing Frost',
    setBonus: 'Glacio DMG buff (10%) + Glacio DMG increases after active Glacio attacks',
    activeSkill: 'Glacial Burst',
    description: 'Transforms into Lampylumen Myriad. Repeatedly crashes into the floor, freezing enemies and dealing massive Glacio DMG, boosting the user\'s Glacio DMG by 15%.'
  },
  {
    id: 'inferno_rider',
    name: 'Inferno Rider',
    cost: 4,
    classType: 'Overlord',
    setName: 'Molten Rift',
    setBonus: 'Fusion DMG buff (10%) + Fusion DMG increases after using Resonator Skills',
    activeSkill: 'Hellfire Cycle',
    description: 'Transforms into Inferno Rider. Summons a fiery motorcycle. Drives forward dealing Fusion DMG, spawning a molten trail. Increases Fusion DMG by 12% and allows rapid terrain travel.'
  }
];

export const EVENTS_DATA: GameEvent[] = [
  {
    id: 'event_camellya',
    title: 'Limited Convocation: "Red Scent in Blossom"',
    category: 'Gacha Banner',
    status: 'Ongoing',
    dateRange: 'May 18, 2026 - June 10, 2026',
    badge: 'RATE UP x2',
    description: 'Unleash the blooming Havoc. Camellya is featured with an increased drop rate alongside four-star companions Sanhua and Danjin. A perfect opportunity to acquire the Black Shores\' formidable executor.',
    rewards: ['Camellya (5★ Havoc/Sword)', 'Sanhua (4★ Glacio/Sword)', 'Lustrous Tides']
  },
  {
    id: 'event_echo_exp',
    title: 'Double Drop Event: "Chord Cleansing"',
    category: 'Limited Event',
    status: 'Ongoing',
    dateRange: 'May 22, 2026 - May 29, 2026',
    badge: 'XP DOUBLE',
    description: 'Enhance your Echo arsenal! Receive double Echo EXP materials and Shell Credits when completing Tacet Fields. Limited to 3 double-loot claims per day during the event period.',
    rewards: ['Premium Sealed Tubes (Echo XP)', 'Union EXP', 'Shell Credits']
  },
  {
    id: 'event_update_2_0',
    title: 'Major Version 2.0: "Solitary Path of the Void"',
    category: 'System Update',
    status: 'Upcoming',
    dateRange: 'June 15, 2026',
    badge: 'NEW REGION',
    description: 'Enter the Deep Sea Ruins and the core terminal of Black Shores. Expanding the Main Story Quest Act VII, adding brand new Echo categories, level caps, and the highly anticipated Shorekeeper rerun.',
    rewards: ['Astrite x1600 (Maintenance)', 'New Map Unlocks', 'New Sentinel Boss Drop']
  }
];
