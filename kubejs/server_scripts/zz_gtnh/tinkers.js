// ===================================================================
// TINKERS' CONSTRUCT
// GTNH-style: the smeltery is an early-game tool, but it should come
// after the player has started GT bronze. The foundry waits for LV.
//
// A Tinkers' New Horizon may already change some of these. Look up each
// item in JEI first; if ATNH already gates it, delete that block here.
// ===================================================================

ServerEvents.recipes(event => {

    // --- Punji sticks (moved from the old recipes.js) ---------------------
    event.remove({ output: 'tconstruct:punji' })
    event.shaped('tconstruct:punji', ['BSB', 'TBT', 'BSB'], {
        B: 'minecraft:bamboo',
        S: 'minecraft:stick',
        T: 'minecraft:string'
    }).id('kubejs:punji')

    // --- Smeltery controller: needs GT bronze plates + hammer ------------
    event.remove({ output: 'tconstruct:smeltery_controller' })
    event.shaped('tconstruct:smeltery_controller', ['BPB', 'PHP', 'BPB'], {
        B: 'tconstruct:seared_brick',
        P: '#forge:plates/bronze',
        H: '#kubejs:hammers'
    }).id('kubejs:smeltery_controller')

    // --- Foundry controller: needs invar and an LV circuit --------------
    event.remove({ output: 'tconstruct:foundry_controller' })
    event.shaped('tconstruct:foundry_controller', ['BPB', 'PCP', 'BPB'], {
        B: 'tconstruct:scorched_brick',        // [verify ID]
        P: '#forge:plates/invar',
        C: '#gtceu:circuits/lv'
    }).id('kubejs:foundry_controller')

    // --- Grout: GTNH hand recipe (3 gravel, 3 sand, 2 clay dust, water -> 4)
    event.remove({ output: 'tconstruct:grout', type: 'minecraft:crafting_shaped' })
    event.remove({ output: 'tconstruct:grout', type: 'minecraft:crafting_shapeless' })
    event.shaped('4x tconstruct:grout', ['GGG', 'CWC', 'SSS'], {
        G: 'minecraft:gravel',
        C: '#forge:dusts/clay',
        W: 'minecraft:water_bucket',
        S: '#forge:sand'
    }).id('kubejs:grout_by_hand')
    // LV mixer route stays for bulk.
    event.recipes.gtceu.mixer('kubejs:grout_mixer')
        .itemInputs('#forge:sand', 'minecraft:gravel', 'minecraft:clay_ball')
        .inputFluids('minecraft:water 250')
        .itemOutputs('4x tconstruct:grout')
        .duration(100)
        .EUt(tierEU('lv'))

    // --- Seared bricks in bulk: alloy smelter --------------------------
    // Faster than one-by-one in a furnace once you have LV.
    event.recipes.gtceu.alloy_smelter('kubejs:seared_brick_bulk')
        .itemInputs('4x tconstruct:grout')
        .notConsumable('gtceu:ingot_casting_mold')   // [verify mold ID]
        .itemOutputs('4x tconstruct:seared_brick')
        .duration(80)
        .EUt(tierEU('lv'))
})
