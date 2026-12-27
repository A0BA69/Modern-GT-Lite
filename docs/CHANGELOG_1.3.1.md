# Modern GT Lite: changes since "Playtest fixes, GTNH vanilla recipes and full quest set"

This covers `docs/CHANGES.md` rows 35 to 44: ore mining levels, the order of things before steel,
a GTNH recipe cross-check, three GT config settings, and the quest updates that go with them.
Nothing here has been checked in game yet (all rows are "Done", not "Verified").

---

## Mining levels

**Rebuilt the ore mining tags from one place** (row 38)
- `stone_and_wood.js` now asks Forge for every tool tier's tag instead of using a hand-written list.
  That caught `tic3nh:needs_tin_tool`, which A Tinkers' New Horizon adds and nothing removed. It is
  the reason a Flint Pickaxe still couldn't mine Goethite.
- Every tier tag is stripped from every GT ore, including the nested `#forge:ores/<material>` entries,
  and then exactly one tag per level is added back, using the same tier GT tools look up.
- Audit: all 110 GT ore materials have a level, and the script, the Better Harvest Levels config and
  `docs/ORE_MINING_LEVELS.md` agree. The log prints `[ore levels]` lines on load.
- 104 of the 110 ores match GTNH. The differences are deliberate: Redstone (GTNH 4, ours 2),
  Diamond and Emerald (GTNH 4, ours 3), and Bornite, Chalcocite and Goethite (not ores in GTNH; ours 1).

**Redstone Ore at bronze level** (row 35, soft lock)
- Redstone Ore moved from steel level to bronze level (level 2).
- Red Alloy, Pistons and the Steam Macerator all come before the Primitive Blast Furnace, so Redstone
  couldn't wait for a Steel Pickaxe.

**Platinum, Palladium and Naquadah at level 4** (row 37)
- These need a level 4 pickaxe: GT Ultimet, Tungstensteel, Tungsten Carbide, HSS-E or Netherite.
- Diamond and Emerald stay at steel level, because LV and MV Macerators need Diamonds and
  MV Emitters and Sensors need Emeralds.

| Level | Tool | Examples |
|---|---|---|
| 1 | Flint | Coal, Copper, Goethite, Lead, Lapis, Cassiterite Sand... |
| 2 | Bronze, Iron | Iron, Hematite, Magnetite, Gold, Redstone, Ruby... |
| 3 | Steel, Diamond | Diamond, Emerald, Tin, Cassiterite, Tungstate... |
| 4 | Ultimet and up | Platinum, Palladium, Naquadah |

Full list: `docs/ORE_MINING_LEVELS.md` (new file).

---

## Before steel

**Steam Macerator uses Rubies** (row 36, soft lock)
- The LP Steam Macerator takes 2 Rubies instead of 2 Diamonds.
- Diamond Ore needs a Steel Pickaxe, but the PBF's Concrete needs Stone Dust, and only a Macerator
  makes it. The order is now: Redstone > Red Alloy > Piston > Steam Macerator > Stone Dust >
  Concrete > Firebricks > PBF > Steel.
- Its recycling recipe is removed, because it still gave Diamond Dust.

---

## GTNH recipe cross-check (rows 40 and 41)

Every custom recipe was compared with GTNH's source (NewHorizonsCoreMod and GT5-Unofficial).
Already the same as GTNH: coated board (3 per craft), resistor, planks (2 by hand, 4 with a saw),
sticks, carpets, paper (2), nether bricks, bread from dough only, crafting table, chest and furnace.

**Torches**
- Removed the extra recipes: vanilla coal torch (4), GT coal dust and charcoal dust torches (4 each),
  GT coke and coke dust torches (8 each).
- Torches per craft now match GTNH: coal 3, charcoal 2, lignite 1, coke 5, sticky resin 2,
  sulfur 2, phosphorus 6.

**Seeds**
- Pumpkin + hammer gives 2 Pumpkin Seeds. Melon Slice + hammer gives 1 Melon Seed.
  (Was a soft mallet, 1 seed.)

**Book**
- By hand: string, paper and leather in three columns, with a Glue Bucket (`gtceu:glue_bucket`).
- Or GTCEu's own ULV assembler recipe: 3 Paper, 1 Leather, 20 mB Glue.
- Glue comes from GT machines, so books now arrive at LV.

**Pam's HarvestCraft cooking tools**
- Pot, Skillet, Saucepan and Mixing Bowl use GTNH's recipes: iron plates, rods, rings and screws,
  a Bucket, a hammer and a file. Each has two layouts, with the hammer and file swapped.
- Bakeware and Juicer need Stainless Steel (HV). GTNH's Juicer uses a stainless drill head, which
  GTCEu Modern doesn't have, so a Stainless Steel Gear stands in.

**Tinkers' Grout**
- By hand: 3 Gravel, 3 Sand, 2 Clay Dust and a Water Bucket give 4 Grout.
- The LV Mixer recipe stays for bulk.

---

## GT settings (row 43)

Set on purpose in `config/gtceu.yaml`:
- `hardToolArmorRecipes: true`: vanilla tools and armour use GT's harder recipes (plates, hammer,
  file). This reverses row 26.
- `casingsPerCraft: 1`
- `requireGTToolsForBlocks: true`
- `shouldWeatherOrTerrainExplosion: true`

---

## Quests (rows 39, 42 and 44)

Quest IDs are unchanged, so existing worlds keep their progress. Details are in
`config/ftbquests/QUEST_CHANGES.md`.

**New ore levels and the order before steel** (row 39)
- Four new quests: Deep Red (Redstone and Ruby), Push Comes to Shove (Pistons),
  Set in Stone (Concrete) and Level Four Unlocked.
- The steam machines now wait for Pistons, and the PBF waits for Firebricks and Concrete.
- Every ore vein quest lists the pickaxe each ore needs.

**GTNH recipes** (row 42)
- Reading Is Power (Enchanting Table) moved from the Steam Age to LV, after Glued.
- Kitchen Confidential lists the new iron parts and needs the Bucket quest first.
- New HV quest: The Great Greg Bake Off (Bakeware and Juicer). The Balanced Diet goal now waits for it.
- Journey to the Nether pays 4 Obsidian instead of a Silk Touch book, because a Grindstone turns that
  into a Book before LV.
- Grout, Apotheosis and food guides updated.

**GT settings** (row 44)
- Level Two Unlocked now follows Important Tools, because every pickaxe needs a File.
- The EBF shopping list asks for 64 Invar (was 36), since a Casing costs 10 Ingots at one per craft.
- New warnings: a Pickaxe destroys GT machines, casings and cables, and electric machines explode
  in rain or next to fluids.

**Pack identity**
- The quest book title is now "Modern GT Lite" (was "GregTech Community Pack").

---

## Pack housekeeping
- Removed `config/ftbquests/quests.zip`, an old quest backup that was being exported with the pack.
- `packwiz refresh`.

## Still to check in game
- Flint Pickaxe on Goethite, Bronze Pickaxe on Redstone, Steel Pickaxe fails on Platinum.
- `[ore levels]` lines in the KubeJS server log.
- Torch, seed, book, Pam's tool and grout recipes in EMI.
- The moved and new quests unlock in the right order.
