---
title: Police Shields
---
# Police Shields

This page contains documentation for the `Police Shields` package, available on the store at [store.mirrorparkstudios.co.uk](https://store.mirrorparkstudios.co.uk/package/6220341).

## Requirements

Once you've purchased and downloaded the package, it is ready-to-run within your FiveM server.

## Configuration

Configure Police Shields in `Shared/Config.lua`. Restart the resource after making changes.

### Weapon Configuration

| Option | Description |
| --- | --- |
| `PistolWeapon` | The weapon selected or given when a ballistic shield is equipped. |
| `PistolWeaponComponents` | A list of components to apply to the configured pistol. |
| `BatonWeapon` | The weapon selected or given when a long or short shield is equipped. |

### Command Configuration

| Option | Description |
| --- | --- |
| `Commands.Enabled` | Enables or disables the shield commands. |
| `Commands.BallisticShield` | The command used to toggle the ballistic shield. |
| `Commands.LongShield` | The command used to toggle the long shield. |
| `Commands.ShortShield` | The command used to toggle the short shield. |
| `Commands.ShieldUp` | The command used to raise or lower a long or short shield. |

### Export Configuration

Set `Exports.Enabled` to `true` to enable client exports for the shield actions.

:::warning
In this version, export names are taken from the corresponding `Commands` settings, not the names in `Config.Exports`. Changing a command name also changes its export name, even if commands are disabled.
:::

## Usage

With commands enabled, use the following default commands:

| Command | Description |
| --- | --- |
| `/ballisticshield` | Equip or remove the ballistic shield. |
| `/longshield` | Equip or remove the long shield. |
| `/shortshield` | Equip or remove the short shield. |
| `/shieldup` | Raise or lower an equipped long or short shield. |

Remove the current shield before equipping another type. Command names can be changed in `Config.Commands`.

## Client Exports

Other client scripts can call the enabled exports using the resource's folder name and the configured command name. With the resource named `PoliceShields`, the default exports are:

| Export | Description |
| --- | --- |
| `ballisticshield()` | Equip or remove the ballistic shield. |
| `longshield()` | Equip or remove the long shield. |
| `shortshield()` | Equip or remove the short shield. |
| `shieldup()` | Raise or lower an equipped long or short shield. |

For example:

```lua
exports["PoliceShields"]:ballisticshield()
```

Replace `PoliceShields` with the resource folder name if it differs on your server.
