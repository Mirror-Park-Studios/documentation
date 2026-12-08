---
title: Police Custody Suite
---
# Police Custody Suite

This page contains documentation for the `Police Custody Suite` package, available on the store at [store.mirrorparkstudios.co.uk](https://store.mirrorparkstudios.co.uk/package/6410946).

## Requirements

Once you've purchased and downloaded the package, it is ready-to-run within your FiveM server.

## Configuration

You are able to fully configure how players interact with the custody suite, via the `Shared/Config.lua` file.

### Gate Configuration

| Option | Description |
| --- | --- |
| `GateSpeed` | The speed at which the gate moves. Lower values make it move more slowly. |
| `GateTimeOpen` | How long the gate stays open, in milliseconds. 1 second is 1,000 milliseconds. |
| `GateCommand` | Enables an optional command for manually operating the gate. |

### Cell Doors Configuration

The cell doors in the custody suite are configured differently from standard game doors to support additional interactions, such as the hatch.

| Option | Description |
| --- | --- |
| `DoorCommands.Enabled` | Set to `true` to allow users to interact with the cell doors using commands. |
| `DoorCommand` | The command used to open or close the doors when `DoorCommands.Enabled` is enabled. |
| `HatchCommand` | The command used to open or close the hatch when `DoorCommands.Enabled` is enabled. |

### Restricting Access

To restrict access by job, customize the `RestrictionCheck` option with a function that returns `true` when access is allowed and `false` otherwise.

For example, on a QB-Core server:

```lua
Config.RestrictionCheck = function()
    if GetResourceState('qb-core') ~= 'started' then
        print("[CustodyInteractions] QBCore is not started")
        return false
    end

    local QBCore = exports['qb-core']:GetCoreObject()
    local playerData = QBCore.Functions.GetPlayerData()
    return playerData and playerData.job and playerData.job.name == "police"
end
```

## Custody Whiteboards

The Custody Whiteboards package is a separate add-on that places whiteboards beside the cell doors.

Players can interact with the boards to write custom messages.

You can purcahse the package on the store at [store.mirrorparkstudios.co.uk](https://store.mirrorparkstudios.co.uk/package/6410950)
