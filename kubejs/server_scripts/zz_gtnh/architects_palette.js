// ===================================================================
// ARCHITECT'S PALETTE
// Mostly decoration, so stone cutting, warping and the plain block
// recipes are left alone. What changes is anything that uses metal,
// turns a cheap resource into a lot of blocks, or skips a GT step:
//   - metal blocks (plating, tread plate, sheet metal, hazard sign) use
//     GT plates, screws and bolts, with a hammer or the assembler
//   - the blends (nether brass, sunmetal, wardstone) use GT dusts in
//     the mixer, and their ingots/bricks come from the alloy smelter
//   - wooden boards and railings need a saw; twisted fences use the
//     same tiered fence recipes as every other wood (wood.js helpers)
//   - lanterns use GT rings and bolts
// Built from Architects-Palette-1.20.1-1.3.6.1.jar.
// ===================================================================

ServerEvents.recipes(event => {
    const ap = id => `architects_palette:${id}`
    const replace = (out, fn) => {
        event.remove({ output: ap(out), type: 'minecraft:crafting_shaped' })
        event.remove({ output: ap(out), type: 'minecraft:crafting_shapeless' })
        fn()
    }

    // --- Metal ----------------------------------------------------------
    replace('plating_block', () =>
        event.shaped(`4x ${ap('plating_block')}`, ['HP ', 'PSP', ' P '], {
            H: '#forge:tools/hammers', P: '#forge:plates/iron', S: '#forge:screws/iron',
        }).id('kubejs:ap/plating_block'))

    replace('tread_plate', () =>
        event.shaped(`4x ${ap('tread_plate')}`, ['HB ', 'BPB', ' B '], {
            H: '#forge:tools/hammers', B: '#forge:bolts/iron', P: ap('plating_block'),
        }).id('kubejs:ap/tread_plate'))

    // Was 64 sheet metal from one iron block by hand
    replace('sheet_metal_block', () =>
        event.recipes.gtceu.assembler('kubejs:ap/sheet_metal_block')
            .itemInputs('#forge:plates/iron').circuit(4)
            .itemOutputs(`4x ${ap('sheet_metal_block')}`)
            .duration(100).EUt(16))

    replace('hazard_sign', () =>
        event.shaped(`4x ${ap('hazard_sign')}`, [' P ', 'BHB'], {
            P: '#forge:plates/iron', B: '#forge:bolts/iron', H: '#forge:tools/hammers',
        }).id('kubejs:ap/hazard_sign'))

    replace('entwine_rod', () =>
        event.shaped(`4x ${ap('entwine_rod')}`, ['RER'], {
            R: '#forge:rods/iron', E: 'minecraft:ender_pearl',
        }).id('kubejs:ap/entwine_rod'))

    // --- Blends: mixer instead of a shapeless craft ------------------------
    replace('nether_brass_blend', () =>
        event.recipes.gtceu.mixer('kubejs:ap/nether_brass_blend')
            .itemInputs('#forge:dusts/copper', '#forge:small_dusts/iron', 'minecraft:soul_sand')
            .itemOutputs(`4x ${ap('nether_brass_blend')}`)
            .duration(200).EUt(16))

    replace('sunmetal_blend', () =>
        event.recipes.gtceu.mixer('kubejs:ap/sunmetal_blend')
            .itemInputs('#forge:small_dusts/gold', 'minecraft:soul_sand')
            .itemOutputs(`4x ${ap('sunmetal_blend')}`)
            .duration(200).EUt(16))

    replace('wardstone_blend', () =>
        event.recipes.gtceu.mixer('kubejs:ap/wardstone_blend')
            .itemInputs('#forge:dusts/lapis', 'minecraft:nether_wart')
            .itemOutputs(`4x ${ap('wardstone_blend')}`)
            .duration(200).EUt(16))

    // Nether brass ingot: alloy smelter with an ingot mold, no furnace or blast furnace
    event.remove({ output: ap('nether_brass_ingot'), type: 'minecraft:smelting' })
    event.remove({ output: ap('nether_brass_ingot'), type: 'minecraft:blasting' })
    event.recipes.gtceu.alloy_smelter('kubejs:ap/nether_brass_ingot')
        .itemInputs(ap('nether_brass_blend'))
        .notConsumable('gtceu:ingot_casting_mold')
        .itemOutputs(ap('nether_brass_ingot'))
        .duration(200).EUt(16)

    // --- Wood: boards and railings need a saw ----------------------------
    const apWoods = ['oak', 'spruce', 'birch', 'jungle', 'acacia', 'dark_oak', 'mangrove', 'crimson', 'warped']
    apWoods.forEach(w => {
        replace(`${w}_boards`, () =>
            event.shaped(`8x ${ap(`${w}_boards`)}`, ['PPP', 'PSP', 'PPP'], {
                P: `minecraft:${w}_planks`, S: '#forge:tools/saws',
            }).id(`kubejs:ap/${w}_boards`))
        replace(`${w}_railing`, () =>
            event.shaped(`2x ${ap(`${w}_railing`)}`, ['RSR', 'PRP'], {
                R: '#forge:rods/wooden', S: '#forge:tools/saws', P: `minecraft:${w}_planks`,
            }).id(`kubejs:ap/${w}_railing`))
    })
    replace('twisted_railing', () =>
        event.shaped(`2x ${ap('twisted_railing')}`, ['RSR', 'PRP'], {
            R: '#forge:rods/wooden', S: '#forge:tools/saws', P: ap('twisted_planks'),
        }).id('kubejs:ap/twisted_railing'))

    // Twisted planks: 2 by hand, 4 with a saw, like every other wood
    replace('twisted_planks', () => {
        event.shapeless(`2x ${ap('twisted_planks')}`, ['#architects_palette:twisted_logs']).id('kubejs:ap/twisted_planks')
        event.shapeless(`4x ${ap('twisted_planks')}`, ['#architects_palette:twisted_logs', '#forge:tools/saws']).id('kubejs:ap/twisted_planks_saw')
    })
    event.remove({ output: ap('twisted_fence'), type: 'minecraft:crafting_shaped' })
    event.remove({ output: ap('twisted_fence_gate'), type: 'minecraft:crafting_shaped' })
    addTieredFence(event, ap('twisted_fence'), ap('twisted_log'), ap('twisted_planks'))
    addTieredFenceGate(event, ap('twisted_fence_gate'), ap('twisted_log'), ap('twisted_planks'))

    // --- Lanterns: GT rings and bolts ------------------------------------
    const cage = (out, light, base) => replace(out, () =>
        event.shaped(ap(out), ['RGR', 'BLB'], {
            R: '#forge:rings/iron', G: '#forge:glass_panes', B: base, L: light,
        }).id(`kubejs:ap/${out}`))
    cage('redstone_cage_lantern', '#forge:dusts/redstone', '#forge:bolts/iron')
    cage('glowstone_cage_lantern', '#forge:dusts/glowstone', '#architects_palette:withered_bones')
    cage('algal_cage_lantern', '#forge:dusts/glowstone', ap('algal_brick'))

    // --- Cheap bulk blocks -------------------------------------------------
    // 3 hay bales made 9 bread blocks; now 1 bale + a knife makes 1
    replace('bread_block', () =>
        event.shaped(ap('bread_block'), ['HK'], { H: 'minecraft:hay_block', K: '#forge:tools/knives' })
            .id('kubejs:ap/bread_block'))
})
