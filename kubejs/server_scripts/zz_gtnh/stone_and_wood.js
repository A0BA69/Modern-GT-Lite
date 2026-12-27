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
//   level 4 -> Diamond tier (GT ultimet, tungstensteel, tungsten carbide, HSS-E, netherite)
// Redstone is level 4 in GTNH but level 2 here: Pistons need Red Alloy, the Steam Macerator needs
// Pistons, and the PBF needs Stone Dust from the Macerator, so Redstone has to come before Steel.
// Diamond and Emerald are level 4 in GTNH but level 3 here: the LV and MV Macerators need Diamonds and
// MV Emitters and Sensors need Emeralds, long before any level 4 pickaxe exists.
const oresStone = /^gtceu:(.+_)?(almandine|apatite|asbestos|basaltic_mineral_sand|bauxite|bornite|calcite|cassiterite_sand|certus_quartz|chalcocite|chalcopyrite|chromite|cinnabar|coal|cobaltite|cooperite|copper|diatomite|electrotine|garnet_sand|goethite|granitic_mineral_sand|grossular|gypsum|lapis|lazurite|lead|malachite|mica|monazite|nether_quartz|oilsands|pyrite|quartzite|realgar|rock_salt|salt|saltpeter|soapstone|sodalite|sphalerite|trona)_ore$/
const oresIron = /^gtceu:(.+_)?(aluminium|alunite|barite|bastnasite|bentonite|beryllium|fullers_earth|glauconite_sand|gold|graphite|green_sapphire|hematite|iron|kyanite|lepidolite|lithium|magnesite|magnetite|molybdenite|molybdenum|neodymium|nickel|olivine|opal|pentlandite|pollucite|powellite|pyrolusite|pyrope|red_garnet|redstone|ruby|sapphire|silver|spessartine|spodumene|stibnite|sulfur|talc|tetrahedrite|thorium|tricalcium_phosphate|vanadium_magnetite|yellow_garnet|yellow_limonite|zeolite)_ore$/
const oresSteel = /^gtceu:(.+_)?(amethyst|blue_topaz|cassiterite|cobalt|diamond|emerald|galena|garnierite|ilmenite|pitchblende|plutonium|scheelite|tantalite|tin|topaz|tungstate|uraninite|wulfenite)_ore$/
const oresDiamond = /^gtceu:(.+_)?(naquadah|palladium|platinum)_ore$/

ServerEvents.tags('block', event => {
    // One source of truth for ore mining levels.
    // 1. Ask Forge for every registered tool tier (vanilla, Forge, TiC:NH, anything else) and
    //    collect each tier's "needs_*_tool" tag, so a tier we didn't know about (like
    //    tic3nh:needs_tin_tool) can't sneak back in.
    // 2. Strip all of those tags from every GT ore, both the block ids and the nested
    //    #forge:ores/<material> entries other mods use.
    // 3. Re-add exactly one tag per GTNH level, picking the tier the same way GT does for its
    //    own tools: the LAST tier in Forge's sorted list with that level number.
    const tierTags = []
    const tagForLevel = {}
    try {
        const TierSortingRegistry = Java.loadClass('net.minecraftforge.common.TierSortingRegistry')
        TierSortingRegistry.getSortedTiers().forEach(tier => {
            const tag = tier.getTag()
            if (tag == null) return
            const id = String(tag.location())
            tierTags.push(id)
            tagForLevel[tier.getLevel()] = id
        })
    } catch (e) {
        console.warn(`[ore levels] couldn't read tool tiers, using the fallback list: ${e}`)
    }
    // Fallback / extra safety: the names we know about
    ;['minecraft', 'forge', 'tic3nh'].forEach(ns =>
        ['wood', 'gold', 'stone', 'flint', 'copper', 'tin', 'bronze', 'iron', 'steel', 'diamond', 'netherite']
            .forEach(t => { const id = `${ns}:needs_${t}_tool`; if (!tierTags.includes(id)) tierTags.push(id) }))
    if (!tagForLevel[2]) tagForLevel[2] = 'tic3nh:needs_copper_tool'
    if (!tagForLevel[3]) tagForLevel[3] = 'minecraft:needs_iron_tool'
    if (!tagForLevel[4]) tagForLevel[4] = 'minecraft:needs_diamond_tool'

    const groups = [oresStone, oresIron, oresSteel, oresDiamond]
    const materialsOf = re => re.source.split('(.+_)?(')[1].split(')_ore$')[0].split('|')
    const allMaterials = groups.map(materialsOf).reduce((a, b) => a.concat(b), [])
    tierTags.forEach(tag => {
        groups.forEach(ores => event.remove(tag, ores))
        allMaterials.forEach(m => event.remove(tag, `#forge:ores/${m}`))
    })

    // GT tool levels: flint 1, bronze 2, steel and diamond 3, tungstensteel 4
    event.add(tagForLevel[2], oresIron)
    event.add(tagForLevel[3], oresSteel)
    event.add(tagForLevel[4], oresDiamond)
    console.info(`[ore levels] tier tags stripped: ${tierTags.join(', ')}`)
    console.info(`[ore levels] level 2 -> ${tagForLevel[2]}, 3 -> ${tagForLevel[3]}, 4 -> ${tagForLevel[4]}`)
})
