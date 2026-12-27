# Quest rework (GTNH-style)

## 2026-12-26: full quest set, Stone Age to UV

220 new quests, 4 new tabs, new rewards on almost everything else. No existing quest or task ID changed, so
progress in an existing world is kept. **Install the whole `quests` folder at once**: 13 quests moved from the first tab to
the new Stone Age tab and one moved to the Steam Age, so mixing old and new files would give duplicate IDs.

### The reward rule
A quest never gives a component, machine part or refined metal that you haven't crafted by then. A script checked every
reward, choice table, crate and shop trade against the quest's own tasks and everything it depends on
(raw ores, food and other vanilla goods are exempt).
Two items are left as harmless exceptions: the joke record on the Welcome quest and the Wooden Barrel on "Greg has struck".

### New tabs
| Tab | What it is |
|---|---|
| Stone Age | 17 new quests plus 13 moved from the first tab (now called Getting Started) |
| Coin Exchange | 62 repeatable trades. Each opens after the quest where you crafted that item |
| Goals (Milestones) | 44 goals: one graduation per tier, bulk production, combat, exploring, cooking |
| Playing Modern GT Lite (Guides + More) | 12 short guides on what this pack does differently |

### New quests per tier
| Tab | New |
|---|---|
| Getting Started | 7 |
| Stone Age | 17 |
| Steam Age | 12 |
| LV - Low Voltage | 19 |
| MV - Medium Voltage | 16 |
| HV - High Voltage | 9 |
| EV - Extreme Voltage | 7 |
| IV - Insane Voltage | 5 |
| LuV - Ludicrous Voltage | 4 |
| ZPM - Zero Point Module | 3 |
| UV - Ultimate Voltage | 2 |

### Coins per quest (normal / gear-shaped)
Stone 2/6, Steam 4/10, LV 6/16, MV 8/20, HV 10/24, EV 12/28, IV 14/32, LuV 16/36, ZPM 20/40, UV 24/48.
Ore vein quests give 2 (Overworld), 4 (Nether) or 6 (End). Read-and-tick quests give none. No quest pays coins repeatedly.

### Crates
Seven crates, Stone to IV, each rolls 3 times from raw ores, food, coins and a few ingots of already finished tiers.

### Rewards changed on existing quests
| Quest | Change |
|---|---|
| What's in this pack? | removed quantify_key |
| Coke Oven | exquisite_coke_gem -> coal x16 |
| Malding | gear_casting_mold -> empty_mold x2 |
| The First of Many Motors | steel_ingot -> choice: Motors or Copper |
| Electronics #4: The Circuit | basic_electronic_circuit -> choice: Circuits or a Crate |
| Cover Behaviour | removed storage_cover |
| GregTech Storage | sky_stone_chest -> steel_ingot x2 |
| Universal Macerator | removed tiny_stainless_steel_dust |
| The Digital Age? Already!? | item_storage_cell_1k -> certus_quartz_gem x8 |
| Basic Canner | lithium_dust -> redstone x8 |
| Advanced Extruder | gear_extruder_mold -> empty_mold x2 |
| Steel Alloys | blue_steel_ingot -> vanadium_steel_ingot x2 |
| Travel Anchors | travel_anchor -> MV Crate |
| Desulfurization | removed fluid_filter |
| Greenhouse | ulv_machine_casing -> rubber_sapling x4; added bone_meal x16 |
| The Church of Diesel | steel_fluid_cell -> MV Crate |
| Large Chemical Reactor | stainless_steel_fluid_cell -> HV Crate |
| Advanced Cutter | universal_fluid_cell -> redstone x8 |
| A Balanced Quest | mv_battery_hull -> MV Crate |
| LV Conveyor | rubber_nugget -> choice: Conveyor or Rubber |
| LV Pump | added choice: Pump or Rubber |
| LV Piston | small_steel_gear -> choice: Piston or Steel |
| LV Robot Arm | added choice: Robot Arm or a Crate |
| First MV Circuit! | basic_electronic_circuit -> choice: First MV Circuit |
| MV Components | added choice: First MV Parts |
| First HV Circuits! | added choice: HV Circuit or a Crate |
| First EV Circuits! | added choice: EV Circuit or a Crate |
| Mainframes - first IV Circuits! | added choice: IV Circuit or a Crate |
| First LuV Circuits! | added choice: LuV Circuit or a Crate |
| First ZPM Circuits! | added choice: ZPM Circuit or a Crate |
| First UV Circuits! | added choice: UV Circuit or a Crate |
| The "Fun" will never stop | added choice: First EV Parts |
| There is no limit to "Fun" | added choice: First IV Parts |
| Pure Joy | added choice: First LuV Parts |
| Absolute Elation | added choice: First ZPM Parts |
| Tungstensteel | added tungsten_steel_ingot x2 |
| Total Euphoria | added IV Crate |
| Battery Preparations! | added raw_nickel x8 |
| Electric Blast Furnace | added LV Crate |
| The Cleanroom | added HV Crate |
| Assembly Line | added IV Crate |
| Fusion Reactor I | added IV Crate |
| Fusion Reactor II | added IV Crate |
| Epoxy | added epoxy_plate x8 |
| High Pressure | wrought_iron_ingot -> coal x16 |
| Steam Compressor | wrought_iron_ingot -> bronze_plate x2 |
| Multiblock Tanks | coke_oven_bricks -> bricks x16 |
| What do I need to progress? | iron_ingot -> raw_iron x4 |
| STOP! Hammer time! | iron_plate -> iron_ingot x2 |
| More Tools | wrought_iron_ingot -> iron_ingot x4 |
| Upgrade your EBF! | annealed_copper_single_wire -> copper_single_wire x8 |
| Advanced Circuit Assembler | soldering_alloy_dust -> tin_ingot x16 |
| It will Melt Your Flesh | glass_vial -> glass x8 |
| Pattern Modifier | blank_pattern -> IV Crate |

Reward tables rewritten with the same IDs: `hv`, `hv_components`, `titanium`, `distillation_tower`, `polyethylene`.

### Text fixed on existing quests
- Iron, Iron, Iron!: says which iron ores a Flint Pickaxe can really mine.
- Onwards to the Age of Bronze!: points to Cassiterite Sand for the first Tin.
- Primitive Blast Furnace: shopping list for the harder Firebricks recipe, mining level 3 instead of "Diamond".
- Greg has struck again: both current Paper recipes, no more resistor wrapping.
- The Digital Age: matches the AE2 scripts (no Inscriber, no Charger, channels off).
- Crafting Station, Sticky Resin, Nanomuscles, Ender Pearls, Travel Anchors, Autocrafting: lines that no longer matched the pack.

### Good to know
- Quests you've already finished now have coins waiting, so open the book and claim them.
- If the book's title still says "GregTech Community Pack", open the book in edit mode and rename it (it's in `data.snbt`, which isn't in this bundle).
- Not tested in game yet.

---

# Earlier rework (tiers 1 to 4)

Rules: rewards never skip a gate (no free machines, tools, hulls or next-tier metals);
material rewards cut to roughly a quarter; gather/craft counts above 1 raised ~10-25%.
Structural counts (casings, firebricks for a multiblock) are left as they are.
All other counts above 1 are multiples of 2 (under 16) or 4 (16 and up): tasks round up, rewards round down.

## Tier 1: intro + steam age (done)

Files: `chapters/gtceu.snbt`, `chapters/steam_age.snbt`, `chapters/tips_and_tricks_2.snbt`,
`reward_tables/bronze_age.snbt`.

### Intro (gtceu.snbt)
| Quest | Tasks | Rewards |
|---|---|---|
| What do I need to progress? | cane 4->6, sand/clay 32->40, rubber sapling 4->6, furnace 8->10 | 24 iron -> 4 |
| Lumbering On | - | 8 saplings -> 4 |
| Better Than Iron | - | 5 wrought iron -> 2 |
| Iron, Iron, Iron! | - | 32 raw magnetite -> 8 |
| More Tools | - | 16 damascus steel -> 2 wrought iron |
| Onwards to the Age of Bronze! | 32 -> 40 copper/tin | choice table 32 -> 8 copper or tin |
| Bronze Age? Steam Age! | 24 -> 28 bronze | 32 clay -> 16 |
| Charcoal? | 48 -> 56 logs | 16 coal -> 8 |
| A Minor Test of Strength | bolts 16->20, plates 8->10 | bone meal 64->16, potato 12->6, sand 128->32, no free iron shovel/axe |
| Early Investments | redstone 64->72, Ni/Pb/Ag 24->28, diamond 8->10 | only 32 sand + 32 clay (tasks don't consume items, so the old rewards doubled your stash) |
| Gettin' Shaded | saplings 8 -> 10 | - |
Plank descriptions updated: 2 per log by hand, 4 with a saw.

### Steam age (steam_age.snbt)
| Quest | Tasks | Rewards |
|---|---|---|
| No More Penalty | - | 8 steel plates -> 2 |
| Hang glider | - | 8 leather -> 2 |
| High Pressure | - | 12 iron + 12 wrought + 12 steel -> 4 wrought iron |
| Primitive Blast Furnace | - | 128 logs -> 32 |
| We Need More Steel! | steel 32 -> 36 | 64 coke -> 16 |
| Journey to the Nether | - | no free red steel pickaxe (book kept) |
| S is for Sulfur | 16 -> 20 | - |
| First of Many Motors | 6 -> 8 | steel block -> 2 steel ingots |
| Greg has struck again | paper 4 -> 6 | 32 cane -> 8 |
| Armoured Tanks | - | free bronze drum -> 2 bronze plates |
| Primitive Water Pump | - | 18 pipes -> 6 |
| Malding | - | 2 molds -> 1 (gear) |
| Steam Extractor | - | 16 resin -> 4 |
| Sticky Resin | 32 -> 40 | 24 redstone -> 8 |
| Rubbering up | - | 8 plates -> 2 |
| Fluid Pipes | - | 2 golden apples -> 1 |
| Steam Machine Behaviour / Alloy Smelter | - | 4 dust -> 2, 8 plates -> 2 |
| Vacuum Tubes | 2 -> 4 | 16 panes -> 4 |
| Red Alloy | - | 16 copper -> 4 |
| The Circuit | circuits 2 -> 4 | no free LV hull |
| Potin | - | 6 plates -> 2 |
| Steam Forge Hammer | - | no free anvil |
| Steam Macerator | - | 32 clay dust -> 8 |
| Invar | 3 -> 4 | no free invar mining hammer |
| Steam Grinder / Oven | - | 8 bronze -> 4 each |
| Portable Cell | - | 4 certus -> 2 |
| Steam Compressor | - | wrought iron block -> 2 ingots |
| Backpacks | - | 4 leather -> 2 |
| Multiblock Tanks | - | no free coke oven, 16 bricks -> 8 |

### Guides (tips_and_tricks_2.snbt)
Beginner Ore Processing: 16 iron ore + 32 chalcopyrite ore -> 4 + 8.

## Tier 2: LV (done)

File: `chapters/lv__low_voltage.snbt`. Most LV quests are "build one machine", so effort
only changes where a count exists (sapphire dust 6 -> 8). Random bonus amounts are kept.

Removed (gave away the next step): free LV pump (Fluid Regulator), circuit (Robot Arm),
LV motor (Electric Pump), duplicate superconductor wire, 2 LV motors (Electrolyzer),
4 circuits + LV hull (Assembler), free MV circuit (Circuit Assembler).

Cut: small steel gears 4->2, aluminium dust 8->2, steel plates 4->2, steel rods 4->2,
redstone 16->4, EBF invar 16->4, coil quest ores 8+8 -> 2+2, green sapphire ore 12->4,
cactus 32->8, bricks 64->16, rubber logs 4->2, gallium dust 8->2, MV circuit quest
4 -> 2 basic circuits, aluminium dust quest 4->2.

## Tier 3: MV (done)

File: `chapters/mv__medium_voltage.snbt`, plus `reward_tables/hv.snbt` (stainless steel
quest choice: 24 -> 4 chromium or manganese dust; the HV chapter uses this table too).

Removed: free advanced integrated circuit (Multi Smelter), basic circuit (Distillery),
small gear extruder mold (gear mold kept).

Tasks: A Balanced Quest 64/32/64/64 -> 72/36/72/72 dusts (text now says 468 clay),
vanadium steel 4 -> 6, RAM chips 32 -> 36. Silicon wafers stay 16 (one boule makes 16).

Cut: pyrolyse oven 64 coal + 64 logs -> 16 + 16, MV battery hulls 4 -> 2,
blue steel 16 -> 4, annealed copper wire 24 -> 8, ULV casings 10 -> 4, soldering alloy
40 -> 8, salt ore 20 -> 4, glass vials 8 -> 4, travel anchors 3 -> 2.

## Tier 4: HV and up (done)

Chapters: `hv__high_voltage`, `ev__extreme_voltage`, `iv__insane_voltage`, `luv__ludicrous_voltage`,
`renewability_and_you`. Reward tables: `hv_components`, `titanium`, `platinum_group_processing`,
`distillation_tower` (and `hv` from Tier 3). ZPM, UV, coils, ore and guide chapters had nothing to change.

Removed: 6 free HV circuits (HV Machines), free HV lithium battery (HV Laser Engraver).

Tasks: HV hulls 6 -> 8, bauxite dust 15 -> 16, ender eyes 12 -> 14, blaze powder 12 -> 14,
carbon fibers 16 -> 20, uraninite 3 -> 4, plutonium 8 -> 10, rare earth 64 -> 72, cobblestone 64 -> 72.
Structural counts kept (cleanroom 50 glass, filter casings, fusion casings, quantum rings, coils).

Cut: bauxite ore 8 -> 2, topaz ore 24 -> 6, scheelite + tungstate ore 6 + 6 -> 2 + 2,
blank patterns 64 -> 16. Tables: chromium rods 12 -> 4 / electrum 32 -> 8; End bauxite/ilmenite
ore 12 -> 4; purified ores 20 -> 4 (cooperite 10 -> 2); distillation tower 4 -> 1 super tank /
16 -> 4 clean casings.

Text: "The End of an Era" no longer mentions Peaceful.

## Typo pass (all chapters)
seperate, compaired (x2), initally, signicant, apropriate, recieve/recieved/recieving, hundreth,
occurances, occuring, contamined, increse, rechargable, Enegy, Vanadiumsteel, "and and", "for for" (x2),
"can be complete with", and "a MV/HV/LV" -> "an MV/HV/LV" (21 places).
Name puns (Rhaggy, Sulfium Persodate, Assengers/Avemble) and modder names were left alone.

## Pack identity (gtceu.snbt)
- "Welcome to GregTech CEu!" -> "Welcome to Modern GT Lite!": new intro, plus a credits page for the
  GregTech Community Pack (LGPL-2.1) and the GTCEu team.
- "More mods?" -> "What's in this pack?": describes the included mods and their gating; nothing about adding mods.
- "What Else Can I Play?": new intro, added GT: New Horizons and the GregTech Community Pack.

## Redstone before Steel (2026-12-25)
Text only, no IDs, tasks or rewards changed.
- `stone_age`: Redstone moved to the level 2 ore list; the first Iron/Bronze Pickaxe quest names it.
- `steam_age`: Red Alloy explains that Pistons need it before Steel. Steam Macerator lists 2 Pistons and 2 Rubies
  and says it comes before the PBF. PBF and Fire It Twice say Stone Dust only comes from a Macerator.
  Both Steel Pickaxe texts no longer list Redstone.

## Mining level 4 (2026-12-26)
Text only, no IDs, tasks or rewards changed.
- `stone_age`, `pack_guide`: added level 4 (Ultimet, Tungstensteel, Netherite) for Platinum, Palladium and Naquadah.
- `ore_generation` (Naquadah, Sheldonite) and `ev__extreme_voltage` (Platinum) mention the level 4 pickaxe.
