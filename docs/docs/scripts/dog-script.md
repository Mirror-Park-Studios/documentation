---
title: Dog Script
---
# Dog Script

This page contains documentation for the `Dog Script` package, available on the store at [store.mirrorparkstudios.co.uk](https://store.mirrorparkstudios.co.uk/package/6588229).

## Requirements

The resource requires `ox_lib`.

## Configuration

Configure Dog Script in `Shared/Config.lua`.

### General Configuration

| Option | Description |
| --- | --- |
| `AttackOnMovement` | When attacking without aiming, target a moving player in front of the handler if `true`; if `false`, check whether the player is a civilian using `isPlayerCivilian`. |
| `DefaultKeybinds` | The default keys for the menu and dog actions. An empty string leaves an action unbound by default. |
| `Breeds` | The breed names and ped models available in the spawn menu. |
| `DogTypes` | The dog types available in the spawn menu. |
| `IndicaterProps` | Prop models that cause a dog of the matching type to indicate nearby. Keep this spelling in the configuration. |
| `Animations.Default` | The default animation dictionary and animation for each dog action. |
| `Animations.Custom` | Breed-specific animation sets that replace the default set for the named breed. |

The configured dog type determines which entries in `IndicaterProps` are checked. By default, indicator props are configured for `Drugs / Firearms` and `Missing Persons`.

:::warning
The civilian check is not applied to aimed attacks, or to movement-based attacks when `AttackOnMovement` is enabled. Configure and test your integration before relying on it to protect players from attacks.
:::

### Access and Search Integration

The resource includes editable integration functions:

| Function | File | Description |
| --- | --- | --- |
| `oDogScript:authorisationCheck` | `Server/sv_utils.lua` | The server event that determines whether the dog menu is available. It authorizes everyone by default. |
| `isPlayerCivilian(playerId, playerPed)` | `Client/cl_utils.lua` | Determines whether a player can be selected as a civilian for tracking, searching, and non-movement-based targeting. It returns `true` by default. |
| `getPlayerInventory(playerId, playerPed)` | `Client/cl_utils.lua` | Supplies the result displayed when searching a player. |
| `getVehicleInventory(vehicle)` | `Client/cl_utils.lua` | Supplies the result displayed when searching a vehicle. |
| `showResults(header, notification)` | `Client/cl_utils.lua` | Displays search results. |
| `showNotification(type, header, notification)` | `Client/cl_utils.lua` | Displays script notifications. |

The default inventory functions return `None`; integrate them with your inventory system to display actual results. The dog sits when a search result is not `None`.

## Usage

Press `F1` or use `/dog` to open the menu. Under **Spawning Options**, select and confirm a breed and dog type, then select **Spawn Dog**. Delete your current dog before spawning another.

The **Dog Options** menu provides follow, paw, sit, lay, bark, vehicle, teleport, track, player search, and vehicle search actions. Press `R` by default to issue the attack action.

Additional keybinds can be configured in `Config.DefaultKeybinds` or assigned by players in FiveM's keybind settings.

### Commands

| Command | Description |
| --- | --- |
| `/dog` | Open the dog menu. |
| `/dog_delete` | Delete the current dog. |
| `/dog_follow` | Toggle following. |
| `/dog_sit` | Make the dog sit. |
| `/dog_lay` | Make the dog lie down. |
| `/dog_paw` | Make the dog give a paw. |
| `/dog_bark` | Make the dog bark. |
| `/dog_vehicle` | Put the dog in or take it out of a vehicle. |
| `/dog_teleport` | Teleport the dog to the handler. |
| `/dog_attack` | Issue the attack action. |
| `/dog_search` | Search a nearby eligible player. |
| `/dog_searchVehicle` | Search the current vehicle or one in front of the handler. |
| `/dog_track` | Track a nearby eligible player. |
