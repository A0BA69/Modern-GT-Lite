// ===================================================================
// APOTHEOSIS
// Gear modifying is strong, so its tables follow GT tiers:
//   Bronze  simple reforging table
//   Steel   salvaging table, gem cutting table
//   MV      reforging table
//   HV      augmenting table
// [verify every apotheosis:* ID with /kubejs hand; they changed between
//  Apotheosis versions]
// ===================================================================

ServerEvents.recipes(event => {

    event.remove({ output: 'apotheosis:simple_reforging_table' })
    event.shaped('apotheosis:simple_reforging_table', ['PPP', 'BHB', 'B B'], {
        P: '#forge:plates/bronze',
        B: 'minecraft:stone_bricks',
        H: '#kubejs:hammers'
    }).id('kubejs:apotheosis/simple_reforging_table')

    event.remove({ output: 'apotheosis:salvaging_table' })
    event.shaped('apotheosis:salvaging_table', ['PPP', 'HAS', 'BBB'], {
        P: '#forge:plates/steel',
        H: '#kubejs:hammers',
        A: 'minecraft:anvil',
        S: '#kubejs:saws',
        B: 'minecraft:stone_bricks'
    }).id('kubejs:apotheosis/salvaging_table')

    event.remove({ output: 'apotheosis:gem_cutting_table' })
    event.shaped('apotheosis:gem_cutting_table', ['PDP', 'SWS', 'L L'], {
        P: '#forge:plates/steel',
        D: 'gtceu:diamond_plate',        // [verify ID]
        S: '#kubejs:saws',
        W: '#minecraft:wooden_slabs',
        L: '#minecraft:logs'
    }).id('kubejs:apotheosis/gem_cutting_table')

    event.remove({ output: 'apotheosis:reforging_table' })
    event.recipes.gtceu.assembler('kubejs:apotheosis/reforging_table')
        .itemInputs('apotheosis:simple_reforging_table', '4x #forge:plates/aluminium',
            '2x #gtceu:circuits/mv', 'minecraft:anvil')
        .itemOutputs('apotheosis:reforging_table')
        .duration(400)
        .EUt(tierEU('mv'))

    event.remove({ output: 'apotheosis:augmenting_table' })
    event.recipes.gtceu.assembler('kubejs:apotheosis/augmenting_table')
        .itemInputs('apotheosis:reforging_table', '4x #forge:plates/stainless_steel',
            '2x #gtceu:circuits/hv', '2x minecraft:amethyst_shard')
        .itemOutputs('apotheosis:augmenting_table')
        .duration(600)
        .EUt(tierEU('hv'))
})
