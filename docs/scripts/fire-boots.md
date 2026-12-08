---
title: Fire Boots
---
# Fire Boots

This page contains documentation for the `Fire Boots` package, available on the store at [store.mirrorparkstudios.co.uk](https://store.mirrorparkstudios.co.uk/package/6221297).

## Requirements

Once you've purchased and downloaded the package, it is ready-to-run within your FiveM server.

## Configuration

Configure the Fire Boots script in `Config.lua`.

| Option | Description |
| --- | --- |
| `ChangingPresets` | Set to `true` to enable the preset-changing commands. |
| `Prop` | The model used for the boots placed in the world. |

### Default Uniforms

The `Turnout` and `StationWear` presets are stored in `Presets.json`. Each preset contains separate clothing and prop data for male and female player models.

Use Fire Boots only with the uniforms and components already configured for the resource. To change the default presets:

1. Set `Config.ChangingPresets` to `true`.
2. Dress the character in the clothing or prop setup you want to use.
3. Run the appropriate preset command:

```text
/oFireBoots_changeDefaultUniform Turnout
/oFireBoots_changeDefaultUniform StationWear
```

4. Run `/oFireBoots_saveUniform` to save the presets to `Presets.json`.

:::warning
Do not modify `Presets.json` unless you have experience with GTA V ped components and DLC variations. Invalid component, drawable, texture, or DLC values can prevent the preset from applying correctly.
:::

## Usage

### Place boots

Run `/placeBoots` to place the configured boots prop at the player's location.

The script saves the player's current uniform and changes them into the `StationWear` preset. If a saved uniform is already associated with the boots, that uniform is restored instead.

### Use boots

The default keybind for using nearby boots is `E`.

Players must be within 2 metres of the boots. When used, the script swaps the player's current uniform for the `Turnout` preset and stores the uniform being replaced. Using the boots again returns the player to the previously stored uniform.

The keybind can be changed in FiveM's **Settings > Keybinds** menu under **Fire Boots - Use Boots**.

You can also use the following commands:

| Command | Description |
| --- | --- |
| `/placeBoots` | Places the configured boots prop at the player's location. |
| `/useBoots` | Uses nearby boots and swaps the player's uniform. |

