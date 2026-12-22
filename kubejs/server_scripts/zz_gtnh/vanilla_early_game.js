// ===================================================================
// VANILLA: EARLY GAME
// Flint-gated basics, soft-mallet / saw crafting, beds and carpets.
// GTCEu already rewrites many vanilla recipes (buckets, hoppers,
// pistons...). Check JEI before overriding one GT has already changed.
// ===================================================================
 
ServerEvents.recipes(event => {
 
    // --- Basic survival -------------------------------------------------
 
    event.remove({ output: 'minecraft:crafting_table' })
    event.shaped('minecraft:crafting_table', ['FF', 'LL'], {
        F: 'minecraft:flint',
        L: '#minecraft:logs'
    }).id('kubejs:crafting_table')
 
    event.remove({ output: 'minecraft:chest' })
    event.shaped('minecraft:chest', ['LPL', 'PFP', 'LPL'], {
        L: '#minecraft:logs',
        P: '#minecraft:planks',
        F: 'minecraft:flint'
    }).id('kubejs:chest')
 
    event.remove({ output: 'minecraft:furnace' })
    event.shaped('minecraft:furnace', ['CCC', 'FFF', 'CCC'], {
        C: 'minecraft:cobblestone',
        F: 'minecraft:flint'
    }).id('kubejs:furnace')
 
    event.remove({ output: 'minecraft:blast_furnace' })
    event.shaped('minecraft:blast_furnace', ['PPP', 'PFP', 'BBB'], {
        P: 'gtceu:iron_plate',
        F: 'minecraft:furnace',
        B: 'minecraft:iron_block'
    }).id('kubejs:blast_furnace')
 
    // --- Flint source ---------------------------------------------------
    // gravel.json stops gravel dropping flint, but flint gates the crafting
    // table, chest, furnace and fence gates. If nothing else in the pack
    // gives flint (check JEI for "flint" first), uncomment this:
    //
    // event.shapeless('minecraft:flint', ['3x minecraft:gravel', '#kubejs:mortars'])
    //     .id('kubejs:flint_from_gravel')
 
    // --- Seeds (soft mallet) --------------------------------------------
 
    event.remove({ output: 'minecraft:melon_seeds' })
    event.shaped('minecraft:melon_seeds', ['SM'], {
        S: '#kubejs:soft_mallets',
        M: 'minecraft:melon_slice'
    }).id('kubejs:melon_seeds')
 
    event.remove({ output: 'minecraft:pumpkin_seeds' })
    event.shaped('minecraft:pumpkin_seeds', ['SP'], {
        S: '#kubejs:soft_mallets',
        P: 'minecraft:pumpkin'
    }).id('kubejs:pumpkin_seeds')
 
    // --- Nether bricks --------------------------------------------------
 
    event.remove({ output: 'minecraft:nether_bricks' })
    event.shaped('2x minecraft:nether_bricks', ['BBB', 'BLB', 'BBB'], {
        B: 'minecraft:nether_brick',
        L: 'minecraft:lava_bucket'
    }).id('kubejs:nether_bricks')
 
    event.remove({ output: 'minecraft:nether_brick_fence' })
    event.recipes.gtceu.assembler('kubejs:nether_brick_fence_ulv')
        .itemInputs('minecraft:nether_bricks')
        .circuit(1)
        .itemOutputs('minecraft:nether_brick_fence')
        .duration(100)
        .EUt(tierEU('ulv'))
 
    // --- Beds -----------------------------------------------------------
 
    const dyeColors = ['white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 'pink', 'gray',
        'light_gray', 'cyan', 'purple', 'blue', 'brown', 'green', 'red', 'black']
 
    // Vanilla tag is 'minecraft:beds' (plural); the per-colour remove is a backup
    event.remove({ output: '#minecraft:beds' })
    dyeColors.forEach(color => {
        event.remove({ output: `minecraft:${color}_bed` })
        event.shaped(`minecraft:${color}_bed`, ['CCC', 'PPP', 'FSF'], {
            C: `minecraft:${color}_carpet`,
            P: '#minecraft:planks',
            F: '#minecraft:fences',
            S: '#kubejs:soft_mallets'
        }).id(`kubejs:${color}_bed`)
    })
 
    // --- Carpets (saw) --------------------------------------------------
 
    dyeColors.forEach(color => {
        event.remove({ output: `minecraft:${color}_carpet` })
        event.shaped(`3x minecraft:${color}_carpet`, ['WWS'], {
            W: `minecraft:${color}_wool`,
            S: '#kubejs:saws'
        }).id(`kubejs:${color}_carpet`)
        // Early-game fallback before you have a saw: 2 wool -> 1 carpet by hand
        event.shaped(`minecraft:${color}_carpet`, ['WW'], {
            W: `minecraft:${color}_wool`
        }).id(`kubejs:${color}_carpet_by_hand`)
    })
 
    // --- NEW: Enchanting table needs steel and a diamond plate ------------
    // GTNH keeps enchanting behind steel. Apotheosis makes enchanting much
    // stronger, so this matters more in this pack.
 
    event.remove({ output: 'minecraft:enchanting_table' })
    event.shaped('minecraft:enchanting_table', ['CBC', 'DOD', 'PPP'], {
        C: 'minecraft:red_carpet',
        B: 'minecraft:book',
        D: 'gtceu:diamond_plate',      // [verify ID]
        O: 'minecraft:obsidian',
        P: '#forge:plates/steel'
    }).id('kubejs:enchanting_table')
})
 
