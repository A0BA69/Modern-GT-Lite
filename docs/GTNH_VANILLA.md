# GTNH vanilla recipes in MGTL

Source: GTNH `NewHorizonsCoreMod` / `ScriptMinecraft.java` (master, pulled 2026-12-25).
Scripts: `kubejs/server_scripts/zz_gtnh/zz_gtnh_vanilla.js` (ported) and `zz_gtnh_vanilla_modern.js` (our designs for post-1.7.10 items).

## What was ported
- 161 crafting recipes (152 plus 9 wood recipes repeated for every vanilla and BOP wood: trapdoor, door, button, pressure plate, sign, boat).
- 39 GT machine recipes (assembler, alloy smelter, cutter, extractor, mixer).
- 1.7.10 ids were mapped to 1.20.1 (wool:14 to red_wool, stonebrick:1 to mossy_stone_bricks, and so on). Ore dictionary names became Forge tags; "AnyIron" accepts iron or wrought iron.

## Left out on purpose
- Already handled by our scripts: crafting table, chest, furnace, paper, book, bread, barrel, sticks, planks, fences and gates, beds, carpets, melon and pumpkin seeds, nether bricks. Torches are added on top of the resin torch.
- Needs a mod we don't have: Extra Utilities paintbrush recolouring (64 recipes), Railcraft rails (rail, detector, activator, powered), Carpenter's Blocks piston, Thaumcraft, Natura, Magic Bees, Botania, Blood Arsenal, Twilight Forest, IC2 resin torch, GTNH armour moulds.
- Kept from vanilla: bone block to bone meal, honey bottle to sugar.

## New vanilla items (our own GTNH-style designs)
Smoker, smithing table, grindstone, stonecutter, loom, cartography table, fletching table, composter, lectern, campfire, soul campfire, lantern, soul lantern, chain, scaffolding, end rod, chiseled bookshelf, beehive, observer, target, lightning rod, lodestone, shield, crossbow, spyglass, brush, hanging signs (3 per craft, needs a saw), and tinted glass (alloy smelter).

## Checking in game
The log lists anything that couldn't be added: search `latest.log` for `[GTNH vanilla]` and `[GTNH modern]`.
