---
title: Sunhill Fire Station
---
# Sunhill Fire Station

This page contains documentation for the `Sunhill Fire Station` package, available on the store at [store.mirrorparkstudios.co.uk](https://store.mirrorparkstudios.co.uk/package/6399194).

## Requirements

Once you've purchased and downloaded the package, it is ready-to-run within your FiveM server.

## Configuring Station Sounds

Configure custom station sounds in the `MirrorParkStudios-StationSounds` resource:

1. Convert your audio files to `.ogg` format.
2. Add the files to the `htm/sounds` folder.
3. Update the relevant tables in `Config.lua`, following the instructions in the file comments.

The unit names used in the server events must match the names of the sound files and their entries in `Config.lua`.

## Server Events

The following events can be called from any script.

### Display a turnout message

```lua
TriggerClientEvent("MPS-StationInteractions:toggleTeleprinter", -1, "turnoutMessage")
```

Replace `turnoutMessage` with the message to print on the teleprinter slip. HTML is supported.

### Announce turnout units

```lua
TriggerClientEvent("MPS-StationSounds:TurnoutUnits", -1, units)
```

Replace `units` with an array containing the unit names to announce, for example:

```lua
units = {"E431", "CU7"}
```

## Conflicting Files

The Fire Station may conflict with other MLO resources that stream files used by the station.

Before installing, check that none of the following files are streamed by another resource:

- lr_sc1_09_critical_0.ymap
- lr_sc1_09_strm_0.ymap
- lr_sc1_09.ymap
- lr_sc1_occl_00.ymap
- lr_sc1_rd_19.ybn
- lr_sc1_rd_critical_0.ymap
- lr_sc1_rd_long_0.ymap
- lr_sc1_rd_strm_1.ymap
- lr_sc1_rd.ymap
- sc1_09_0.ybn
- sc1_09_critical_0.ymap
- sc1_09_long_0.ymap
- sc1_09_strm_0
- sc1_09.ymap
- sc1_rd_19.ybn
- sc1_rd_long_0.ymap
- sc1_rd_strm_1.ymap
- sc1_rd.ymap
