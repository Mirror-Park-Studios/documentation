---
title: Rescue Props
---
# Rescue Props

This page contains documentation for the `Rescue Props` package, available on the store at [store.mirrorparkstudios.co.uk](https://store.mirrorparkstudios.co.uk/package/6536467).

## Requirements

The resource requires `ox_lib`. A supported target resource (`ox_target`, `qb-target`, or `qtarget`) is needed to interact with placed props.

## Configuration

Configure Rescue Props in `Shared/Config.lua`.

| Option | Description |
| --- | --- |
| `Debug` | Enables additional debug information. |
| `Locale` | The language used for equipment names in the selection menu. Languages are defined in `Shared/Locales.lua`. |
| `DefaultKeybind` | The default key used to place carried equipment. |
| `Commands.Enabled` | Enables or disables the spawn and return commands. |
| `Commands.Spawn` | The command used to open the equipment selection menu. |
| `Commands.Return` | The command used to return the equipment currently being carried. |
| `RequiredJobs` | A list of job names allowed to use target interactions. An empty list allows everyone. |

Supported frameworks are detected automatically. In standalone mode, the default job check allows everyone; customize `Client/Bridge/Framework/default.lua` if you need restrictions.

### Available Equipment

The following case-sensitive item names are configured in the resource:

| Item name | Equipment |
| --- | --- |
| `PrimaryBag` | Ambulance primary bag |
| `ALSBag` | Ambulance ALS bag |
| `O2Canister` | Oxygen canister |
| `FireBag` | Fire bag |
| `PaxBagRed` | Red PAX bag |
| `PaxBagBlue` | Blue PAX bag |
| `FatalityBag` | Fatality bag |
| `AerocaseBag` | Aerocase bag |
| `BELSKit` | BELS kit |
| `Stryker` | Stryker stretcher |

## Usage

Use `/rescueProp` to select and carry equipment, or `/returnProp` to return the item being carried. These command names can be changed in `Config.Commands`.

Press `E` by default to place carried equipment. The placement key can be changed in FiveM's keybind settings under **Place Rescue Prop**.

Target interactions include opening and closing supported bags, removing or returning the primary bag's oxygen canister, and adjusting the Stryker.

## Client Exports

These exports are available to other client scripts. Replace `MPS-RescueProps` with the resource folder name if it differs on your server.

### `SpawnEquipment(itemName)`

Carries the configured item identified by the case-sensitive `itemName` string. It returns no value. An invalid or missing name does nothing.

If the same item is already being carried, it is returned. If a different item is being carried, the call does nothing; return or place it first.

```lua
exports["MPS-RescueProps"]:SpawnEquipment("PrimaryBag")
```

### `ReturnEquipment()`

Returns the currently carried item. It takes no arguments, returns no value, and does nothing if no item is being carried.

```lua
exports["MPS-RescueProps"]:ReturnEquipment()
```

### `HasProp()`

Takes no arguments and returns `true` if the player is carrying equipment, or `false` otherwise. A placed item is not considered carried.

```lua
local carrying = exports["MPS-RescueProps"]:HasProp()
```
