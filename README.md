# Modern GT Lite

A GregTech New Horizons–inspired modpack for Minecraft 1.20.1 (Forge 47.4.10), built around
[GregTech CEu Modern](https://github.com/GregTechCEu/GregTech-Modern).

The goal is GTNH-style progression on a modern Minecraft version: a flint-gated stone age,
a slow and deliberate steam age, and other mods (Applied Energistics 2, Tinkers' Construct,
Pam's HarvestCraft 2, Apotheosis) woven into GregTech's voltage tiers instead of bypassing them.

> **Status:** in active development. A new major version (2.0, 3.0, ...) means start a new world.

**[Download](../../releases/latest)** · **[Changelog](../../releases)** · **[Report a bug](../../issues/new)** · **[Known issues](../../issues)** · **[GregTech wiki](https://gregtechceu.github.io/GregTech-Modern/1.20.1/)**

## Playing

Releases are published on the [Releases page](../../releases). Each release's notes are the changelog for that version.
Download the CurseForge zip and import it into Prism Launcher or the CurseForge app.

## Building and testing

The pack is managed with [packwiz](https://packwiz.infra.link/).

```bash
packwiz serve                # serve the pack locally for a test instance
packwiz curseforge export    # build a CurseForge zip
```

For a Prism test instance, put `packwiz-installer-bootstrap.jar` in the instance's `minecraft`
folder and set the pre-launch command to:

```
"$INST_JAVA" -jar packwiz-installer-bootstrap.jar http://localhost:8080/pack.toml
```

## Bugs and feedback

Found a bug, a soft lock or a broken recipe? [Open an issue](../../issues/new) with your pack version,
what you were doing, and a screenshot or `latest.log` if the game crashed. Check the
[open issues](../../issues) first in case it's already reported.

## Where things are

| Path | Contents |
|---|---|
| `kubejs/server_scripts/zz_gtnh/` | This pack's recipe changes (loaded after the base pack's scripts) |
| `kubejs/startup_scripts/zz_gtnh/` | This pack's new items and materials |
| `config/gtceu.yaml` | GregTech difficulty settings |
| `config/ftbquests/` | Quest book |
| `mods/` | One `.pw.toml` file per mod |

## Servers

There is no server pack yet. One is planned for a later version.

## Credits and license

This pack is a fork of the
[GregTech CEu Modern Community Pack](https://github.com/GregTechCEu/GregTech-Modern-Community-Pack),
created by [ursamina](https://github.com/ursamina), maintained by [Deepacat](https://github.com/Deepacat),
and improved by [its contributors](https://github.com/GregTechCEu/GregTech-Modern-Community-Pack/graphs/contributors).
Their quest book, scripts and configuration are the foundation of this pack.

Like the original, this pack is licensed under the
[GNU Lesser General Public License v2.1](LICENSE).
