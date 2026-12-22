// ===================================================================
// SHARED HELPERS
// Loaded first (files load alphabetically). Everything declared here at
// the top level is visible to every other server script.
// Keep ALL wood lists here so every file agrees on which woods exist.
// ===================================================================

// --- Wood lists -----------------------------------------------------

const vanillaOverworldWoods = ['oak', 'spruce', 'birch', 'jungle', 'acacia', 'dark_oak', 'mangrove', 'cherry']
const vanillaNetherWoods = ['crimson', 'warped']
const tconstructWoods = ['skyroot', 'greenheart', 'enderbark', 'bloodshroom'] // [verify] bloodshroom fence/gate/door IDs
const bopWoods = ['fir', 'pine', 'maple', 'redwood', 'mahogany', 'jacaranda', 'palm', 'willow', 'magic', 'umbran', 'hellbark', 'empyreal']
// Dead wood gives 1 plank per log, but is normal for fences, gates, doors
const bopWoodsWithDead = bopWoods.concat(['dead'])

// Vanilla + Tinkers woods that share the "minecraft:/tconstruct:" naming
const woodTypes = vanillaOverworldWoods.concat(vanillaNetherWoods, ['bamboo'], tconstructWoods)

function getLogId(wood) {
    if (vanillaNetherWoods.includes(wood)) return `minecraft:${wood}_stem`
    if (wood === 'bamboo') return 'minecraft:bamboo_block'
    if (tconstructWoods.includes(wood)) return `tconstruct:${wood}_log`
    return `minecraft:${wood}_log`
}

function getPlankId(wood) {
    return tconstructWoods.includes(wood)
        ? `tconstruct:${wood}_planks`
        : `minecraft:${wood}_planks`
}

function getWoodItem(wood, suffix) {
    return tconstructWoods.includes(wood)
        ? `tconstruct:${wood}_${suffix}`
        : `minecraft:${wood}_${suffix}`
}

// --- Recipe ID helper -----------------------------------------------
// Turns 'minecraft:oak_fence' + 'screw' into 'kubejs:oak_fence_screw'
function rid(output, suffix) {
    const path = output.replace(/^\d+x /, '').split(':')[1]
    return suffix ? `kubejs:${path}_${suffix}` : `kubejs:${path}`
}

// --- Tiered wood recipes (GTNH style) -------------------------------
// Tier 1: raw logs (or solid block), poor yield
// Tier 2: iron-tier screws + screwdriver, 2x yield
// Tier 3: steel screws + screwdriver, 4x yield

function addTieredFence(event, output, basic, plank) {
    event.remove({ output: output })
    event.shaped(output, ['SPS', 'SPS', 'SPS'], {
        S: 'minecraft:stick',
        P: basic
    }).id(rid(output, 'basic'))
    event.shaped(`2x ${output}`, ['ISI', 'TPT', 'TPT'], {
        I: '#kubejs:iron_tier_screws',
        S: '#kubejs:screwdrivers',
        T: 'minecraft:stick',
        P: plank
    }).id(rid(output, 'iron'))
    event.shaped(`4x ${output}`, ['FSF', 'TPT', 'TPT'], {
        F: 'gtceu:steel_screw',
        S: '#kubejs:screwdrivers',
        T: 'minecraft:stick',
        P: plank
    }).id(rid(output, 'steel'))
}

function addTieredFenceGate(event, output, basic, plank) {
    event.remove({ output: output })
    event.shaped(output, ['F F', 'PSP', 'PSP'], {
        S: 'minecraft:stick',
        F: 'minecraft:flint',
        P: basic
    }).id(rid(output, 'basic'))
    event.shaped(`2x ${output}`, ['ISI', 'PTP', 'PTP'], {
        I: '#kubejs:iron_tier_screws',
        S: '#kubejs:screwdrivers',
        T: 'minecraft:stick',
        P: plank
    }).id(rid(output, 'iron'))
    event.shaped(`4x ${output}`, ['FSF', 'PTP', 'PTP'], {
        F: 'gtceu:steel_screw',
        S: '#kubejs:screwdrivers',
        T: 'minecraft:stick',
        P: plank
    }).id(rid(output, 'steel'))
}

function addTieredDoorAndTrapdoor(event, door, trapdoor, plank) {
    event.remove({ output: door })
    event.shaped(door, ['PTS', 'PRF', 'PPB'], {
        P: plank,
        T: trapdoor,
        S: '#kubejs:screwdrivers',
        R: '#kubejs:iron_tier_rings',
        F: '#kubejs:iron_tier_screws',
        B: '#kubejs:saws'
    }).id(rid(door))

    event.remove({ output: trapdoor })
    event.shaped(trapdoor, ['BPT', 'PSP', 'TPB'], {
        B: '#kubejs:iron_tier_bolts',
        P: plank,
        T: '#kubejs:sticks',
        S: '#kubejs:screwdrivers'
    }).id(rid(trapdoor, 'iron'))
    event.shaped(`2x ${trapdoor}`, ['BPT', 'PSP', 'TPB'], {
        B: 'gtceu:steel_bolt',
        P: plank,
        T: '#kubejs:sticks',
        S: '#kubejs:screwdrivers'
    }).id(rid(trapdoor, 'steel'))
}

// --- GT shorthand ---------------------------------------------------
// Usage: .EUt(tierEU('mv'))  ->  120 EU/t
const gtTierIndex = { ulv: 0, lv: 1, mv: 2, hv: 3, ev: 4, iv: 5, luv: 6, zpm: 7, uv: 8 }
function tierEU(tier) {
    return GTValues.VA[gtTierIndex[tier.toLowerCase()]]
}
