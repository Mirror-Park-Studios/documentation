---
title: Fire Alarms
---
# Fire Alarms

This page contains documentation for the `Fire Alarms` package, available on the store at [store.mirrorparkstudios.co.uk](https://store.mirrorparkstudios.co.uk/package/6218339).

## Requirements

Once you've purchased and downloaded the package, it is ready-to-run within your FiveM server.

## Configuration

Configure the Fire Alarms resource in `Shared/Config.lua`.

### General Configuration

| Option | Description |
| --- | --- |
| `Debug` | Enables additional debug information. |
| `Locale` | The language used for interaction prompts. Languages are defined in `Shared/Locales.lua`. |
| `Restrictions.CallPoints` | A list of job names allowed to activate call points. An empty list allows everyone. |
| `Restrictions.Panel` | A list of job names allowed to use the control panel key. An empty list allows everyone. |
| `PanelMasterCode` | The default control panel access code. Use exactly four digits, each between `1` and `4`. |

Supported frameworks are detected automatically. In standalone mode, the default job check allows everyone; customize `Client/Bridge/Framework/default.lua` if you need restrictions.

:::tip
Change the default panel code before using the resource. A building's `MasterCode` overrides `PanelMasterCode` for that building.
The panel code provides level 2 access independently of the panel key's job restrictions.
:::

### Building Configuration

Building configurations are stored in `Shared/buildingConfigs`. Existing configurations are included with the resource. To configure another building, copy `Template.lua`, update its coordinates and settings, and uncomment the `addBuildingData` line at the end of the new file with a unique building name.

| Option | Description |
| --- | --- |
| `ActivationPoints` | Call points that players can use to activate the alarm. Each point has a `Name`, `Coords`, and `Zone`. |
| `Sounders` | Locations where alarm sounds play. Each sounder has `Coords`, a `SoundFile`, `Radius`, and `Volume`. |
| `ControlPanels` | Locations where players can access the alarm panel. |
| `Sprinklers` | Optional sprinkler locations and their zones. |
| `SmokeDetectors` | Optional smoke detector locations and their zones. |
| `COSupression` | Optional CO2 suppression locations and their zones. Keep this spelling in the configuration. |
| `MasterCode` | Optional panel access code for this building, overriding the default. |

For call points, panels, sprinklers, smoke detectors, and suppression points, add `PropSpawn` with a `Prop` model and `Rotation` to spawn a prop. Omit it when the prop already exists in the map. The template contains examples of both approaches.

Sound files are stored in `html/sounds` as `.ogg` files. Set `SoundFile` to the filename without the extension; for example, use `Bell` for `Bell.ogg`.

## Usage

Approach a configured call point and press `E` to activate the alarm. Approach a control panel and press `E` to open it.

Players with access to the panel key can use it to operate the panel. Alternatively, enter the panel access code for level 2 access. The panel can silence the alarm and panel sound, reset a silenced alarm, and play announcements.

## Fire and Smoke Integration

Fire and smoke detection requires another script to send the detection coordinates to the Fire Alarms resource.

### SmartFires

In `SmartFires/sv_utils.lua`, add the following after line 150:

```lua
TriggerClientEvent("oFireAlarm:FireDetected", -1, vec3(fire.coords.x, fire.coords.y, fire.coords.z))
```

### Fire Script by gimicze

In `firescript/server/fire.lua`, add the following after line 201:

```lua
if self.scenario[scenarioID].dispatchCoords then
    TriggerClientEvent("oFireAlarm:FireDetected", -1, self.scenario[scenarioID].dispatchCoords)
end
```

In `firescript/server/main.lua`, add the following after line 75:

```lua
TriggerClientEvent("oFireAlarm:FireDetected", -1, coords)
```

:::tip
Line numbers may differ between versions. Add each example where the referenced fire coordinates are available.
:::

### Custom Integrations

From a server script, broadcast the appropriate client event with coordinates as a `vec3`:

```lua
TriggerClientEvent("oFireAlarm:FireDetected", -1, coords)
TriggerClientEvent("oFireAlarm:SmokeDetected", -1, coords)
```

Send the event corresponding to the detection type, not necessarily both. Fire detection checks configured CO2 suppression points, sprinklers, and smoke detectors; smoke detection checks smoke detectors. A point must be less than 20 metres from the supplied coordinates to trigger the alarm.
