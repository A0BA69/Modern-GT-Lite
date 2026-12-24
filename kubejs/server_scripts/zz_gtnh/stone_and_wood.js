// stone_and_wood.js - GTNH-style stone age and early storage (step 3 of the hardening plan)
// Goes in kubejs/server_scripts/zz_gtnh/ so it loads AFTER the Community Pack's
// storage_drawers/ and sophisticated_backpacks/ scripts and can override them.
//
// - Flint: 3 gravel -> 1 flint by hand (GTNH style). Gravel itself no longer drops flint
//   (see data/minecraft/loot_tables/blocks/gravel.json).
// - No wooden tools: all wooden tool recipes removed, so flint tools come first.
// - Storage Drawers: wooden drawers now need iron plates, so big storage waits for iron.
//   The Community Pack's LV assembler recipes are kept (LV is already past iron).
// - Sophisticated Backpacks: left as the Community Pack has them. They already need
//   wrought iron screws + red alloy plates for the first backpack, then bronze/invar,
//   then steel/rose gold, which matches GTNH's "big inventories behind iron".

ServerEvents.recipes(event => {
    // ---------- Flint ----------
    event.shapeless('minecraft:flint', ['3x minecraft:gravel'])
        .id('kubejs:flint_from_gravel')

    // ---------- No wooden tools ----------
    // GTNH style: the first tools are flint (GTCEu's gtceu:flint_* set), so wooden tools
    // can't be crafted. Covers vanilla and any GT wood tools.
    event.remove({ output: /^(minecraft:wooden|gtceu:wood)_(sword|pickaxe|axe|shovel|hoe)$/ })

    // ---------- Storage Drawers ----------
    // [mod, woodType, base] - same list as the Community Pack's storage_drawers/drawers.js
    const drawerWoods = [
        ['storagedrawers', 'oak', 'minecraft:oak'],
        ['storagedrawers', 'spruce', 'minecraft:spruce'],
        ['storagedrawers', 'birch', 'minecraft:birch'],
        ['storagedrawers', 'jungle', 'minecraft:jungle'],
        ['storagedrawers', 'acacia', 'minecraft:acacia'],
        ['storagedrawers', 'dark_oak', 'minecraft:dark_oak'],
        ['storagedrawers', 'warped', 'minecraft:warped'],
        ['storagedrawers', 'crimson', 'minecraft:crimson'],
        ['storagedrawers', 'bamboo', 'minecraft:bamboo'],
        ['storagedrawers', 'cherry', 'minecraft:cherry'],
        ['gtstoragedrawers', 'gtceu_rubber', 'gtceu:rubber'],
        ['gtstoragedrawers', 'gtceu_treated', 'gtceu:treated_wood'],
    ]

    // Patterns: I = iron plate, P = planks/slabs, C = chest, s = saw, r = mallet
    const drawerShapes = [
        ['full_drawers_1', '_planks', ['PIP', 'sCr', 'PIP']],
        ['full_drawers_2', '_planks', ['PIP', 'rCs', 'PIP']],
        ['full_drawers_4', '_planks', ['IsI', 'PCP', 'IrI']],
        ['half_drawers_1', '_slab',   ['PIP', 'sCr', 'PIP']],
        ['half_drawers_2', '_slab',   ['PIP', 'rCs', 'PIP']],
        ['half_drawers_4', '_slab',   ['IsI', 'PCP', 'IrI']],
    ]

    drawerWoods.forEach(wood => {
        const mod = wood[0], type = wood[1], base = wood[2]
        drawerShapes.forEach(shape => {
            const output = `${mod}:${type}_${shape[0]}`
            // Remove only crafting-table recipes; the GT assembler versions stay.
            event.remove({ output: output, type: 'minecraft:crafting_shaped' })
            event.shaped(output, shape[2], {
                P: `${base}${shape[1]}`,
                I: '#forge:plates/iron',
                C: '#forge:chests/wooden',
                s: '#forge:tools/saws',
                r: '#forge:tools/mallets',
            }).noMirror().id(`kubejs:${type}_${shape[0]}_iron`)
        })
    })
})

// ---------- Iron ores mineable with a stone pickaxe ----------
// GT gives some iron ores (e.g. Vanadium Magnetite) a diamond-level harvest tier.
// GTNH lets you mine iron ores with stone tools, so drop every iron-bearing GT ore
// (magnetite, vanadium magnetite, pyrite, hematite, goethite, limonite, both mineral sands)
// (all stone variants: stone, deepslate, granite, netherrack, ...) to stone level.
// Harvest level in 1.20 is just block tags, so this applies after /reload.
const stoneTierIronOres = /^gtceu:(.+_)?(magnetite|vanadium_magnetite|pyrite|hematite|goethite|limonite|basaltic_mineral_sand|granitic_mineral_sand)_ore$/

ServerEvents.tags('block', event => {
    event.remove('minecraft:needs_diamond_tool', stoneTierIronOres)
    event.remove('minecraft:needs_iron_tool', stoneTierIronOres)
    event.remove('forge:needs_netherite_tool', stoneTierIronOres)
    event.add('minecraft:needs_stone_tool', stoneTierIronOres)
})
