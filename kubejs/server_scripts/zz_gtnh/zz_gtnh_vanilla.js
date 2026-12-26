// ===================================================================
// GTNH VANILLA RECIPES
// Generated from GTNH's NewHorizonsCoreMod ScriptMinecraft.java (master),
// translated to 1.20.1 item ids, Forge tags and GTCEu machines.
// Loads last (zz_), so it replaces the crafting-table recipes of every
// vanilla item it covers. Items our own scripts already handle (crafting
// table, chest, furnace, paper, book, bread, barrel, sticks, planks,
// fences, beds, carpets, seeds, nether bricks) are left out on purpose.
// Torches are added without removing anything, so the resin torch stays.
// Anything whose ingredient doesn't exist in the pack is skipped and
// listed in the log as "[GTNH vanilla] skipped".
// Mods GTNH used that we don't have (Railcraft rails, Extra Utilities
// paintbrush, Thaumcraft, Natura...) were dropped, see docs/GTNH_VANILLA.md
// ===================================================================

// [type, output, count, pattern|inputs, key]
const gtnhVanillaCrafting = [
    ["shaped", "minecraft:trapped_chest", 1, [" A ", "BCB", " D "], {"A": "minecraft:tripwire_hook", "B": ["#forge:screws/iron", "#forge:screws/wrought_iron"], "C": "minecraft:chest", "D": "#forge:tools/screwdrivers"}],
    ["shaped", "minecraft:dispenser", 1, ["ABA", "CDC", "EFE"], {"A": "#forge:cobblestone", "B": ["#forge:rings/iron", "#forge:rings/wrought_iron"], "C": "#forge:springs/iron", "D": "minecraft:string", "E": ["#forge:small_gears/iron", "#forge:small_gears/wrought_iron"], "F": "#forge:rods/red_alloy"}],
    ["shaped", "minecraft:dropper", 1, ["ABA", "CDC", "EFE"], {"A": "#forge:cobblestone", "B": ["#forge:rings/iron", "#forge:rings/wrought_iron"], "C": "#forge:small_springs/iron", "D": "minecraft:string", "E": ["#forge:small_gears/iron", "#forge:small_gears/wrought_iron"], "F": "#forge:rods/red_alloy"}],
    ["shaped", "minecraft:sticky_piston", 1, [" A ", " B ", " C "], {"A": "#forge:tools/mallets", "B": "#forge:slimeballs", "C": "minecraft:piston"}],
    ["shaped", "minecraft:note_block", 1, ["AAA", "BCB", "ADA"], {"A": "#minecraft:planks", "B": "minecraft:iron_bars", "C": "#forge:gears/wood", "D": "#forge:rods/red_alloy"}],
    ["shaped", "minecraft:jukebox", 1, ["ABA", "CDC", "AEA"], {"A": "#minecraft:logs", "B": "#forge:bolts/diamond", "C": "minecraft:note_block", "D": "#minecraft:music_discs", "E": ["#forge:gears/iron", "#forge:gears/wrought_iron"]}],
    ["shaped", "minecraft:stone_pressure_plate", 2, ["ABA", "CDC", "AEA"], {"A": "#forge:screws/iron", "B": "#forge:tools/hammers", "C": "minecraft:smooth_stone_slab", "D": ["#forge:springs/iron", "#forge:springs/wrought_iron"], "E": "#forge:tools/screwdrivers"}],
    ["shaped", "minecraft:torch", 3, ["A ", "B "], {"A": "minecraft:coal", "B": "#forge:rods/wooden"}],
    ["shaped", "minecraft:torch", 2, ["A ", "B "], {"A": "minecraft:charcoal", "B": "#forge:rods/wooden"}],
    ["shaped", "minecraft:torch", 1, ["A ", "B "], {"A": "#forge:gems/lignite", "B": "#forge:rods/wooden"}],
    ["shaped", "minecraft:torch", 5, ["A ", "B "], {"A": "#forge:gems/coke", "B": "#forge:rods/wooden"}],
    ["shaped", "minecraft:stone_button", 2, ["AB"], {"A": "#forge:tools/saws", "B": "minecraft:stone_pressure_plate"}],
    ["shaped", "minecraft:redstone_torch", 1, ["A ", "B "], {"A": "#forge:dusts/redstone", "B": "minecraft:torch"}],
    ["shaped", "minecraft:ladder", 2, ["ABA", "CDC", "AEA"], {"A": "#forge:rods/wooden", "B": "#forge:tools/screwdrivers", "C": "minecraft:string", "D": "#forge:screws/wood", "E": "#forge:tools/mallets"}],
    ["shaped", "minecraft:ladder", 4, ["ABA", "CDC", "AEA"], {"A": "#forge:rods/wooden", "B": "#forge:tools/screwdrivers", "C": "minecraft:string", "D": ["#forge:screws/iron", "#forge:screws/wrought_iron"], "E": "#forge:tools/mallets"}],
    ["shaped", "minecraft:ladder", 8, ["ABA", "CDC", "AEA"], {"A": "#forge:rods/wooden", "B": "#forge:tools/screwdrivers", "C": "minecraft:string", "D": "#forge:screws/steel", "E": "#forge:tools/mallets"}],
    ["shaped", "minecraft:redstone_lamp", 1, ["AAA", "ABA", "ACA"], {"A": "minecraft:glass_pane", "B": "minecraft:glowstone", "C": "#forge:rods/red_alloy"}],
    ["shaped", "minecraft:tripwire_hook", 1, ["ABA", "CBC", " C "], {"A": ["#forge:rings/iron", "#forge:rings/wrought_iron"], "B": "#forge:rods/wooden", "C": "minecraft:string"}],
    ["shaped", "minecraft:anvil", 1, ["AAA", "BAB", "CAC"], {"A": "#forge:storage_blocks/iron", "B": ["#forge:screws/iron", "#forge:screws/wrought_iron"], "C": ["#forge:plates/iron", "#forge:plates/wrought_iron"]}],
    ["shaped", "minecraft:daylight_detector", 1, ["AAA", "BCB", "DED"], {"A": "#forge:glass_panes", "B": "#forge:plates/nether_quartz", "C": "#forge:plates/certus_quartz", "D": "#minecraft:wooden_slabs", "E": "#forge:rods/red_alloy"}],
    ["shaped", "minecraft:hopper", 1, ["ABA", "ACA", "DAE"], {"A": ["#forge:plates/iron", "#forge:plates/wrought_iron"], "B": "minecraft:chest", "C": ["#forge:gears/iron", "#forge:gears/wrought_iron"], "D": "#forge:tools/hammers", "E": "#forge:tools/files"}],
    ["shaped", "minecraft:white_wool", 1, ["A A", " A ", "A A"], {"A": "minecraft:string"}],
    ["shaped", "minecraft:diamond_helmet", 1, ["AAA", "ABA", "   "], {"A": "#forge:plates/diamond", "B": "#forge:tools/hammers"}],
    ["shaped", "minecraft:diamond_chestplate", 1, ["ABA", "AAA", "AAA"], {"A": "#forge:plates/diamond", "B": "#forge:tools/hammers"}],
    ["shaped", "minecraft:diamond_leggings", 1, ["AAA", "ABA", "A A"], {"A": "#forge:plates/diamond", "B": "#forge:tools/hammers"}],
    ["shaped", "minecraft:diamond_boots", 1, ["A A", "ABA", "   "], {"A": "#forge:plates/diamond", "B": "#forge:tools/hammers"}],
    ["shaped", "minecraft:iron_horse_armor", 1, ["ABC", "DED", "FGF"], {"A": "#forge:tools/hammers", "B": "#forge:tools/screwdrivers", "C": "minecraft:iron_helmet", "D": "#forge:plates/iron", "E": "minecraft:iron_chestplate", "F": "minecraft:iron_leggings", "G": "#forge:screws/iron"}],
    ["shaped", "minecraft:golden_horse_armor", 1, ["ABC", "DED", "FGF"], {"A": "#forge:tools/hammers", "B": "#forge:tools/screwdrivers", "C": "minecraft:golden_helmet", "D": "#forge:plates/gold", "E": "minecraft:golden_chestplate", "F": "minecraft:golden_leggings", "G": "#forge:screws/gold"}],
    ["shaped", "minecraft:diamond_horse_armor", 1, ["ABC", "DED", "FGF"], {"A": "#forge:tools/hammers", "B": "#forge:tools/screwdrivers", "C": "minecraft:diamond_helmet", "D": "#forge:plates/diamond", "E": "minecraft:diamond_chestplate", "F": "minecraft:diamond_leggings", "G": "#forge:screws/diamond"}],
    ["shaped", "minecraft:saddle", 1, ["AAA", "ABA", "CDC"], {"A": "#forge:leather", "B": "#minecraft:wool_carpets", "C": ["#forge:rings/iron", "#forge:rings/wrought_iron"], "D": "minecraft:string"}],
    ["shaped", "minecraft:clock", 1, ["ABA", "CDC", "EFG"], {"A": "#forge:rings/gold", "B": "#forge:plates/gold", "C": "#forge:bolts/gold", "D": "minecraft:comparator", "E": "#forge:tools/screwdrivers", "F": "#forge:screws/gold", "G": "#forge:tools/wrenches"}],
    ["shaped", "minecraft:compass", 1, ["ABC", "DED", "FGA"], {"A": "#forge:screws/iron", "B": "#forge:glass_panes", "C": "#forge:bolts/iron", "D": "#forge:rings/zinc", "E": "#forge:plates/iron", "F": "#forge:bolts/red_alloy", "G": "#forge:tools/screwdrivers"}],
    ["shaped", "minecraft:clay", 2, ["AAA", "ABA", "AAA"], {"A": "minecraft:clay_ball", "B": "minecraft:water_bucket"}],
    ["shaped", "minecraft:clay", 2, ["AAA", "ABA", "AAA"], {"A": "minecraft:clay_ball", "B": "tic3nh:water_clay_bucket"}],
    ["shaped", "minecraft:chest_minecart", 1, ["ABC", " D ", " E "], {"A": "#forge:tools/hammers", "B": "minecraft:chest", "C": "#forge:tools/wrenches", "D": "minecraft:minecart", "E": "#forge:tools/screwdrivers"}],
    ["shaped", "minecraft:furnace_minecart", 1, ["ABC", " D ", " E "], {"A": "#forge:tools/hammers", "B": "minecraft:furnace", "C": "#forge:tools/wrenches", "D": "minecraft:minecart", "E": "#forge:tools/screwdrivers"}],
    ["shaped", "minecraft:hopper_minecart", 1, ["ABC", " D ", " E "], {"A": "#forge:tools/hammers", "B": "minecraft:hopper", "C": "#forge:tools/wrenches", "D": "minecraft:minecart", "E": "#forge:tools/screwdrivers"}],
    ["shaped", "minecraft:lead", 1, ["AAA", "ABA", "AAA"], {"A": "minecraft:string", "B": "#forge:slimeballs"}],
    ["shaped", "minecraft:pumpkin_pie", 1, ["ABC", "BC ", "C  "], {"A": "#forge:tools/rolling_pins", "B": "minecraft:pumpkin", "C": "minecraft:sugar"}],
    ["shaped", "minecraft:comparator", 1, ["ABA", "BCB", "DED"], {"A": "#forge:screws/iron", "B": "minecraft:redstone_torch", "C": "#forge:plates/nether_quartz", "D": "minecraft:stone_pressure_plate", "E": "#forge:tools/screwdrivers"}],
    ["shaped", "minecraft:comparator", 1, ["ABA", "BCB", "DED"], {"A": "#forge:screws/iron", "B": "minecraft:redstone_torch", "C": "#forge:plates/certus_quartz", "D": "minecraft:stone_pressure_plate", "E": "#forge:tools/screwdrivers"}],
    ["shaped", "minecraft:comparator", 1, ["ABA", "BCB", "DED"], {"A": "#forge:screws/iron", "B": "minecraft:redstone_torch", "C": "#forge:plates/charged_certus_quartz", "D": "minecraft:stone_pressure_plate", "E": "#forge:tools/screwdrivers"}],
    ["shaped", "minecraft:comparator", 1, ["ABA", "BCB", "DED"], {"A": "#forge:screws/iron", "B": "minecraft:redstone_torch", "C": "#forge:plates/quartzite", "D": "minecraft:stone_pressure_plate", "E": "#forge:tools/screwdrivers"}],
    ["shaped", "minecraft:repeater", 1, ["A A", "BCB", "DED"], {"A": "#forge:screws/iron", "B": "minecraft:redstone_torch", "C": "#forge:tools/screwdrivers", "D": "minecraft:stone_pressure_plate", "E": "#forge:rods/red_alloy"}],
    ["shaped", "minecraft:item_frame", 1, ["ABA", "CDC", "CCC"], {"A": "minecraft:string", "B": ["#forge:rings/iron", "#forge:rings/wrought_iron"], "C": "#forge:rods/wooden", "D": "#forge:leather"}],
    ["shaped", "minecraft:fishing_rod", 1, ["  A", " AB", "ACD"], {"A": "#forge:rods/long/wood", "B": "minecraft:string", "C": "#forge:tools/wire_cutters", "D": ["#forge:rings/iron", "#forge:rings/wrought_iron"]}],
    ["shaped", "minecraft:stone_brick_stairs", 4, ["A  ", "AA ", "AAA"], {"A": "minecraft:stone_bricks"}],
    ["shaped", "minecraft:bricks", 2, ["AAA", "ABA", "AAA"], {"A": "minecraft:brick", "B": "minecraft:water_bucket"}],
    ["shaped", "minecraft:bricks", 2, ["AAA", "ABA", "AAA"], {"A": "minecraft:brick", "B": "tic3nh:water_clay_bucket"}],
    ["shaped", "minecraft:iron_door", 1, ["ABC", "ADE", "AAF"], {"A": ["#forge:plates/iron", "#forge:plates/wrought_iron"], "B": "minecraft:iron_bars", "C": "#forge:tools/hammers", "D": "#forge:rings/steel", "E": "#forge:screws/steel", "F": "#forge:tools/screwdrivers"}],
    ["shaped", "minecraft:iron_door", 1, ["ABC", "ADE", "AAF"], {"A": ["#forge:plates/iron", "#forge:plates/wrought_iron"], "B": "minecraft:iron_bars", "C": "#forge:tools/screwdrivers", "D": "#forge:rings/steel", "E": "#forge:screws/steel", "F": "#forge:tools/hammers"}],
    ["shaped", "minecraft:painting", 1, ["ABA", "CDC", "CCC"], {"A": "minecraft:string", "B": ["#forge:rings/iron", "#forge:rings/wrought_iron"], "C": "#forge:rods/wooden", "D": "#minecraft:wool_carpets"}],
    ["shaped", "minecraft:flint_and_steel", 1, [" A ", " B ", " C "], {"A": "#forge:small_gears/steel", "B": "minecraft:flint", "C": "#forge:small_springs/steel"}],
    ["shaped", "minecraft:shears", 1, ["ABA", "CDE", "FGF"], {"A": "#forge:plates/iron", "B": "#forge:screws/iron", "C": "#forge:tools/hammers", "D": "#forge:rings/iron", "E": "#forge:tools/files", "F": "#forge:rods/wooden", "G": "#forge:tools/screwdrivers"}],
    ["shaped", "minecraft:mossy_cobblestone", 1, ["AAA", "ABA", "AAA"], {"A": "minecraft:moss_block", "B": "minecraft:cobblestone"}],
    ["shaped", "minecraft:bookshelf", 1, ["AAA", "BBB", "AAA"], {"A": "#forge:plates/wood", "B": "minecraft:book"}],
    ["shaped", "minecraft:gold_nugget", 9, ["AB ", "   ", "   "], {"A": "#forge:tools/saws", "B": "#forge:ingots/gold"}],
    ["shapeless", "minecraft:jack_o_lantern", 1, ["minecraft:pumpkin", "minecraft:torch", "#forge:tools/knives"]],
    ["shapeless", "minecraft:glass_pane", 2, ["#forge:tools/saws", "#forge:glass"]],
    ["shapeless", "minecraft:lever", 1, ["#forge:rods/wooden", "minecraft:stone_button"]],
    ["shapeless", "minecraft:white_wool", 1, ["#minecraft:wool", "#forge:dyes/white"]],
    ["shapeless", "minecraft:orange_wool", 1, ["#minecraft:wool", "#forge:dyes/orange"]],
    ["shapeless", "minecraft:magenta_wool", 1, ["#minecraft:wool", "#forge:dyes/magenta"]],
    ["shapeless", "minecraft:light_blue_wool", 1, ["#minecraft:wool", "#forge:dyes/light_blue"]],
    ["shapeless", "minecraft:yellow_wool", 1, ["#minecraft:wool", "#forge:dyes/yellow"]],
    ["shapeless", "minecraft:lime_wool", 1, ["#minecraft:wool", "#forge:dyes/lime"]],
    ["shapeless", "minecraft:pink_wool", 1, ["#minecraft:wool", "#forge:dyes/pink"]],
    ["shapeless", "minecraft:gray_wool", 1, ["#minecraft:wool", "#forge:dyes/gray"]],
    ["shapeless", "minecraft:light_gray_wool", 1, ["#minecraft:wool", "#forge:dyes/light_gray"]],
    ["shapeless", "minecraft:cyan_wool", 1, ["#minecraft:wool", "#forge:dyes/cyan"]],
    ["shapeless", "minecraft:purple_wool", 1, ["#minecraft:wool", "#forge:dyes/purple"]],
    ["shapeless", "minecraft:blue_wool", 1, ["#minecraft:wool", "#forge:dyes/blue"]],
    ["shapeless", "minecraft:brown_wool", 1, ["#minecraft:wool", "#forge:dyes/brown"]],
    ["shapeless", "minecraft:green_wool", 1, ["#minecraft:wool", "#forge:dyes/green"]],
    ["shapeless", "minecraft:red_wool", 1, ["#minecraft:wool", "#forge:dyes/red"]],
    ["shapeless", "minecraft:black_wool", 1, ["#minecraft:wool", "#forge:dyes/black"]],
    ["shapeless", "minecraft:white_stained_glass", 1, ["#forge:glass", "#forge:dyes/white"]],
    ["shapeless", "minecraft:orange_stained_glass", 1, ["#forge:glass", "#forge:dyes/orange"]],
    ["shapeless", "minecraft:magenta_stained_glass", 1, ["#forge:glass", "#forge:dyes/magenta"]],
    ["shapeless", "minecraft:light_blue_stained_glass", 1, ["#forge:glass", "#forge:dyes/light_blue"]],
    ["shapeless", "minecraft:yellow_stained_glass", 1, ["#forge:glass", "#forge:dyes/yellow"]],
    ["shapeless", "minecraft:lime_stained_glass", 1, ["#forge:glass", "#forge:dyes/lime"]],
    ["shapeless", "minecraft:pink_stained_glass", 1, ["#forge:glass", "#forge:dyes/pink"]],
    ["shapeless", "minecraft:gray_stained_glass", 1, ["#forge:glass", "#forge:dyes/gray"]],
    ["shapeless", "minecraft:light_gray_stained_glass", 1, ["#forge:glass", "#forge:dyes/light_gray"]],
    ["shapeless", "minecraft:cyan_stained_glass", 1, ["#forge:glass", "#forge:dyes/cyan"]],
    ["shapeless", "minecraft:purple_stained_glass", 1, ["#forge:glass", "#forge:dyes/purple"]],
    ["shapeless", "minecraft:blue_stained_glass", 1, ["#forge:glass", "#forge:dyes/blue"]],
    ["shapeless", "minecraft:brown_stained_glass", 1, ["#forge:glass", "#forge:dyes/brown"]],
    ["shapeless", "minecraft:green_stained_glass", 1, ["#forge:glass", "#forge:dyes/green"]],
    ["shapeless", "minecraft:red_stained_glass", 1, ["#forge:glass", "#forge:dyes/red"]],
    ["shapeless", "minecraft:black_stained_glass", 1, ["#forge:glass", "#forge:dyes/black"]],
    ["shapeless", "minecraft:white_stained_glass_pane", 1, ["#forge:glass_panes", "#forge:dyes/white"]],
    ["shapeless", "minecraft:orange_stained_glass_pane", 1, ["#forge:glass_panes", "#forge:dyes/orange"]],
    ["shapeless", "minecraft:magenta_stained_glass_pane", 1, ["#forge:glass_panes", "#forge:dyes/magenta"]],
    ["shapeless", "minecraft:light_blue_stained_glass_pane", 1, ["#forge:glass_panes", "#forge:dyes/light_blue"]],
    ["shapeless", "minecraft:yellow_stained_glass_pane", 1, ["#forge:glass_panes", "#forge:dyes/yellow"]],
    ["shapeless", "minecraft:lime_stained_glass_pane", 1, ["#forge:glass_panes", "#forge:dyes/lime"]],
    ["shapeless", "minecraft:pink_stained_glass_pane", 1, ["#forge:glass_panes", "#forge:dyes/pink"]],
    ["shapeless", "minecraft:gray_stained_glass_pane", 1, ["#forge:glass_panes", "#forge:dyes/gray"]],
    ["shapeless", "minecraft:light_gray_stained_glass_pane", 1, ["#forge:glass_panes", "#forge:dyes/light_gray"]],
    ["shapeless", "minecraft:cyan_stained_glass_pane", 1, ["#forge:glass_panes", "#forge:dyes/cyan"]],
    ["shapeless", "minecraft:purple_stained_glass_pane", 1, ["#forge:glass_panes", "#forge:dyes/purple"]],
    ["shapeless", "minecraft:blue_stained_glass_pane", 1, ["#forge:glass_panes", "#forge:dyes/blue"]],
    ["shapeless", "minecraft:brown_stained_glass_pane", 1, ["#forge:glass_panes", "#forge:dyes/brown"]],
    ["shapeless", "minecraft:green_stained_glass_pane", 1, ["#forge:glass_panes", "#forge:dyes/green"]],
    ["shapeless", "minecraft:red_stained_glass_pane", 1, ["#forge:glass_panes", "#forge:dyes/red"]],
    ["shapeless", "minecraft:black_stained_glass_pane", 1, ["#forge:glass_panes", "#forge:dyes/black"]],
    ["shapeless", "minecraft:white_terracotta", 1, ["minecraft:terracotta", "#forge:dyes/white"]],
    ["shapeless", "minecraft:orange_terracotta", 1, ["minecraft:terracotta", "#forge:dyes/orange"]],
    ["shapeless", "minecraft:magenta_terracotta", 1, ["minecraft:terracotta", "#forge:dyes/magenta"]],
    ["shapeless", "minecraft:light_blue_terracotta", 1, ["minecraft:terracotta", "#forge:dyes/light_blue"]],
    ["shapeless", "minecraft:yellow_terracotta", 1, ["minecraft:terracotta", "#forge:dyes/yellow"]],
    ["shapeless", "minecraft:lime_terracotta", 1, ["minecraft:terracotta", "#forge:dyes/lime"]],
    ["shapeless", "minecraft:pink_terracotta", 1, ["minecraft:terracotta", "#forge:dyes/pink"]],
    ["shapeless", "minecraft:gray_terracotta", 1, ["minecraft:terracotta", "#forge:dyes/gray"]],
    ["shapeless", "minecraft:light_gray_terracotta", 1, ["minecraft:terracotta", "#forge:dyes/light_gray"]],
    ["shapeless", "minecraft:cyan_terracotta", 1, ["minecraft:terracotta", "#forge:dyes/cyan"]],
    ["shapeless", "minecraft:purple_terracotta", 1, ["minecraft:terracotta", "#forge:dyes/purple"]],
    ["shapeless", "minecraft:blue_terracotta", 1, ["minecraft:terracotta", "#forge:dyes/blue"]],
    ["shapeless", "minecraft:brown_terracotta", 1, ["minecraft:terracotta", "#forge:dyes/brown"]],
    ["shapeless", "minecraft:green_terracotta", 1, ["minecraft:terracotta", "#forge:dyes/green"]],
    ["shapeless", "minecraft:red_terracotta", 1, ["minecraft:terracotta", "#forge:dyes/red"]],
    ["shapeless", "minecraft:black_terracotta", 1, ["minecraft:terracotta", "#forge:dyes/black"]],
    ["shapeless", "minecraft:sugar", 1, ["#forge:tools/mortars", "minecraft:sugar_cane"]],
    ["shapeless", "minecraft:melon_slice", 6, ["#forge:tools/knives", "minecraft:melon"]],
    ["shapeless", "minecraft:gunpowder", 1, ["#forge:small_dusts/gunpowder", "#forge:small_dusts/gunpowder", "#forge:small_dusts/gunpowder", "#forge:small_dusts/gunpowder"]],
    ["shapeless", "gtceu:dough", 1, ["tic3nh:water_clay_bucket", "#forge:dusts/wheat"]],
    ["shapeless", "minecraft:bone_meal", 1, ["minecraft:bone", "#forge:tools/mortars"]],
    ["shapeless", "minecraft:flower_pot", 1, ["#forge:tools/files", "tic3nh:clay_bucket"]],
    ["shapeless", "minecraft:smooth_stone_slab", 1, ["#forge:tools/saws", "minecraft:smooth_stone"]],
    ["shapeless", "minecraft:cobblestone_slab", 1, ["#forge:tools/saws", "minecraft:cobblestone"]],
    ["shapeless", "minecraft:mossy_cobblestone_slab", 1, ["#forge:tools/saws", "minecraft:mossy_cobblestone"]],
    ["shapeless", "minecraft:stone_brick_slab", 1, ["#forge:tools/saws", "minecraft:stone_bricks"]],
    ["shapeless", "minecraft:mossy_stone_brick_slab", 1, ["#forge:tools/saws", "minecraft:mossy_stone_bricks"]],
    ["shapeless", "minecraft:stone_brick_slab", 1, ["#forge:tools/saws", "minecraft:cracked_stone_bricks"]],
    ["shapeless", "minecraft:stone_brick_slab", 1, ["#forge:tools/saws", "minecraft:chiseled_stone_bricks"]],
    ["shapeless", "minecraft:sandstone_slab", 1, ["#forge:tools/saws", "minecraft:sandstone"]],
    ["shapeless", "minecraft:sandstone_slab", 1, ["#forge:tools/saws", "minecraft:chiseled_sandstone"]],
    ["shapeless", "minecraft:cut_sandstone_slab", 1, ["#forge:tools/saws", "minecraft:cut_sandstone"]],
    ["shapeless", "minecraft:brick_slab", 1, ["#forge:tools/saws", "minecraft:bricks"]],
    ["shapeless", "minecraft:quartz_slab", 1, ["#forge:tools/saws", "#forge:storage_blocks/quartz"]],
]

// Same, but {planks}, {slab}, {trapdoor}, {pressure_plate} and the output
// are filled in for every wood type.
const gtnhVanillaWoodCrafting = [
    ["shaped", "{trapdoor}", 1, ["ABA", "BCB", "ABA"], {"A": "{slab}", "B": "#forge:rods/wooden", "C": "minecraft:flint"}],
    ["shaped", "{trapdoor}", 2, ["ABA", "BCB", "ABA"], {"A": "{slab}", "B": "#forge:rods/wooden", "C": ["#forge:screws/iron", "#forge:screws/wrought_iron"]}],
    ["shaped", "{trapdoor}", 3, ["ABA", "BCB", "ABA"], {"A": "{slab}", "B": "#forge:rods/wooden", "C": "#forge:screws/steel"}],
    ["shaped", "{pressure_plate}", 2, ["ABA", "CDC", "AEA"], {"A": "#forge:screws/wood", "B": "#forge:tools/hammers", "C": "{planks}", "D": ["#forge:springs/iron", "#forge:springs/wrought_iron"], "E": "#forge:tools/screwdrivers"}],
    ["shaped", "{button}", 2, ["AB"], {"A": "#forge:tools/saws", "B": "{pressure_plate}"}],
    ["shaped", "{door}", 1, ["ABC", "DEC", "FCC"], {"A": "#forge:tools/screwdrivers", "B": "{trapdoor}", "C": "{planks}", "D": ["#forge:screws/iron", "#forge:screws/wrought_iron"], "E": ["#forge:rings/iron", "#forge:rings/wrought_iron"], "F": "#forge:tools/saws"}],
    ["shaped", "{door}", 1, ["ABC", "DEC", "FCC"], {"A": "#forge:tools/screwdrivers", "B": "{trapdoor}", "C": "{planks}", "D": "#forge:screws/copper", "E": "#forge:rings/copper", "F": "#forge:tools/saws"}],
    ["shaped", "{sign}", 3, ["AAA", "AAA", " B "], {"A": "{planks}", "B": "#forge:rods/wooden"}],
    ["shaped", "{boat}", 1, ["A A", "ABA", "CCC"], {"A": "{planks}", "B": "#forge:tools/knives", "C": "{slab}"}],
]

const gtnhVanillaMachines = [
    {"type": "extractor", "inputs": ["minecraft:hay_block"], "notConsumable": [], "outputs": ["9x minecraft:wheat"], "fluidIn": [], "fluidOut": [], "circuit": null, "duration": 300, "eut": 2},
    {"type": "alloy_smelter", "inputs": ["minecraft:clay_ball"], "notConsumable": ["gtceu:ingot_casting_mold"], "outputs": ["minecraft:brick"], "fluidIn": [], "fluidOut": [], "circuit": null, "duration": 200, "eut": 2},
    {"type": "alloy_smelter", "inputs": ["#forge:dusts/netherrack"], "notConsumable": ["gtceu:ingot_casting_mold"], "outputs": ["minecraft:nether_brick"], "fluidIn": [], "fluidOut": [], "circuit": null, "duration": 200, "eut": 2},
    {"type": "assembler", "inputs": ["9x minecraft:wheat", "2x minecraft:string"], "notConsumable": [], "outputs": ["minecraft:hay_block"], "fluidIn": [], "fluidOut": [], "circuit": null, "duration": 200, "eut": 30},
    {"type": "assembler", "inputs": ["#forge:rods/wooden", "#forge:dusts/charcoal"], "notConsumable": [], "outputs": ["4x minecraft:torch"], "fluidIn": [], "fluidOut": [], "circuit": null, "duration": 100, "eut": 4},
    {"type": "assembler", "inputs": ["#forge:rods/wooden", "#forge:dusts/coal"], "notConsumable": [], "outputs": ["6x minecraft:torch"], "fluidIn": [], "fluidOut": [], "circuit": null, "duration": 100, "eut": 4},
    {"type": "assembler", "inputs": ["6x #minecraft:planks", "3x minecraft:book"], "notConsumable": [], "outputs": ["minecraft:bookshelf"], "fluidIn": [], "fluidOut": [], "circuit": 1, "duration": 300, "eut": 15},
    {"type": "assembler", "inputs": ["#minecraft:logs", "2x minecraft:flint"], "notConsumable": [], "outputs": ["minecraft:crafting_table"], "fluidIn": [], "fluidOut": [], "circuit": null, "duration": 200, "eut": 4},
    {"type": "assembler", "inputs": ["2x #minecraft:logs", "2x #minecraft:planks"], "notConsumable": [], "outputs": ["minecraft:chest"], "fluidIn": [], "fluidOut": [], "circuit": 2, "duration": 100, "eut": 30},
    {"type": "assembler", "inputs": ["#forge:rods/wooden", "minecraft:stone_button"], "notConsumable": [], "outputs": ["minecraft:lever"], "fluidIn": [], "fluidOut": [], "circuit": null, "duration": 50, "eut": 15},
    {"type": "assembler", "inputs": ["2x #forge:rods/wooden", "#forge:screws/wood"], "notConsumable": [], "outputs": ["2x minecraft:ladder"], "fluidIn": [], "fluidOut": [], "circuit": 6, "duration": 100, "eut": 8},
    {"type": "assembler", "inputs": ["2x #forge:rods/wooden", "#forge:screws/iron"], "notConsumable": [], "outputs": ["4x minecraft:ladder"], "fluidIn": [], "fluidOut": [], "circuit": 6, "duration": 100, "eut": 15},
    {"type": "assembler", "inputs": ["2x #forge:rods/wooden", "#forge:screws/steel"], "notConsumable": [], "outputs": ["8x minecraft:ladder"], "fluidIn": [], "fluidOut": [], "circuit": 6, "duration": 100, "eut": 30},
    {"type": "assembler", "inputs": ["2x #forge:rods/wooden", "#forge:screws/aluminium"], "notConsumable": [], "outputs": ["32x minecraft:ladder"], "fluidIn": [], "fluidOut": [], "circuit": 6, "duration": 100, "eut": 30},
    {"type": "assembler", "inputs": ["8x minecraft:brick"], "notConsumable": [], "outputs": ["2x minecraft:bricks"], "fluidIn": ["minecraft:water 500"], "fluidOut": [], "circuit": 1, "duration": 300, "eut": 15},
    {"type": "assembler", "inputs": ["2x minecraft:smooth_stone_slab", "#forge:springs/iron"], "notConsumable": [], "outputs": ["2x minecraft:stone_pressure_plate"], "fluidIn": [], "fluidOut": [], "circuit": null, "duration": 100, "eut": 8},
    {"type": "assembler", "inputs": ["2x minecraft:smooth_stone_slab", "#forge:springs/pig_iron"], "notConsumable": [], "outputs": ["2x minecraft:stone_pressure_plate"], "fluidIn": [], "fluidOut": [], "circuit": null, "duration": 100, "eut": 8},
    {"type": "assembler", "inputs": ["#forge:plates/gold", "minecraft:comparator", "#forge:rings/gold", "#forge:rods/gold", "#forge:bolts/gold"], "notConsumable": [], "outputs": ["minecraft:clock"], "fluidIn": [], "fluidOut": [], "circuit": 1, "duration": 100, "eut": 24},
    {"type": "assembler", "inputs": ["4x #forge:leather", "2x #forge:rings/iron"], "notConsumable": [], "outputs": ["minecraft:saddle"], "fluidIn": [], "fluidOut": [], "circuit": 1, "duration": 100, "eut": 24},
    {"type": "cutter", "inputs": ["minecraft:stone_pressure_plate"], "notConsumable": [], "outputs": ["2x minecraft:stone_button"], "fluidIn": ["minecraft:water 4"], "fluidOut": [], "circuit": null, "duration": 50, "eut": 8},
    {"type": "cutter", "inputs": ["minecraft:stone_pressure_plate"], "notConsumable": [], "outputs": ["2x minecraft:stone_button"], "fluidIn": ["gtceu:distilled_water 3"], "fluidOut": [], "circuit": null, "duration": 50, "eut": 8},
    {"type": "cutter", "inputs": ["minecraft:stone_pressure_plate"], "notConsumable": [], "outputs": ["2x minecraft:stone_button"], "fluidIn": ["gtceu:lubricant 1"], "fluidOut": [], "circuit": null, "duration": 25, "eut": 8},
    {"type": "cutter", "inputs": ["minecraft:stone_pressure_plate"], "notConsumable": [], "outputs": ["2x minecraft:stone_button"], "fluidIn": ["gtceu:dimensionally_shifted_superfluid 1"], "fluidOut": [], "circuit": null, "duration": 6, "eut": 8},
    {"type": "extractor", "inputs": ["minecraft:sand"], "notConsumable": [], "outputs": [], "fluidIn": [], "fluidOut": ["gtceu:glass 144"], "circuit": null, "duration": 200, "eut": 48},
    {"type": "mixer", "inputs": ["3x minecraft:blaze_powder", "3x minecraft:gunpowder", "3x #forge:dusts/coal"], "notConsumable": [], "outputs": ["minecraft:fire_charge"], "fluidIn": [], "fluidOut": [], "circuit": null, "duration": 400, "eut": 30},
    {"type": "cutter", "inputs": ["minecraft:melon"], "notConsumable": ["gtceu:slicer_blade_flat"], "outputs": ["8x minecraft:melon_slice"], "fluidIn": [], "fluidOut": [], "circuit": null, "duration": 100, "eut": 8}
]

const gtnhVanillaWoodMachines = [
    {"type": "assembler", "inputs": ["4x {planks}", "{trapdoor}"], "notConsumable": [], "outputs": ["{door}"], "fluidIn": ["gtceu:iron 16"], "fluidOut": [], "circuit": null, "duration": 400, "eut": 4},
    {"type": "assembler", "inputs": ["4x {planks}", "{trapdoor}"], "notConsumable": [], "outputs": ["{door}"], "fluidIn": ["gtceu:copper 16"], "fluidOut": [], "circuit": null, "duration": 400, "eut": 4},
    {"type": "assembler", "inputs": ["4x {slab}", "4x #forge:rods/wooden"], "notConsumable": [], "outputs": ["4x {trapdoor}"], "fluidIn": ["gtceu:iron 16"], "fluidOut": [], "circuit": null, "duration": 600, "eut": 4},
    {"type": "assembler", "inputs": ["4x {slab}", "4x #forge:rods/wooden"], "notConsumable": [], "outputs": ["6x {trapdoor}"], "fluidIn": ["gtceu:steel 16"], "fluidOut": [], "circuit": null, "duration": 600, "eut": 4},
    {"type": "assembler", "inputs": ["#forge:rods/wooden", "{planks}"], "notConsumable": [], "outputs": ["3x {sign}"], "fluidIn": [], "fluidOut": [], "circuit": null, "duration": 100, "eut": 4},
    {"type": "assembler", "inputs": ["2x {planks}", "#forge:springs/iron"], "notConsumable": [], "outputs": ["2x {pressure_plate}"], "fluidIn": [], "fluidOut": [], "circuit": null, "duration": 100, "eut": 8},
    {"type": "assembler", "inputs": ["2x {planks}", "#forge:springs/pig_iron"], "notConsumable": [], "outputs": ["2x {pressure_plate}"], "fluidIn": [], "fluidOut": [], "circuit": null, "duration": 100, "eut": 8},
    {"type": "cutter", "inputs": ["{pressure_plate}"], "notConsumable": [], "outputs": ["2x {button}"], "fluidIn": ["minecraft:water 4"], "fluidOut": [], "circuit": null, "duration": 50, "eut": 4},
    {"type": "cutter", "inputs": ["{pressure_plate}"], "notConsumable": [], "outputs": ["2x {button}"], "fluidIn": ["gtceu:distilled_water 3"], "fluidOut": [], "circuit": null, "duration": 50, "eut": 4},
    {"type": "cutter", "inputs": ["{pressure_plate}"], "notConsumable": [], "outputs": ["2x {button}"], "fluidIn": ["gtceu:lubricant 1"], "fluidOut": [], "circuit": null, "duration": 25, "eut": 4},
    {"type": "cutter", "inputs": ["{pressure_plate}"], "notConsumable": [], "outputs": ["2x {button}"], "fluidIn": ["gtceu:dimensionally_shifted_superfluid 1"], "fluidOut": [], "circuit": null, "duration": 6, "eut": 4}
]

ServerEvents.recipes(event => {
    const addOnly = ['minecraft:torch']
    const skipped = []
    let n = 0

    const exists = ing => {
        if (Array.isArray(ing)) return ing.some(exists)
        try {
            if (ing.startsWith('#')) return Ingredient.of(ing).itemIds.length > 0
            return !Item.of(ing).isEmpty()
        } catch (e) { return false }
    }
    // Drop alternatives that don't exist (GT has no wrought iron springs or small gears),
    // otherwise EMI shows a barrier for the empty tag.
    const clean = ing => {
        if (!Array.isArray(ing)) return ing
        const ok = ing.filter(exists)
        return ok.length === 1 ? ok[0] : ok
    }
    const stripCount = s => s.replace(/^\d+x /, '')
    const fluidExists = f => { try { return Fluid.exists(f.split(' ')[0]) } catch (e) { return true } }

    // Tools and weapons keep their vanilla recipes (hardToolArmorRecipes is off too)
    const removed = {}
    const clear = out => {
        if (removed[out] || addOnly.includes(out)) return
        removed[out] = true
        event.remove({ output: out, type: 'minecraft:crafting_shaped' })
        event.remove({ output: out, type: 'minecraft:crafting_shapeless' })
    }

    const addCrafting = (r, id) => {
        const type = r[0], out = r[1], count = r[2], a = r[3], key = r[4]
        const ings = type === 'shaped' ? Object.keys(key).map(k => key[k]) : a
        const bad = [out].concat(ings).filter(i => !exists(i))
        if (bad.length) { skipped.push(`${out} (missing ${bad[0]})`); return }
        clear(out)
        let ingsClean = a, keyClean = key
        if (type === 'shaped') {
            keyClean = {}
            Object.keys(key).forEach(k => { keyClean[k] = clean(key[k]) })
        } else ingsClean = a.map(clean)
        const result = count > 1 ? `${count}x ${out}` : out
        const recipe = type === 'shaped' ? event.shaped(result, a, keyClean) : event.shapeless(result, ingsClean)
        if (JSON.stringify(ings).includes('tic3nh:water_clay_bucket'))
            recipe.replaceIngredient('tic3nh:water_clay_bucket', 'tic3nh:clay_bucket')
        recipe.id(id)
        n++
    }

    const addMachine = (r, id) => {
        const items = r.inputs.concat(r.outputs, r.notConsumable).map(stripCount)
        const bad = items.filter(i => !exists(i))
        const badF = r.fluidIn.concat(r.fluidOut).filter(f => !fluidExists(f))
        if (bad.length || badF.length) { skipped.push(`${r.type} -> ${r.outputs[0] || r.fluidOut[0]} (missing ${bad[0] || badF[0]})`); return }
        let b = event.recipes.gtceu[r.type](id)
        if (r.inputs.length) b = b.itemInputs(r.inputs)
        r.notConsumable.forEach(i => { b = b.notConsumable(i) })
        if (r.circuit) b = b.circuit(r.circuit)
        if (r.fluidIn.length) b = b.inputFluids(r.fluidIn)
        if (r.outputs.length) b = b.itemOutputs(r.outputs)
        if (r.fluidOut.length) b = b.outputFluids(r.fluidOut)
        b.duration(r.duration).EUt(r.eut)
        n++
    }

    // Woods that have the full set (sign, door, trapdoor, button, pressure plate, slab)
    const woodSets = vanillaOverworldWoods.concat(vanillaNetherWoods, ['bamboo']).map(w => ({
        name: w, ns: 'minecraft'
    })).concat(bopWoods.map(w => ({ name: w, ns: 'biomesoplenty' })))
    // Tinkers woods are left out: wood.js gives them tiered door/trapdoor recipes already.
    const fill = (v, w) => {
        if (Array.isArray(v)) return v.map(x => fill(x, w))
        if (typeof v !== 'string') return v
        return v.replace(/\{(\w+)\}/g, (m, part) => `${w.ns}:${w.name}_${part}`)
    }

    gtnhVanillaCrafting.forEach((r, i) => addCrafting(r, `kubejs:gtnh_vanilla/${i}_${r[1].split(':')[1]}`))
    gtnhVanillaWoodCrafting.forEach((r, i) => woodSets.forEach(w => {
        if (r[1] === '{boat}' && (w.ns !== 'minecraft' || ['crimson', 'warped', 'bamboo'].includes(w.name))) return
        let key = r[4]
        if (key) {
            key = {}
            Object.keys(r[4]).forEach(k => { key[k] = fill(r[4][k], w) })
        }
        const filled = [r[0], fill(r[1], w), r[2], fill(r[3], w), key]
        addCrafting(filled, `kubejs:gtnh_vanilla/wood_${i}_${w.name}`)
    }))
    gtnhVanillaMachines.forEach((r, i) => addMachine(r, `kubejs:gtnh_vanilla/${r.type}_${i}`))
    gtnhVanillaWoodMachines.forEach((r, i) => woodSets.forEach(w => {
        const f = {}
        Object.keys(r).forEach(k => { f[k] = fill(r[k], w) })
        addMachine(f, `kubejs:gtnh_vanilla/${r.type}_wood_${i}_${w.name}`)
    }))

    // Vanilla recipes that share an output with a GTNH one but aren't replaced by it
    event.shapeless('9x minecraft:bone_meal', ['minecraft:bone_block']).id('kubejs:gtnh_vanilla/keep_bone_block_to_meal')
    event.shapeless('3x minecraft:sugar', ['minecraft:honey_bottle']).replaceIngredient('minecraft:honey_bottle', 'minecraft:glass_bottle').id('kubejs:gtnh_vanilla/keep_honey_to_sugar')

    console.info(`[GTNH vanilla] added ${n} recipes, skipped ${skipped.length}`)
    skipped.forEach(s => console.info(`[GTNH vanilla] skipped ${s}`))
})
