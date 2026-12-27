# Modern GT Lite: playtest changes

Every fix, patch, hotfix and soft-lock found during the 1.2.0 playthrough (start to LV),
kept until the first public test release. When we ship, this list becomes the release notes.

**Types:** Fix (something broken or not as intended) · Balance (recipe or progression change) ·
Soft lock (the player could get stuck) · Hotfix (crash or urgent fix)

**Status:** Done (in the files, not yet checked in game) · Verified (checked in game) · Open

---

## 1.2.0 playthrough

| # | Type | Change | Files | Status |
|---|------|--------|-------|--------|
| 1 | Fix | Gravel no longer drops flint. Flint comes from crafting 3 gravel. | `kubejs/data/minecraft/loot_tables/blocks/gravel.json`, `stone_and_wood.js` | Verified |
| 2 | Fix | Sticks: 2 from planks by hand, 4 with a saw. | `wood.js` | Verified |
| 3 | Balance | Wooden tools can't be crafted, so flint tools come first. | `stone_and_wood.js` | Verified |
| 4 | Balance | Ore vein grid size back to 3. | `config/gtceu.yaml` | Verified |
| 5 | Balance | Rubber planks: 2 by hand, 4 with a saw, 6 + 2 wood pulp in the cutter. | `wood.js` | Verified |
| 6 | Balance | Torch: string, sticky resin and a stick make 2 torches (GTNH style). Old resin torch recipes removed. | `early_game_fixes.js` | Verified |
| 7 | Balance | Removed the single coated circuit board shapeless recipe. | `early_game_fixes.js` | Done |
| 8 | Balance | Rubber logs drop sticky resin 12% of the time, and only from natural (tree-grown) logs, not placed ones. | `kubejs/data/gtceu/loot_tables/blocks/rubber_log.json` | Done |
| 9 | Balance | Resistor: resin, fine copper wire, copper wire and coal/carbon dust (`RFR / WCW / _F_`), 1 per craft. | `early_game_fixes.js` | Verified |
| 10 | Balance | Removed the book recipe that used sticky resin. | `early_game_fixes.js` | Verified |
| 11 | Balance | Barrel: `PPP / RHR / PSP` with long iron rods, a hammer and resin. | `early_game_fixes.js` | Verified |
| 12 | Balance | Paper: chad between smooth stone slabs (2), or 8 wood pulp around a water bucket or TiC:NH water clay bucket (2 like GTNH, bucket returned). | `early_game_fixes.js` | Verified |
| 13 | Balance | Bread can't be crafted from `#forge:grain`. | `early_game_fixes.js` | Verified |
| 14 | Fix | Pam's fruit no longer floats when the leaves above it are broken. | `early_game_fixes.js` | Verified |
| 15 | Soft lock | Flint pickaxe couldn't mine goethite and other level-1 ores. Cause: A Tinkers' New Horizon adds its own tier tags (`tic3nh:needs_*_tool`) and a Copper tier. Ore tags rebuilt to GTNH levels: level 1 any pickaxe, level 2 Copper tier (bronze), level 3 Iron tier (steel), level 4 Diamond tier. | `stone_and_wood.js`, `config/betterharvestlevel/blocks_zz_gtnh.json` | Done (Copper tag name to confirm) |
| 16 | Balance | GT ore indicators: turned off, then back on by choice. | `config/gtceu.yaml` | Verified |
| 17 | Balance | GTNH's vanilla recipes ported: 161 crafting recipes (wood ones for every wood type) and 39 GT machine recipes. Details in `docs/GTNH_VANILLA.md`. | `zz_gtnh_vanilla.js` | Done |
| 18 | Balance | GTNH-style recipes for 31 vanilla items added after 1.7.10 (workstations, lanterns, chain, observer, shield, crossbow, hanging signs and more). | `zz_gtnh_vanilla_modern.js` | Done |
| 19 | Soft lock | Flint pickaxe still failed on level-1 ores: TiC:NH puts whole ore tags (`#forge:ores/goethite`) into its tier tags. Those nested tags are now removed too. | `stone_and_wood.js` | Done |
| 20 | Fix | Wrought iron parts GT doesn't make (springs, small gears) no longer show as a barrier in observer, crossbow, dispenser and similar recipes. | `zz_gtnh_vanilla.js`, `zz_gtnh_vanilla_modern.js` | Done |
| 21 | Balance | Workstations: smithing table needs steel plates and steel screws; screwdriver added to smithing table, grindstone, cartography and fletching tables; stonecutter uses iron screws; composter uses a saw and a screwdriver; lectern uses 1 screwdriver and 2 wood screws. | `zz_gtnh_vanilla_modern.js` | Done |
| 22 | Balance | Scaffolding uses sticks; brush uses a copper plate and a hammer; hanging signs give 1 per craft for every vanilla, BOP and Tinkers wood. | `zz_gtnh_vanilla_modern.js` | Done |
| 23 | Balance | Tinted glass: MV alloy smelter only, 1 glass + 4 amethyst. | `zz_gtnh_vanilla_modern.js` | Done |
| 24 | Balance | Hay bale: assembler only. GT Wood Plank (`gtceu:wood_plate`): saw + planks by hand, or 2 per plank in the cutter. GTNH door, trapdoor, sign and button recipes now cover Tinkers woods too. | `zz_gtnh_vanilla_modern.js`, `zz_gtnh_vanilla.js` | Done |
| 25 | Balance | Bone meal: 1 per bone. Bone block: MV compressor from 9 bone meal. Fossils and nether fossils no longer generate (new chunks only). | `zz_gtnh_vanilla*.js`, `kubejs/data/minecraft/worldgen/...` | Done |
| 26 | Balance | Vanilla tools and weapons use their normal recipes: `hardToolArmorRecipes` off and the GTNH tool recipes dropped (also affects armour, since GT uses one setting for both). | `config/gtceu.yaml`, `zz_gtnh_vanilla.js` | Done |
| 27 | Balance | Apotheosis: reforging table needs MV, augmenting table needs HV. | `apotheosis.js` | Done |
| 28 | Balance | Tinkers' armour (travelers, plate, slime) can't be crafted for now. | `zz_gtnh_vanilla_modern.js` | Done |
| 29 | Fix | Quests: "Charcoal?" asks for 64 logs; "Coke Oven" also asks for 25 Coke Oven Bricks and lists the clay and sand needed; "Onwards to the Age of Bronze!" task title now says 40 to match its count. | `config/ftbquests/quests/chapters/gtceu.snbt` | Done |
| 30 | Balance | Architect's Palette in pack style: metal blocks use GT plates, screws and bolts; nether brass, sunmetal and wardstone blends come from the mixer; nether brass ingots from the alloy smelter; boards and railings need a saw; twisted wood uses 2/4 planks and tiered fences; cage lanterns use GT rings and bolts; bread block is 1 per hay bale. | `architects_palette.js` | Done |
| 31 | Balance | GT mortars are made from plates instead of ingots or gems (the flint mortar still uses flint). | `zz_gtnh_vanilla_modern.js` | Done |
| 32 | Hotfix | Crash generating desert chunks ("Feature order cycle"): the two fossil overrides were identical, so the game saw one feature twice. They're now different no-op features. | `kubejs/data/minecraft/worldgen/placed_feature/fossil_*.json` | Done |
| 33 | Balance | Full quest set from Stone Age to UV: 220 new quests, new tabs (Stone Age, Coin Exchange, Goals, Playing Modern GT Lite), coins on every quest with real work, and no component as a reward before the player has crafted it. Existing quest IDs kept. Details in `QUEST_CHANGES.md`. | `config/ftbquests/quests/` (whole folder, `quests_all.zip`) | Done |
| 34 | Soft lock | Redstone, Diamond, Emerald, Platinum, Palladium and Naquadah ore are tagged for a Diamond-tier pickaxe, but GT Steel and GT Diamond pickaxes both count as Iron tier (harvest level 3 in GTCEu). Redstone may be unmineable until late, which blocks Red Alloy and LV circuits. Test: Steel Pickaxe on Redstone Ore. | `zz_gtnh/stone_and_wood.js` (`oresDiamond` tags) | Verified |
| 35 | Soft lock | Redstone Ore moved from steel level to bronze level (level 2). Red Alloy, Pistons and the Steam Macerator all come before the Primitive Blast Furnace, so Redstone couldn't wait for a Steel Pickaxe. Quest text updated. | `zz_gtnh/stone_and_wood.js`, `config/betterharvestlevel/blocks_zz_gtnh.json`, `stone_age.snbt`, `steam_age.snbt` | Done |
| 36 | Soft lock | Steam Macerator (LP) takes 2 Rubies instead of 2 Diamonds. Diamond Ore needs a Steel Pickaxe, but the PBF's Concrete needs Stone Dust and only a Macerator makes it. Its recycling recipe is removed because it still gave Diamond Dust. | `zz_gtnh/early_game_fixes.js`, `steam_age.snbt` | Done |
| 37 | Balance | Platinum, Palladium and Naquadah Ore need a level 4 pickaxe (GT Ultimet, Tungstensteel, Tungsten Carbide, HSS-E or Netherite) instead of Steel. Diamond and Emerald stay at steel level: LV and MV Macerators need Diamonds, and MV Emitters and Sensors need Emeralds. | `zz_gtnh/stone_and_wood.js`, `config/betterharvestlevel/blocks_zz_gtnh.json`, `stone_age.snbt`, `pack_guide.snbt`, `ore_generation.snbt`, `ev__extreme_voltage.snbt` | Done |
| 38 | Fix | Ore mining tags rebuilt from one place: the script now asks Forge for every tool tier's tag (this caught `tic3nh:needs_tin_tool`, which nothing removed), strips all of them from GT ores (including nested `#forge:ores/<material>` entries), then adds one tag per level using the same tier GT tools use. Audit: all 110 GT ore materials have a level, and the script, the BHL config and docs/ORE_MINING_LEVELS.md agree. | `stone_and_wood.js`, `docs/ORE_MINING_LEVELS.md` | Done |
| 39 | Balance | Quests follow the new ore levels and the real order before Steel. Four new quests: Deep Red (Redstone and Ruby), Push Comes to Shove (Pistons), Set in Stone (Concrete) and Level Four Unlocked. The steam machines now wait for Pistons, and the PBF for Firebricks and Concrete. Every vein quest lists the pickaxe each ore needs. Details in `QUEST_CHANGES.md`. | `steam_age.snbt`, `stone_age.snbt`, `ore_generation.snbt`, `pack_guide.snbt`, `ev__extreme_voltage.snbt` | Done |
| 40 | Balance | GTNH recipe cross-check. Extra torch recipes removed (vanilla coal 4, GT coal/charcoal dust 4, GT coke 8), so torches are coal 3, charcoal 2, lignite 1, coke 5, resin 2, sulfur 2, phosphorus 6 like GTNH. Seeds use a hammer: pumpkin gives 2, melon slice gives 1. | kubejs/server_scripts/zz_gtnh/early_game_fixes.js, vanilla_early_game.js | Done |
| 41 | Balance | More GTNH recipes. Book: string, paper, leather + glue bucket by hand, or GTCEu's ULV assembler recipe, so books come with LV glue. Pam's pot, skillet, saucepan and mixing bowl: GTNH iron plates/rods/rings/screws + bucket + hammer and file; bakeware and juicer: stainless steel (HV; juicer uses a stainless gear for GTNH's drill head). Tinkers grout by hand: 3 gravel, 3 sand, 2 clay dust, water bucket -> 4; LV mixer kept. | early_game_fixes.js, pams_harvestcraft.js, tinkers.js | Done, `gtceu:glue_bucket` ID confirmed by the Community Pack quest "Glued"; assembler book is GTCEu's own |
| 42 | Balance | Quests follow rows 40 and 41. Reading Is Power (Enchanting Table) moved from the Steam Age to LV, after Glued. Kitchen Confidential lists the new iron parts and needs the Bucket quest first. New HV quest The Great Greg Bake Off (Bakeware and Juicer), and the Balanced Diet goal now waits for it. Journey to the Nether pays 4 Obsidian instead of a Silk Touch book, because a Grindstone turns that into a Book before LV. Grout, Apotheosis and food guides updated. | `stone_age.snbt`, `steam_age.snbt`, `lv__low_voltage.snbt`, `hv__high_voltage.snbt`, `goals.snbt`, `pack_guide.snbt`, `tips_and_tricks_2.snbt` | Done |

## Open

- Row 35: check in game that a GT Bronze Pickaxe gets a drop from Redstone Ore.
- Row 36: check in EMI that the Steam Macerator shows one recipe, with 2 Rubies.
- Row 37: check in a creative test world (switch to survival to mine) that a GT Steel Pickaxe gets nothing from Platinum Ore and a GT Tungstensteel Pickaxe gets a drop.


## Not a pack bug

- EMI shows "Error Rendering" on Tinkers' casting and severing recipes (for example the blaze rod). Tinkers 3.12.1 calls newer JEI API methods that EMI 1.1.24's JEI bridge doesn't have yet. The recipes themselves work in game. Known issue until EMI or Tinkers updates.

- JVM crash (`EXCEPTION_ACCESS_VIOLATION` in `InventoryChangeTrigger`) when picking up wood: Java/JIT problem on the player's machine. Fix: use Temurin 17 and 8 GB RAM.
