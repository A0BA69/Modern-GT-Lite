// ===================================================================
// WOOD: planks, pulp, fences, gates, doors, trapdoors
// Covers vanilla, Tinkers' Construct, Biomes O' Plenty and GT rubber wood.
// Wood lists and the addTiered* functions live in 00_helpers.js.
// ===================================================================

ServerEvents.recipes(event => {

    // --- Logs -> planks: 2 per log (GTNH-style nerf from 4) ---------------

    woodTypes.forEach(wood => {
        const plank = getPlankId(wood)
        event.remove({ output: plank })
        event.shapeless(`2x ${plank}`, [getLogId(wood)]).id(rid(plank))
    })

    bopWoods.forEach(wood => {
        const plank = `biomesoplenty:${wood}_planks`
        event.remove({ output: plank })
        event.shapeless(`2x ${plank}`, [`biomesoplenty:${wood}_log`]).id(rid(plank))
    })

    // Saw by hand: 4 per log. GT cutter (LV): 6 per log + wood pulp.
    // (event.remove above also removed GT's own saw/cutter recipes, so re-add them.)
    const addPlankTools = (log, plank, sawCount, cutCount) => {
        event.shapeless(`${sawCount}x ${plank}`, [log, '#kubejs:saws']).id(rid(plank, 'saw'))
        event.recipes.gtceu.cutter(rid(plank, 'cutter'))
            .itemInputs(log)
            .inputFluids('minecraft:water 4')
            .itemOutputs(`${cutCount}x ${plank}`, '2x gtceu:wood_dust')
            .duration(200).EUt(7)
    }
    woodTypes.forEach(wood => addPlankTools(getLogId(wood), getPlankId(wood), 4, 6))
    bopWoods.forEach(wood => addPlankTools(`biomesoplenty:${wood}_log`, `biomesoplenty:${wood}_planks`, 4, 6))

    // Dead wood is weaker: 1 plank per log
    event.remove({ output: 'biomesoplenty:dead_planks' })
    event.shapeless('biomesoplenty:dead_planks', ['biomesoplenty:dead_log']).id('kubejs:dead_planks')
    addPlankTools('biomesoplenty:dead_log', 'biomesoplenty:dead_planks', 2, 3)

    // --- Sticks: 2 per craft by hand, 4 with a saw (GTNH-style) -----------
    // Removes every crafting-table stick recipe (vanilla planks, bamboo, BoP
    // cattail, anything a mod adds), but keeps GT machine recipes like the lathe.
    event.remove({ output: 'minecraft:stick', type: 'minecraft:crafting_shaped' })
    event.remove({ output: 'minecraft:stick', type: 'minecraft:crafting_shapeless' })
    event.shaped('2x minecraft:stick', ['P', 'P'], { P: '#minecraft:planks' })
        .id('kubejs:sticks_by_hand')
    event.shaped('4x minecraft:stick', ['S', 'P', 'P'], { S: '#kubejs:saws', P: '#minecraft:planks' })
        .id('kubejs:sticks_with_saw')

    // --- Wood pulp (mortar) ---------------------------------------------

    event.shapeless('2x gtceu:wood_dust', ['#kubejs:pulpable_logs', '#kubejs:mortars'])
        .id('kubejs:wood_pulp_mortar')

    // --- Fences + fence gates -------------------------------------------

    woodTypes.forEach(wood => {
        addTieredFence(event, getWoodItem(wood, 'fence'), getLogId(wood), getPlankId(wood))
        addTieredFenceGate(event, getWoodItem(wood, 'fence_gate'), getLogId(wood), getPlankId(wood))
    })

    bopWoodsWithDead.forEach(wood => {
        const log = `biomesoplenty:${wood}_log`
        const plank = `biomesoplenty:${wood}_planks`
        addTieredFence(event, `biomesoplenty:${wood}_fence`, log, plank)
        addTieredFenceGate(event, `biomesoplenty:${wood}_fence_gate`, log, plank)
    })

    // GT rubber wood
    addTieredFence(event, 'gtceu:rubber_fence', 'gtceu:rubber_log', 'gtceu:rubber_planks')
    addTieredFenceGate(event, 'gtceu:rubber_fence_gate', 'gtceu:rubber_log', 'gtceu:rubber_planks')

    // Tinkers nether woods (solid block used for every tier, as before)
    addTieredFence(event, 'tconstruct:blazewood_fence', 'tconstruct:blazewood', 'tconstruct:blazewood')
    addTieredFence(event, 'tconstruct:nahuatl_fence', 'tconstruct:nahuatl', 'tconstruct:nahuatl')

    // --- Doors + trapdoors ----------------------------------------------
    // Vanilla doors are left to GTCEu's own recipes.

    tconstructWoods.forEach(wood => {
        addTieredDoorAndTrapdoor(event,
            `tconstruct:${wood}_door`, `tconstruct:${wood}_trapdoor`, `tconstruct:${wood}_planks`)
    })

    bopWoodsWithDead.forEach(wood => {
        addTieredDoorAndTrapdoor(event,
            `biomesoplenty:${wood}_door`, `biomesoplenty:${wood}_trapdoor`, `biomesoplenty:${wood}_planks`)
    })
})
