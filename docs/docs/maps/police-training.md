---
title: Police Training Centre
---
# Police Training Centre

This page contains documentation for the `Police Training Centre` package, available on the store at [store.mirrorparkstudios.co.uk](https://store.mirrorparkstudios.co.uk/package/7055238).

## Requirements

Once you've purchased and downloaded the package, it is ready-to-run within your FiveM server.

## Configuration

You are able to fully configure the Police Training Centre via the `Shared/Config.lua` file.

### General Configuration

| Option | Description |
| --- | --- |
| `Debug` | Enables additional debug information in the server console. |
| `Locale` | Defines the language used for interactions. |
| `JobRestrictions` | A list of framework job names that can use the training centre interactions. |

### Room Configuration

The `Rooms` table contains the configured rooms. Only the rooms and setups already included in this table are supported.

:::warning
Do not modify the `Rooms` table unless you have experience editing the resource configuration. You cannot add new rooms or room sets.
:::

Each configured room requires a label, coordinates, available room sets, and a default set.

| Option | Description |
| --- | --- |
| `label` | The name displayed for the room. |
| `coords` | The position used for the room's interaction. |
| `sets` | The room setups available to users. Each setup requires a `label` and `name`. |
| `defaultSets` | A list of setup names applied by default when the room is reset. |

**Example:**

```lua
["ClassOne"] = {
    label = "Classroom One",
    coords = vec3(-1123.8843, -2143.1204, 13.3802),
    sets = {
        { label = "Packed Away", name = "classone_away" },
        { label = "Formal Setup", name = "classone_formal" },
        { label = "Informal Setup", name = "classone_informal" }
    },
    defaultSets = {
        "classone_away"
    }
}
```
