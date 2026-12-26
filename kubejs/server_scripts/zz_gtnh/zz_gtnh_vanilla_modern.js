// ===================================================================
// GTNH-STYLE RECIPES FOR VANILLA ITEMS ADDED AFTER 1.7.10
// GTNH never had these, so these are our own designs in GTNH style:
// GT plates, screws, rings and rods, a crafting tool in the grid, and
// roughly the same tier as the old item they sit next to.
// Loads after zz_gtnh_vanilla.js. Missing ingredients are skipped and
// logged as "[GTNH modern] skipped".
// Tools: H hammer, S saw, D screwdriver, F file, W wrench, K knife
// ===================================================================

ServerEvents.recipes(event => {
    const skipped = []
    let n = 0
    const exists = ing => {
        if (Array.isArray(ing)) return ing.some(exists)
        try {
            if (ing.startsWith('#')) return Ingredient.of(ing).itemIds.length > 0
            return !Item.of(ing.replace(/^\d+x /, '')).isEmpty()
        } catch (e) { return false }
    }
    const tools = {
        H: '#forge:tools/hammers', S: '#forge:tools/saws', D: '#forge:tools/screwdrivers',
        F: '#forge:tools/files', W: '#forge:tools/wrenches', K: '#forge:tools/knives',
    }
    // Iron or wrought iron, but only the ones GT actually makes (it has no wrought iron
    // springs or small gears, and an empty tag shows up as a barrier in EMI).
    const iron = p => {
        const ok = [`#forge:${p}/iron`, `#forge:${p}/wrought_iron`].filter(exists)
        return ok.length === 1 ? ok[0] : ok
    }

    // shaped(output, pattern, key) - removes the old crafting recipes for the output first
    const shaped = (out, pattern, key) => {
        const full = {}
        Object.keys(key).forEach(k => { full[k] = key[k] })
        Object.keys(tools).forEach(k => { if (pattern.join('').includes(k) && !full[k]) full[k] = tools[k] })
        const missing = Object.keys(full).map(k => full[k]).concat([out]).filter(i => !exists(i))
        if (missing.length) { skipped.push(`${out} (missing ${missing[0]})`); return }
        const id = out.replace(/^\d+x /, '')
        event.remove({ output: id, type: 'minecraft:crafting_shaped' })
        event.remove({ output: id, type: 'minecraft:crafting_shapeless' })
        event.shaped(out, pattern, full).id(`kubejs:gtnh_modern/${id.split(':')[1]}`)
        n++
    }

    // --- Workstations (villager jobs) ----------------------------------
    shaped('minecraft:smoker', ['LPL', 'PFP', 'LPL'], { L: '#minecraft:logs', P: iron('plates'), F: 'minecraft:furnace' })
    shaped('minecraft:smithing_table', ['PPH', 'LLC', 'LLD'], { P: '#forge:plates/steel', L: '#minecraft:planks', C: '#forge:screws/steel' })
    shaped('minecraft:grindstone', ['RSR', 'PDP', 'B B'], { R: iron('rods'), S: 'minecraft:smooth_stone_slab', P: '#minecraft:planks', B: iron('screws') })
    shaped('minecraft:stonecutter', ['CRC', 'GSG', 'PDP'], { C: iron('screws'), R: iron('rings'), G: iron('small_gears'), S: '#forge:saw_blades/iron', P: 'minecraft:smooth_stone' })
    shaped('minecraft:loom', ['TTK', 'PRP', 'P P'], { T: 'minecraft:string', R: '#forge:rods/wooden', P: '#minecraft:planks' })
    shaped('minecraft:cartography_table', ['CCS', 'PRP', 'PDP'], { C: 'minecraft:paper', R: '#forge:screws/wood', P: '#minecraft:planks' })
    shaped('minecraft:fletching_table', ['FFS', 'PRP', 'PDP'], { F: 'minecraft:flint', R: '#forge:screws/wood', P: '#minecraft:planks' })
    shaped('minecraft:composter', ['S D', 'P P', 'PCP'], { C: '#forge:screws/wood', P: '#minecraft:wooden_slabs' })
    shaped('minecraft:lectern', ['SSS', 'DB ', 'CPC'], { S: '#minecraft:wooden_slabs', B: 'minecraft:bookshelf', P: '#forge:plates/wood', C: '#forge:screws/wood' })

    // --- Light and decoration ------------------------------------------
    shaped('minecraft:campfire', [' C ', 'RFR', 'LLL'], { C: '#minecraft:coals', R: '#forge:rods/wooden', F: 'minecraft:flint', L: '#minecraft:logs' })
    shaped('minecraft:soul_campfire', [' C ', 'RFR', 'LLL'], { C: '#minecraft:soul_fire_base_blocks', R: '#forge:rods/wooden', F: 'minecraft:flint', L: '#minecraft:logs' })
    shaped('minecraft:lantern', ['HR ', 'GTG', ' P '], { R: iron('rings'), G: '#forge:glass_panes', T: 'minecraft:torch', P: iron('plates') })
    shaped('minecraft:soul_lantern', ['HR ', 'GTG', ' P '], { R: iron('rings'), G: '#forge:glass_panes', T: 'minecraft:soul_torch', P: iron('plates') })
    shaped('minecraft:chain', ['RH', 'R ', 'R '], { R: iron('rings') })
    shaped('2x minecraft:scaffolding', ['RTR', 'RSR', 'R R'], { R: '#forge:rods/wooden', T: 'minecraft:string' })
    shaped('minecraft:end_rod', ['H', 'B', 'P'], { B: 'minecraft:blaze_rod', P: 'minecraft:popped_chorus_fruit' })
    shaped('minecraft:chiseled_bookshelf', ['PPP', 'SDS', 'PPP'], { P: '#minecraft:planks', S: '#minecraft:wooden_slabs' })
    shaped('minecraft:beehive', ['PPP', 'CHC', 'PRP'], { P: '#minecraft:planks', C: 'minecraft:honeycomb', R: '#forge:screws/wood' })

    // --- Redstone ------------------------------------------------------
    shaped('minecraft:observer', ['CCC', 'RQR', 'CGC'], { C: '#forge:cobblestone', R: '#forge:rods/red_alloy', Q: '#forge:plates/nether_quartz', G: iron('small_gears') })
    shaped('minecraft:target', [' R ', 'RHR', ' R '], { R: '#forge:dusts/redstone', H: 'minecraft:hay_block' })
    shaped('minecraft:lightning_rod', ['H', 'R', 'R'], { R: '#forge:rods/long/copper' })
    shaped('minecraft:lodestone', ['PPP', 'PMP', 'PPP'], { P: '#forge:plates/steel', M: '#forge:storage_blocks/netherite' })

    // --- Tools and combat ----------------------------------------------
    shaped('minecraft:shield', ['PSP', 'PRP', 'DPH'], { P: '#forge:plates/wood', S: iron('screws'), R: iron('rings') })
    shaped('minecraft:crossbow', ['RPR', 'TBT', 'HRD'], { R: '#forge:rods/wooden', P: iron('plates'), T: 'minecraft:string', B: iron('springs') })
    shaped('minecraft:spyglass', [' L ', 'HPF', ' P '], { L: '#forge:lenses/glass', P: '#forge:plates/copper' })
    shaped('minecraft:brush', ['F ', 'CH', 'R '], { F: 'minecraft:feather', C: '#forge:plates/copper', R: '#forge:rods/wooden' })

    // --- Signs and glass -----------------------------------------------
    // Hanging signs: chain + stripped log, cut with a saw, 1 per craft.
    // Covers vanilla, Biomes O' Plenty and Tinkers woods (missing ones are skipped).
    const strippedLog = (ns, w) => vanillaNetherWoods.includes(w) ? `${ns}:stripped_${w}_stem`
        : w === 'bamboo' ? 'minecraft:stripped_bamboo_block' : `${ns}:stripped_${w}_log`
    const hangingWoods = vanillaOverworldWoods.concat(vanillaNetherWoods, ['bamboo']).map(w => ['minecraft', w])
        .concat(bopWoodsWithDead.map(w => ['biomesoplenty', w]), tconstructWoods.map(w => ['tconstruct', w]))
    hangingWoods.forEach(e => {
        const ns = e[0], w = e[1]
        shaped(`${ns}:${w}_hanging_sign`, ['C C', 'LLL', 'LSL'], { C: 'minecraft:chain', L: strippedLog(ns, w) })
    })

    // Tinted glass: MV alloy smelter only, 1 glass + 4 amethyst
    event.remove({ output: 'minecraft:tinted_glass' })
    event.recipes.gtceu.alloy_smelter('kubejs:gtnh_modern/tinted_glass')
        .itemInputs('#forge:glass', '4x minecraft:amethyst_shard')
        .itemOutputs('minecraft:tinted_glass')
        .duration(200).EUt(tierEU('mv'))
    n++

    // Hay bale: assembler only (9 wheat + 2 string, from the GTNH script)
    event.remove({ output: 'minecraft:hay_block', type: 'minecraft:crafting_shaped' })
    event.remove({ output: 'minecraft:hay_block', type: 'minecraft:crafting_shapeless' })

    // Bone block: MV compressor, 9 bone meal. Bone meal is 1 per bone (zz_gtnh_vanilla.js).
    event.remove({ output: 'minecraft:bone_block' })
    event.recipes.gtceu.compressor('kubejs:gtnh_modern/bone_block')
        .itemInputs('9x minecraft:bone_meal')
        .itemOutputs('minecraft:bone_block')
        .duration(300).EUt(tierEU('mv'))
    n++

    // GT Wood Plank (gtceu:wood_plate): by hand with a saw, or 2 per plank in the cutter
    event.shapeless('gtceu:wood_plate', ['#minecraft:planks', '#forge:tools/saws']).id('kubejs:gtnh_modern/wood_plate_saw')
    event.recipes.gtceu.cutter('kubejs:gtnh_modern/wood_plate_cutter')
        .itemInputs('#minecraft:planks')
        .inputFluids('minecraft:water 4')
        .itemOutputs('2x gtceu:wood_plate')
        .duration(100).EUt(7)
    n += 2

    // Tinkers' armour is disabled for now (coming back in a later update)
    event.remove({ output: /^tconstruct:(travelers|plate|slime)_(helmet|chestplate|leggings|boots|shield)$/ })

    // GT mortars: made from plates instead of ingots/gems (" P / SPS / SSS").
    // The flint mortar keeps flint, since there's no flint plate.
    const mortarMaterials = ['iron', 'wrought_iron', 'bronze', 'steel', 'invar', 'damascus_steel', 'cobalt_brass',
        'aluminium', 'stainless_steel', 'titanium', 'tungsten_steel', 'rose_gold', 'sterling_silver', 'black_steel',
        'red_steel', 'blue_steel', 'vanadium_steel', 'ultimet', 'hsse', 'hsss', 'naquadah_alloy', 'tungsten_carbide',
        'duranium', 'neutronium', 'diamond', 'ruby', 'sapphire', 'green_sapphire', 'emerald', 'amethyst', 'opal',
        'topaz', 'blue_topaz', 'olivine', 'netherite', 'molybdenum', 'cobalt', 'nickel', 'copper', 'tin', 'lead',
        'silver', 'gold', 'potin', 'brass', 'electrum', 'tungsten', 'chromium', 'platinum', 'iridium', 'osmium', 'osmiridium']
    mortarMaterials.forEach(m => {
        const out = `gtceu:${m}_mortar`
        if (!exists(out) || !exists(`#forge:plates/${m}`)) return
        event.replaceInput({ output: out }, `#forge:ingots/${m}`, `#forge:plates/${m}`)
        event.replaceInput({ output: out }, `#forge:gems/${m}`, `#forge:plates/${m}`)
    })

    console.info(`[GTNH modern] added ${n} recipes, skipped ${skipped.length}`)
    skipped.forEach(s => console.info(`[GTNH modern] skipped ${s}`))
})
