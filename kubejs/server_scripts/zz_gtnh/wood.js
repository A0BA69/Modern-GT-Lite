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

    // Dead wood is weaker: 1 plank per log
    event.remove({ output: 'biomesoplenty:dead_planks' })
    event.shapeless('biomesoplenty:dead_planks', ['biomesoplenty:dead_log']).id('kubejs:dead_planks')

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
