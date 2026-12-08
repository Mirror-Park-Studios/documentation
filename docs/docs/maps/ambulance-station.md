---
title: Ambulance Station
---
# Ambulance Station

This page contains documentation for the `Ambulance Station` package, available on the store at [store.mirrorparkstudios.co.uk](https://store.mirrorparkstudios.co.uk/package/7215329).

## Requirements

Once you've purchased and downloaded the package, it is ready-to-run within your FiveM server.

## Configuration

You are able to fully configure the Ambulance Station door interactions via the `config.lua` file.

### General Configuration

| Option | Description |
| --- | --- |
| `Framework` | The framework used by the resource. Accepted values are `standalone`, `oEssentials`, `PoliceEssentials`, `QBCore`, `TMC`, and `ESX`. |
| `AllowedJobs` | The framework job names that can interact with the doors. This is only checked when `Framework` is set to `QBCore`, `TMC`, or `ESX`. |

**Example:**

```lua
Config.Framework = 'QBCore'

Config.AllowedJobs = {
    "ambulance",
    "ems"
}
```

### Target Configuration

| Option | Description |
| --- | --- |
| `Targetting.Enabled` | Set to `true` to enable third-eye interactions. |
| `Targetting.Framework` | The third-eye system used by the resource. Accepted values are `ox_target`, `qb-target`, and `qtarget`. |

### Door Configuration

| Option | Description |
| --- | --- |
| `OpenTime` | How long the doors remain open, in milliseconds. 1 second is 1,000 milliseconds. |
| `DoorSpeed` | The speed at which the doors open and close. |
