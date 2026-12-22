// ===================================================================
// PAM'S HARVESTCRAFT 2
// GTNH-style kitchen: the cooking tools need GT metal parts and a
// hammer, so food variety (and Spice of Life bonuses) follow progress.
// Metal tools need iron plates; the juicer needs steel.
// [verify every pamhc2foodcore:*item ID with /kubejs hand]
// ===================================================================

ServerEvents.recipes(event => {

    const pam = 'pamhc2foodcore'

    // --- Cooking tools ---------------------------------------------------

    event.remove({ output: `${pam}:potitem` })
    event.shaped(`${pam}:potitem`, ['P P', 'PHP', 'PPP'], {
        P: '#forge:plates/iron',
        H: '#kubejs:hammers'
    }).id('kubejs:pam/pot')

    event.remove({ output: `${pam}:skilletitem` })
    event.shaped(`${pam}:skilletitem`, ['PP ', 'PPH', '  S'], {
        P: '#forge:plates/iron',
        H: '#kubejs:hammers',
        S: '#kubejs:sticks'
    }).id('kubejs:pam/skillet')

    event.remove({ output: `${pam}:saucepanitem` })
    event.shaped(`${pam}:saucepanitem`, ['P  ', 'PH ', '  S'], {
        P: '#forge:plates/iron',
        H: '#kubejs:hammers',
        S: '#kubejs:sticks'
    }).id('kubejs:pam/saucepan')

    event.remove({ output: `${pam}:bakewareitem` })
    event.shaped(`${pam}:bakewareitem`, ['PHP', 'PPP'], {
        P: '#forge:plates/iron',
        H: '#kubejs:hammers'
    }).id('kubejs:pam/bakeware')

    event.remove({ output: `${pam}:juiceritem` })
    event.shaped(`${pam}:juiceritem`, [' R ', 'PHP'], {
        R: '#forge:rods/steel',
        P: '#forge:plates/steel',
        H: '#kubejs:hammers'
    }).id('kubejs:pam/juicer')

    event.remove({ output: `${pam}:cuttingboarditem` })
    event.shaped(`${pam}:cuttingboarditem`, ['S', 'W'], {
        S: '#kubejs:saws',
        W: '#minecraft:wooden_slabs'
    }).id('kubejs:pam/cutting_board')

    event.remove({ output: `${pam}:mixingbowlitem` })
    event.shaped(`${pam}:mixingbowlitem`, ['P P', ' P ', ' M '], {
        P: '#minecraft:planks',
        M: '#kubejs:soft_mallets'
    }).id('kubejs:pam/mixing_bowl')

    event.remove({ output: `${pam}:rolleritem` })
    event.shaped(`${pam}:rolleritem`, ['SPS', ' A '], {
        S: '#kubejs:sticks',
        P: '#minecraft:planks',
        A: '#kubejs:saws'
    }).id('kubejs:pam/roller')

    // --- Salt: GT salt dust works as Pam's salt ---------------------------
    event.shapeless(`${pam}:saltitem`, ['gtceu:salt_dust']).id('kubejs:pam/salt_from_gt')
})
