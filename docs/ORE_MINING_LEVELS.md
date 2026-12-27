# Ore mining levels (GT ores)

Source of truth: `kubejs/server_scripts/zz_gtnh/stone_and_wood.js` (block tags, used by GT tools)
and `config/betterharvestlevel/blocks_zz_gtnh.json` (used by vanilla and other tools). Both are kept in sync;
checked 2026-12-26 against all 110 GTCEu ore materials.

| Level | GT pickaxe needed | BHL tier | Script group |
|---|---|---|---|
| 0 | anything | wood | (no tag) |
| 1 | flint | wood | `oresStone` (no tag) |
| 2 | bronze | iron | `oresIron` |
| 3 | steel (GT diamond is the same level) | diamond | `oresSteel` |
| 4 | tungstensteel and up | netherite | `oresDiamond` |

How the tags are set: the script reads every tool tier from Forge, strips all their "needs" tags from GT ores
(including nested `#forge:ores/<material>` entries from other mods), then adds one tag per level using the same
tier GT's own tools use for that level. To move an ore, edit only the material lists in the script and the BHL file.

## Level 0
pyrochlore

## Level 1 (flint)
almandine, apatite, asbestos, basaltic_mineral_sand, bauxite, bornite, calcite, cassiterite_sand, certus_quartz, chalcocite, chalcopyrite, chromite, cinnabar, coal, cobaltite, cooperite, copper, diatomite, electrotine, garnet_sand, goethite, granitic_mineral_sand, grossular, gypsum, lapis, lazurite, lead, malachite, mica, monazite, nether_quartz, oilsands, pyrite, quartzite, realgar, rock_salt, salt, saltpeter, soapstone, sodalite, sphalerite, trona

## Level 2 (bronze)
aluminium, alunite, barite, bastnasite, bentonite, beryllium, fullers_earth, glauconite_sand, gold, graphite, green_sapphire, hematite, iron, kyanite, lepidolite, lithium, magnesite, magnetite, molybdenite, molybdenum, neodymium, nickel, olivine, opal, pentlandite, pollucite, powellite, pyrolusite, pyrope, red_garnet, redstone, ruby, sapphire, silver, spessartine, spodumene, stibnite, sulfur, talc, tetrahedrite, thorium, tricalcium_phosphate, vanadium_magnetite, yellow_garnet, yellow_limonite, zeolite

## Level 3 (steel)
amethyst, blue_topaz, cassiterite, cobalt, diamond, emerald, galena, garnierite, ilmenite, pitchblende, plutonium, scheelite, tantalite, tin, topaz, tungstate, uraninite, wulfenite

## Level 4 (tungstensteel)
naquadah, palladium, platinum
