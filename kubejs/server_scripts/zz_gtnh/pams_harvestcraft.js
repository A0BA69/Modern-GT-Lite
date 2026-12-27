// ===================================================================
// PAM'S HARVESTCRAFT 2
// GTNH-style kitchen: the cooking tools need GT metal parts and a
// hammer, so food variety (and Spice of Life bonuses) follow progress.
// Recipes follow GTNH: iron parts + bucket + hammer/file; bakeware and juicer are stainless (HV).
// [verify every pamhc2foodcore:*item ID with /kubejs hand]
// ===================================================================

ServerEvents.recipes(event => {

    const pam = 'pamhc2foodcore'

    // --- Cooking tools ---------------------------------------------------

    // GTNH recipes (NHCore ScriptHarvestcraft). Each comes in two mirror
    // versions with hammer and file swapped, like GTNH.
    const H = '#kubejs:hammers', F = '#forge:tools/files'
    const IP = '#forge:plates/iron', IS = '#forge:screws/iron', IR = '#forge:rings/iron'
    const IRod = '#forge:rods/iron', W = '#forge:rods/wooden', B = 'minecraft:bucket'
    const SP = '#forge:plates/stainless_steel', SB = '#forge:bolts/stainless_steel'
    const both = (out, name, rows, keys) => {
        event.remove({ output: out })
        event.shaped(out, rows, keys).id(`kubejs:pam/${name}`)
        const swapped = rows.map(r => r.replace(/H/g, '#').replace(/F/g, 'H').replace(/#/g, 'F'))
        event.shaped(out, swapped, keys).id(`kubejs:pam/${name}_mirror`)
    }

    both(`${pam}:potitem`, 'pot', ['HPF', 'RBR', 'SPS'], { H: H, F: F, P: IP, R: IR, B: B, S: IS })
    both(`${pam}:skilletitem`, 'skillet', ['WIH', 'IBP', 'WFP'], { H: H, F: F, W: W, I: IRod, B: B, P: IP })
    both(`${pam}:saucepanitem`, 'saucepan', ['WFS', 'IBP', 'WHP'], { H: H, F: F, W: W, S: IS, I: IRod, B: B, P: IP })
    both(`${pam}:mixingbowlitem`, 'mixing_bowl', ['SHS', 'PBP', 'SFS'], { H: H, F: F, S: IS, P: IP, B: B })

    // Bakeware and juicer: stainless steel (HV), as in GTNH.
    event.remove({ output: `${pam}:bakewareitem` })
    event.shaped(`${pam}:bakewareitem`, ['P P', 'PHP', 'BPB'], { P: SP, H: H, B: SB })
        .id('kubejs:pam/bakeware')
    // GTNH uses a stainless drill head; GTCEu Modern has no tool heads, so a stainless gear stands in.
    event.remove({ output: `${pam}:juiceritem` })
    event.shaped(`${pam}:juiceritem`, ['PHP', 'PGP', 'BPB'], { P: SP, H: H, G: '#forge:gears/stainless_steel', B: SB })
        .id('kubejs:pam/juicer')

    event.remove({ output: `${pam}:cuttingboarditem` })
    event.shaped(`${pam}:cuttingboarditem`, ['S', 'W'], {
        S: '#kubejs:saws',
        W: '#minecraft:wooden_slabs'
    }).id('kubejs:pam/cutting_board')

    event.remove({ output: `${pam}:rolleritem` })
    event.shaped(`${pam}:rolleritem`, ['SPS', ' A '], {
        S: '#kubejs:sticks',
        P: '#minecraft:planks',
        A: '#kubejs:saws'
    }).id('kubejs:pam/roller')

    // --- Salt: GT salt dust works as Pam's salt ---------------------------
    event.shapeless(`${pam}:saltitem`, ['gtceu:salt_dust']).id('kubejs:pam/salt_from_gt')
})
