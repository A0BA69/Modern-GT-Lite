// ===================================================================
// GTCEU: COKE OVEN, PRIMITIVE BLAST FURNACE, MATERIAL FIXES
// Primitive multiblocks take no EU, so these recipes have no .EUt().
// ===================================================================
 
ServerEvents.recipes(event => {
 
    // --- Coke oven ------------------------------------------------------
    // FIX: the old replacement had no fluid output, so creosote was lost.
    // 500 mB per coal is GT's default. [verify against the coal block recipe in JEI]
 
    event.remove({ output: 'gtceu:coke_gem', type: 'gtceu:coke_oven' })
    event.recipes.gtceu.coke_oven('kubejs:coal_to_coke')
        .itemInputs('minecraft:coal')
        .itemOutputs('gtceu:coke_gem')
        .outputFluids('gtceu:creosote 500')
        .duration(1800)
 
    // --- Primitive blast furnace: steel ---------------------------------
    // Every combination of iron source x fuel, generated from two tables
    // instead of 17 hand-written blocks. Results are identical to before.
 
    event.remove({ output: 'gtceu:steel_ingot', type: 'gtceu:primitive_blast_furnace' })
 
    const pbfFuels = [
        // id suffix      item                    iron  steel  ash item              iron%  steel%  ticks
        ['coke_gem',     'gtceu:coke_gem',        2,    1,     'gtceu:ash_dust',      2222,  1111,   4800],
        ['coal_gem',     'minecraft:coal',        4,    2,     'gtceu:dark_ash_dust', 4444,  2222,   7200],
        ['coal_dust',    'gtceu:coal_dust',       4,    2,     'gtceu:dark_ash_dust', 4444,  2222,   7200],
        ['charcoal_gem', 'minecraft:charcoal',    4,    2,     'gtceu:dark_ash_dust', 4444,  2222,   7200],
        ['charcoal_dust','gtceu:charcoal_dust',   4,    2,     'gtceu:dark_ash_dust', 4444,  2222,   7200]
    ]
 
    // (Plain index access: KubeJS's Rhino engine doesn't reliably support destructuring)
    pbfFuels.forEach(f => {
        const name = f[0], fuel = f[1], ironAmt = f[2], steelAmt = f[3]
        const ash = f[4], ironChance = f[5], steelChance = f[6], ticks = f[7]
        // GTCEu 8: chancedOutput(itemId, chance). The old third "tier boost" argument
        // was removed, and passing it makes GT read the call as a material recipe.
        // Iron ingot
        event.recipes.gtceu.primitive_blast_furnace(`kubejs:steel_from_${name}`)
            .itemInputs('minecraft:iron_ingot', `${ironAmt}x ${fuel}`)
            .itemOutputs('gtceu:steel_ingot')
            .chancedOutput(ash, ironChance)
            .duration(ticks)
        // Iron dust
        event.recipes.gtceu.primitive_blast_furnace(`kubejs:steel_from_${name}_iron_dust`)
            .itemInputs('gtceu:iron_dust', `${ironAmt}x ${fuel}`)
            .itemOutputs('gtceu:steel_ingot')
            .chancedOutput(ash, ironChance)
            .duration(ticks)
        // Steel dust (cheaper: already steel)
        event.recipes.gtceu.primitive_blast_furnace(`kubejs:steel_from_${name}_steel_dust`)
            .itemInputs('gtceu:steel_dust', `${steelAmt}x ${fuel}`)
            .itemOutputs('gtceu:steel_ingot')
            .chancedOutput(ash, steelChance)
            .duration(ticks)
        // Bulk: iron block, guaranteed ash
        event.recipes.gtceu.primitive_blast_furnace(`kubejs:steel_bulk_${name}`)
            .itemInputs('minecraft:iron_block', `${ironAmt * 9}x ${fuel}`)
            .itemOutputs('9x gtceu:steel_ingot', `${ironAmt}x ${ash}`)
            .duration(ticks * 9)
    })
 
    // --- Cassiterite fix ------------------------------------------------
 
    event.remove({ output: 'gtceu:tiny_cassiterite_dust' })
    event.shapeless('9x gtceu:tiny_cassiterite_dust', ['gtceu:cassiterite_dust'])
        .id('kubejs:tiny_cassiterite_dust')
 
    event.remove({ output: 'gtceu:tiny_cassiterite_sand_dust' })
    event.shapeless('9x gtceu:tiny_cassiterite_sand_dust', ['gtceu:cassiterite_sand_dust'])
        .id('kubejs:tiny_cassiterite_sand_dust')
 
    // --- Compressed fireclay by hand (PBF softlock fix) -------------------
    // With harderBrickRecipes on, the GT 8 snapshot has no hand recipe for
    // compressed fireclay (same gap the Community Pack patched for coke clay
    // in gregtech/temporary_fixes.js). 8 fireclay dust around a brick wooden
    // form -> 8 compressed fireclay; the form is kept. Smelt them into firebricks.
    event.shaped('8x gtceu:compressed_fireclay', ['DDD', 'DFD', 'DDD'], {
        D: 'gtceu:fireclay_dust',
        F: 'gtceu:brick_wooden_form'
    }).keepIngredient('gtceu:brick_wooden_form')
        .id('kubejs:compressed_fireclay_by_hand')
})
 
