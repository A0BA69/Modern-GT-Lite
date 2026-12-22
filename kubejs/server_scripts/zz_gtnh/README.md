# zz_gtnh

GTNH-style changes on top of the GregTech Community Pack. These live in
`kubejs/server_scripts/zz_gtnh/` so they load after the Community Pack's own scripts
and can override them. KubeJS only loads `.js` files, so this README is ignored in game.
Keep `kubejs/data/minecraft/loot_tables/blocks/gravel.json` (removes flint from gravel).

| File | What it covers |
|---|---|
| 00_helpers.js | Shared wood lists, tiered fence/gate/door functions, `tierEU('mv')`, `rid()` |
| tags.js | Tool tags (mallets, mortars, screwdrivers, saws, hammers), screws/rings/bolts, logs |
| vanilla_early_game.js | Flint basics, seeds, nether bricks, beds, carpets, enchanting table |
| gtceu_steel_and_coke.js | Coke oven (now with creosote), primitive blast furnace steel, cassiterite fix |
| wood.js | Planks, wood pulp, fences, gates, doors, trapdoors (vanilla, Tinkers, BoP, rubber) |
| tinkers.js | Punji, smeltery/foundry controllers, grout and seared bricks via GT |
| pams_harvestcraft.js | Pam's cooking tools need GT plates + hammer, GT salt -> Pam's salt |
| apotheosis.js | Apotheosis tables gated bronze -> steel -> LV -> MV |
| stone_and_wood.js | Flint from 3 gravel, Storage Drawers need iron plates (backpacks keep Community Pack gating) |

AE2 uses the Community Pack's own scripts (no `ae2.js` here). GT recipe switches and ore
spacing are in `config/gtceu.yaml`.

Lines marked `[verify]` use item IDs that weren't checked in game. After `/reload`,
read `logs/kubejs/server.log` for any "unknown item" errors and fix those IDs.
