---
title: Turnout System
---
# Turnout System

This page contains documentation for the `Turnout System` package, available on the store at [store.mirrorparkstudios.co.uk](https://store.mirrorparkstudios.co.uk/package/6955241).

## Requirements

The resource requires `ox_lib`. No framework is required.

## Configuration

Configure the Turnout System in `Shared/Config.lua`.

| Option | Description |
| --- | --- |
| `Debug` | Enables additional debug information. |
| `Stations` | The station locations, speakers, interaction points, and turnout order. |
| `Callsigns` | The available callsigns, their assigned stations, and announcement sounds. |
| `SystemSounds` | The sounds used for turnout tones, messages, and other system actions. |
| `Commands` | The command names and default keybinds for station interfaces. |
| `RestrictionCheck` | An access-check function that allows everyone by default. |

### Station Configuration

Each entry in `Config.Stations` is identified by its station code.

| Option | Description |
| --- | --- |
| `Speakers` | A list of speaker locations, each with `Coords` and a sound `Radius`. |
| `MobilisingComputer` | The coordinates of the mobilising interface. |
| `Teleprinter` | The coordinates where messages can be collected. |
| `InteractionDistance` | How close a player must be to use the computer or teleprinter. |
| `TurnoutOrder` | The sequence of system sounds and callsign announcements played during a turnout. |

For example:

```lua
Config.Stations = {
    ["F22"] = {
        Speakers = {
            { Coords = vector3(-333.16, -1535.14, 37.98), Radius = 12.5 }
        },
        MobilisingComputer = vector3(-328.74, -1538.37, 27.77),
        Teleprinter = vector3(-328.16, -1537.3, 28.65),
        InteractionDistance = 2.0,
        TurnoutOrder = { "MOBILISE", "CALLSIGNS", "TURNOUTTONE" }
    }
}
```

`CALLSIGNS` plays the selected callsign announcements. Other entries must match keys in `Config.SystemSounds`.

### Callsigns and Sounds

Each callsign in `Config.Callsigns` has a `Station`, `SoundFile`, and `SoundLength`. The station must exist in `Config.Stations`. System sounds use `SoundFile` and `SoundLength` and can optionally specify `VolumeMax`.

Place `.ogg` files in `html/sounds` and set `SoundFile` to the filename without the extension. `SoundLength` is the wait before the next sound, in milliseconds; 1 second is 1,000 milliseconds.

```lua
Config.Callsigns = {
    ["E431"] = {
        Station = "F22",
        SoundFile = "E431",
        SoundLength = 2500
    }
}
```

This example uses `html/sounds/E431.ogg`.

### Commands

| Option | Default | Description |
| --- | --- | --- |
| `Commands.MobilisingScreen` | `viewMobiliser` | Opens the mobilising computer when nearby. |
| `Commands.MobilisingScreenKeybind` | `E` | Default key for the mobilising computer. |
| `Commands.Teleprinter` | `viewTeleprinter` | Collects an available teleprinter message when nearby. |
| `Commands.TeleprinterKeybind` | `L` | Default key for the teleprinter. |

## Usage

Approach a configured mobilising computer and press `E` by default, or use `/viewMobiliser`. The interface can mobilise units, send information messages, issue standby orders, and reprint a message.

Approach a configured teleprinter and press `L` by default, or use `/viewTeleprinter`, to collect an available message. Players can change the keybinds in FiveM's keybind settings.

Use `/TurnoutSystem:DeveloperMode` to toggle speaker-area markers when configuring station locations.

## Server Integration

Other server scripts can trigger the following events. Callsigns and station identifiers must exist in the configuration.

### Mobilise Callsigns

```lua
TriggerEvent("MPS-TurnoutSystem:Server:TurnoutCallsigns", {"E431", "E434"}, "Turnout message")
```

The first argument is an array of callsigns; the second is the message sent to their stations' teleprinters.

### Send a Station Message

```lua
TriggerEvent("MPS-TurnoutSystem:Server:StationMessage", {"F22"}, "Information message", true)
```

The arguments are an array of stations, the message, and whether to play the information-message tone.

### Issue a Standby Order

```lua
TriggerEvent("MPS-TurnoutSystem:Server:StandbyOrdering", {"E431"}, "F23")
```

The arguments are an array of callsigns and the destination station.

The resource also includes an editable FMS integration in `Server/sv_fms.lua`, which handles `fms:unitattachedSv` and mobilises configured callsigns.
