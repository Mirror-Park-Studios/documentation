---
title: Vehicle Spawner
---
# Vehicle Spawner

This page contains documentation for the `Vehicle Spawner` package, available on the store at [store.mirrorparkstudios.co.uk](https://store.mirrorparkstudios.co.uk/package/6933839).

## Requirements

The resource requires `ox_lib`.

## Configuration

Configure Vehicle Spawner in `Shared/Config.lua`. Restart the resource after making changes.

| Option | Description |
| --- | --- |
| `Debug` | Enables additional debug information. |
| `Command.Enabled` | Enables or disables the menu command. |
| `Command.Command` | The command used to open the menu. The default is `vs`. |
| `RestrictionCheck` | A function that returns `true` to allow the player to open the menu or `false` to deny access. It allows everyone by default. |
| `MenuOrder` | The registered menu identifiers to display, in order. |

`RestrictionCheck` and individual menu restrictions are client-side checks. The vehicle-spawning event does not repeat those checks.

### Creating Menus

Menu files are stored in `Menus`. Use `Menus/_EXAMPLE.lua` as a starting point for a new file, then:

1. Set a unique `MenuIdentifier` and create the menu structure.
2. Keep `registerVehicleMenu(MenuIdentifier, MenuStructure)` at the end of the file.
3. Add the identifier to `Config.MenuOrder`.

The identifier passed to `registerVehicleMenu` must match the entry in `MenuOrder`. The supplied example uses the identifier `EXAMPLE` even though its filename is `_EXAMPLE.lua`.

Each menu can contain nested `children` or a vehicle entry with `args`. A `restrictionCheck` function can be added to a menu or item to control whether it is displayed.

**Example:**

```lua
local MenuIdentifier = "Police"

local MenuStructure = {
    title = "Police",
    children = {
        {
            title = "Patrol Car",
            args = {
                spawnCode = "police",
                vrm = "POLICE",
                livery = 0
            }
        }
    }
}

registerVehicleMenu(MenuIdentifier, MenuStructure)
```

Add `"Police"` to `Config.MenuOrder` to display this menu.

### Vehicle Options

| Option | Description |
| --- | --- |
| `spawnCode` | Required vehicle model or spawn code. |
| `vrm` | Optional number plate text. |
| `livery` | Optional vehicle livery index. |
| `mods` | Optional mod types and their selected indices, such as `VMT_CHASSIS2 = 1`. |
| `color` | Optional vehicle colours: `primary`, `secondary`, `pearlescentColor`, and `wheelColor`. |

For `color`, provide both `primary` and `secondary` to set the main colours, and both `pearlescentColor` and `wheelColor` to set the extra colours. Mod names must match the [FiveM vehicle mod types](https://docs.fivem.net/natives/?_0x6AF0636DDEDCB6DD).

## Usage

Use `/vs`, or the command configured in `Config.Command`, to open the menu. Select a category and vehicle to spawn it.

If you are driving a vehicle when spawning another, the current vehicle is deleted. The new vehicle is spawned in front of you and you are placed in the driver's seat.

## Client Integration

Other client scripts can open the menu using:

```lua
TriggerEvent("MirrorParkStudios-VehicleSpawner:openMenu")
```

This event applies `Config.RestrictionCheck` before displaying the menu.
