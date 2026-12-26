// stone_and_wood.js - GTNH-style stone age and early storage (step 3 of the hardening plan)
// Goes in kubejs/server_scripts/zz_gtnh/ so it loads AFTER the Community Pack's
// storage_drawers/ and sophisticated_backpacks/ scripts and can override them.
//
// - Flint: 3 gravel -> 1 flint by hand (GTNH style). Gravel itself no longer drops flint
//   (see data/minecraft/loot_tables/blocks/gravel.json).
// - Ore mining levels: GTNH levels as block tags (matches the BHL config).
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

// ---------- Ore mining levels (GTNH) ----------
// A Tinkers' New Horizon reworks the tool tiers: Stone 1, Copper 2, Iron 3, Diamond 4, Netherite 5,
// and tags ores with its own tic3nh:needs_*_tool tags. GT tools pick their tier by that number,
// so GT level 1 (flint) = Stone, 2 (bronze) = Copper, 3 (steel) = Iron, 4 (diamond) = Diamond.
// We strip every tier tag (minecraft, forge and tic3nh) from GT ores, then re-add them per GTNH level:
//   level 1 -> no tag (any pickaxe; wooden pickaxes can't be crafted)
//   level 2 -> Copper tier (bronze pickaxe, vanilla iron)
//   level 3 -> Iron tier   (steel pickaxe)
//   level 4 -> Iron tier too (softened, see below)
const oresStone = /^gtceu:(.+_)?(almandine|apatite|asbestos|basaltic_mineral_sand|bauxite|bornite|calcite|cassiterite_sand|certus_quartz|chalcocite|chalcopyrite|chromite|cinnabar|coal|cobaltite|cooperite|copper|diatomite|electrotine|garnet_sand|goethite|granitic_mineral_sand|grossular|gypsum|lapis|lazurite|lead|malachite|mica|monazite|nether_quartz|oilsands|pyrite|quartzite|realgar|rock_salt|salt|saltpeter|soapstone|sodalite|sphalerite|trona)_ore$/
const oresIron = /^gtceu:(.+_)?(aluminium|alunite|barite|bastnasite|bentonite|beryllium|fullers_earth|glauconite_sand|gold|graphite|green_sapphire|hematite|iron|kyanite|lepidolite|lithium|magnesite|magnetite|molybdenite|molybdenum|neodymium|nickel|olivine|opal|pentlandite|pollucite|powellite|pyrolusite|pyrope|red_garnet|ruby|sapphire|silver|spessartine|spodumene|stibnite|sulfur|talc|tetrahedrite|thorium|tricalcium_phosphate|vanadium_magnetite|yellow_garnet|yellow_limonite|zeolite)_ore$/
const oresSteel = /^gtceu:(.+_)?(amethyst|blue_topaz|cassiterite|cobalt|galena|garnierite|ilmenite|pitchblende|plutonium|scheelite|tantalite|tin|topaz|tungstate|uraninite|wulfenite)_ore$/
const oresDiamond = /^gtceu:(.+_)?(diamond|emerald|naquadah|palladium|platinum|redstone)_ore$/

ServerEvents.tags('block', event => {
    const tiers = ['wood', 'gold', 'stone', 'copper', 'iron', 'diamond', 'netherite']
    const needs = []
    ;['minecraft', 'forge', 'tic3nh'].forEach(ns => tiers.forEach(t => needs.push(`${ns}:needs_${t}_tool`)))
    ;[oresStone, oresIron, oresSteel, oresDiamond].forEach(ores => needs.forEach(tag => event.remove(tag, ores)))
    // TiC:NH adds whole ore tags (e.g. #forge:ores/goethite) to its needs_* tags, and removing
    // block ids doesn't touch those nested tags. So also remove the #forge:ores/<material>
    // entries for every GT ore material we set a level for.
    const materialsOf = re => re.source.split('(.+_)?(')[1].split(')_ore$')[0].split('|')
    const allMaterials = [oresStone, oresIron, oresSteel, oresDiamond].map(materialsOf).reduce((a, b) => a.concat(b), [])
    needs.forEach(tag => allMaterials.forEach(m => event.remove(tag, `#forge:ores/${m}`)))
    event.add('tic3nh:needs_copper_tool', oresIron)
    event.add('tic3nh:needs_iron_tool', oresSteel)
    event.add('minecraft:needs_iron_tool', oresSteel)
    // GTNH level 4 is softened to the Iron tier: in GTCEu both the steel and diamond
    // pickaxes are harvest level 3 (= Iron tier here), and redstone is needed at LV.
    event.add('tic3nh:needs_iron_tool', oresDiamond)
    event.add('minecraft:needs_iron_tool', oresDiamond)
})
