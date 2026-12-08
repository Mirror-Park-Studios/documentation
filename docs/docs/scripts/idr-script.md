---
title: IDR Script
---
# IDR Script

This page contains documentation for the `IDR Script` package, available on the store at [store.mirrorparkstudios.co.uk](https://store.mirrorparkstudios.co.uk/package/6633566).

## Requirements

The resource requires `ox_lib` and `ox_target`.

The default access check also expects `LocalPlayer.state.groups` to contain the configured group IDs. Customize the check if your server uses a different permissions system.

## Configuration

Configure the IDR Script in `Config.lua`.

| Option | Description |
| --- | --- |
| `Debug` | Enables additional debug information. |
| `RestrictionCheck` | Determines whether a player can use the **View IDR** target interaction on a vehicle. |
| `DefaultSpeed` | The default street speed limit displayed in recordings, in MPH. |
| `AdjustedSpeeds` | Street names and their speed limits in MPH, overriding `DefaultSpeed` when the main street name matches. |

### Restricting Access

`RestrictionCheck` receives the targeted vehicle entity and should return `true` to allow the interaction or `false` to hide it. The supplied check uses player group IDs and the vehicle class.

### Street Speed Limits

Add street names as keys in `AdjustedSpeeds`. Names must match the in-game main street name:

```lua
Config.DefaultSpeed = 30
Config.AdjustedSpeeds = {
    ["Great Ocean Highway"] = 70,
    ["Route 68"] = 60
}
```

These settings affect the limit displayed in the log; they do not limit vehicle speed.

## Usage

While a player is driving, the script records snapshots when the driver enters or leaves the vehicle, the main street changes, engine health changes, or the vehicle siren is enabled or disabled. Drivers can also use `/idr` to create a manual entry.

To view a vehicle's entries, use the **View IDR** target interaction on that vehicle. Select **Export** to copy the displayed table for pasting into a spreadsheet. Press `Esc` to close the viewer.

Entries include the player name, server and in-game times, speed, configured street limit, street, engine health, siren state, and reason for the entry. Speed and street limits are displayed in MPH.

:::tip
Entries are snapshots, not a continuous recording. Vehicle logs are stored in server memory and are cleared when the resource restarts.
:::
