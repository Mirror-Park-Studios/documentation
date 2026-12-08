---
title: Outfit Menu
---
# Outfit Menu

This page contains documentation for the `Outfit Menu` package, available on the store at [store.mirrorparkstudios.co.uk](https://store.mirrorparkstudios.co.uk/package/6674392).

## Requirements

The resource requires `ox_lib`, `oxmysql`, and a database configured for `oxmysql`. It is designed as a standalone resource and does not integrate with frameworks.

## Installation

1. Add the resource to your server's resources directory.
2. Configure `oxmysql` to connect to your database.
3. Import the supplied `OutfitMenu.sql` file into that database.
4. Ensure the resource in `server.cfg` and start or restart it.

:::tip
The supplied SQL creates the default tables. If you change the table names in `Shared/Config.lua`, make sure the database tables and the outfit table's foreign key use the corresponding names.
:::

## Configuration

Configure Outfit Menu in `Shared/Config.lua`.

| Option | Description |
| --- | --- |
| `Command` | The command used to open the menu. The default is `outfits`. |
| `CharacterTable` | The database table used to store characters. The default is `mps_characters`. |
| `CharacterOutfitsTable` | The database table used to store outfits. The default is `mps_characters_outfits`. |

You can customize notifications by editing `ShowNotification` in `Client/cl_utils.lua`.

## Usage

Use `/outfits`, or the command configured in `Config.Command`, to open the menu. The menu saves your current appearance and clothing; it does not provide an appearance editor.

### Characters

Select **Create Character** and enter a name to save your current appearance. Character creation supports the male and female freemode player models.

Select a saved character to load it or use **Manage Character** to update its saved appearance, rename it, or delete it.

:::warning
Deleting a character also deletes its associated outfits.
:::

### Outfits

Select a character, then choose **Create Outfit** to save your current clothing under a category and name. An existing outfit with the same category and name for that character will be overwritten.

Select a saved outfit to wear, rename, update, or delete it.
