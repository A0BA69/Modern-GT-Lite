// early_game_fixes.js - fixes from the 1.2.0 playtest (Introduction chapter)
// Goes in kubejs/server_scripts/zz_gtnh/.

ServerEvents.recipes(event => {
    // ---------- Torches (GTNH style) ----------
    // Resin torch now needs string too, and makes 2 instead of 3.
    event.remove({ id: 'gtceu:shaped/sticky_resin_torch' })
    event.remove({ output: 'minecraft:torch', input: 'gtceu:sticky_resin', type: 'minecraft:crafting_shaped' })
    event.shaped('2x minecraft:torch', ['T', 'R', 'S'], {
        T: '#forge:string',
        R: 'gtceu:sticky_resin',
        S: '#forge:rods/wooden',
    }).id('kubejs:torch_sticky_resin')

    // ---------- Coated board: no 1-at-a-time hand recipe ----------
    event.remove({ id: 'gtceu:shapeless/coated_board_1x' })

    // ---------- Resistors: 1 per craft, no paper ----------
    // R = resin, F = fine copper wire, W = copper wire, C = coal or carbon dust
    event.remove({ output: 'gtceu:resistor', type: 'minecraft:crafting_shaped' })
    ;['gtceu:coal_dust', 'gtceu:carbon_dust'].forEach(dust => {
        event.shaped('gtceu:resistor', ['RFR', 'WCW', ' F '], {
            R: 'gtceu:sticky_resin',
            F: 'gtceu:fine_copper_wire',
            W: 'gtceu:copper_single_wire',
            C: dust,
        }).id(`kubejs:resistor_${dust.split(':')[1]}`)
    })

    // ---------- Books: no sticky resin book ----------
    event.remove({ output: 'minecraft:book', input: 'gtceu:sticky_resin' })

    // ---------- Barrel ----------
    // P = any planks, R = long iron rod, H = hammer, S = sticky resin
    event.remove({ output: 'minecraft:barrel', type: 'minecraft:crafting_shaped' })
    event.remove({ output: 'minecraft:barrel', type: 'minecraft:crafting_shapeless' })
    event.shaped('minecraft:barrel', ['PPP', 'RHR', 'PSP'], {
        P: '#minecraft:planks',
        R: 'gtceu:long_iron_rod',
        H: '#forge:tools/hammers',
        S: 'gtceu:sticky_resin',
    }).id('kubejs:barrel')

    // ---------- Paper ----------
    // All hand paper recipes replaced. Machine recipes are untouched.
    event.remove({ output: 'minecraft:paper', type: 'minecraft:crafting_shaped' })
    event.remove({ output: 'minecraft:paper', type: 'minecraft:crafting_shapeless' })
    // Chad pressed between smooth stone slabs
    event.shaped('2x minecraft:paper', [' S ', 'CCC', ' S '], {
        S: 'minecraft:smooth_stone_slab',
        C: 'gtceu:paper_dust',
    }).id('kubejs:paper_from_chad')
    // Wood pulp soaked with a water bucket (the bucket is given back)
    event.shaped('2x minecraft:paper', ['WWW', 'WBW', 'WWW'], {
        W: 'gtceu:wood_dust',
        B: 'minecraft:water_bucket',
    }).id('kubejs:paper_from_pulp')
    // Same with a fired clay water bucket (gives back the empty clay bucket)
    event.shaped('2x minecraft:paper', ['WWW', 'WBW', 'WWW'], {
        W: 'gtceu:wood_dust',
        B: 'tic3nh:water_clay_bucket',
    }).replaceIngredient('tic3nh:water_clay_bucket', 'tic3nh:clay_bucket').id('kubejs:paper_from_pulp_clay_bucket')

    // ---------- Bread: only from dough ----------
    // Removes "grain -> bread" crafting (vanilla 3 wheat and Pam's #forge:grain).
    // Dough smelting and Pam's bakeware + dough are kept.
    event.remove({ id: 'minecraft:bread' })
    event.remove({ output: 'minecraft:bread', input: '#forge:grain' })
})

// ---------- Pam's fruit: drop when the leaf above is broken ----------
// Pam's fruit blocks don't check what holds them up, so they float once the leaves are gone.
// This catches leaves broken by players (not natural leaf decay).
BlockEvents.broken(event => {
    const block = event.block
    if (!block.hasTag('minecraft:leaves')) return
    const below = block.down
    if (below.id.startsWith('pamhc2trees:pam')) {
        event.level.destroyBlock(below.pos, true)
    }
})
