---
title: Bodycam Script
---
# Bodycam Script

This page contains documentation for the `Bodycam Script` package, available on the store at [store.mirrorparkstudios.co.uk](https://store.mirrorparkstudios.co.uk/package/6260059).

## Requirements

The resource requires `utk_render`.

Discord integration requires the [Bodycam Discord bot](https://discord.com/oauth2/authorize?client_id=1104894520421785631&permissions=3072&scope=bot) and a Discord identifier for the player.

## Configuration

Configure the Bodycam Script in `Config.lua`.

### General Configuration

| Option | Description |
| --- | --- |
| `Framework` | The framework used for access checks. The configuration lists `standalone`, `oEssentials`, `PoliceEssentials`, `QBCore`, and `ESX`. |
| `AllowedJobs` | A list of job names allowed to use the bodycam with QBCore, ESX, or TMC. |
| `Command` | The command used to toggle the bodycam. The default is `bc`. |
| `ShowNotifications` | Shows notifications when the bodycam is toggled. |
| `IntervalNotification` | Shows periodic recording reminders when `ShowNotifications` is also enabled. |

For `oEssentials` and `PoliceEssentials`, access is based on the player's duty state. Standalone mode allows all players.
The client also includes checks for `TMC` and `ESX-legacy`.

:::warning
The ESX restriction check compares `Player.job` directly with the configured job names. Check that this matches the job data returned by your ESX version before relying on it.
:::

### Discord Integration

| Option | Description |
| --- | --- |
| `DiscordIntegration` | Enables recording and Discord integration. |
| `SendToUser` | Configures delivery of recordings to the player. |
| `SendToChannel` | Configures delivery of recordings to a Discord channel. |
| `DiscordServerId` | The ID of the Discord server used for channel delivery. |
| `DiscordChannelId` | The ID of the channel used for recordings. |

Invite the bot to your Discord server and give it permission to post and upload media in the chosen channel. Enable Discord Developer Mode to copy the server and channel IDs.

:::warning
When recording is enabled, clips, the player's Discord identifier and name, and the configured server and channel IDs are uploaded to the bodycam service. Microphone audio may be included if access is granted. Inform players and consider your server's privacy requirements before enabling recording.

The client uploads clips even if `SendToUser` or `SendToChannel` is disabled; do not rely on these options to prevent uploads.
:::

### Bodycam Sounds

`DefaultBodycam` defines the default activation, deactivation, and interval sounds. Sound names refer to `.ogg` files in `html/sounds` without the file extension.

| Option | Description |
| --- | --- |
| `OnSound` | The sound played when the bodycam is activated. |
| `OffSound` | The sound played when the bodycam is deactivated. |
| `IntervalSound` | The sound played at the recording interval. |

Use `CustomBodycams` to select different sounds for a clothing component and drawable:

```lua
Config.CustomBodycams = {
    {
        ComponentID = 1,
        DrawableID = 3,
        OnSound = "revealOn",
        OffSound = "revealOff",
        IntervalSound = "revealOn"
    }
}
```

If no configured clothing item matches, the default sounds are used.

## Usage

Use `/bc` to toggle the bodycam, or use the command configured in `Config.Command`. Players can also assign a keybind to **Bodycam** in FiveM's keybind settings.

When Discord integration is enabled and the player's Discord identifier is available, activating the bodycam starts recording. Deactivating it stops recording and sends the clip for processing. Longer recordings are split into clips of up to 60 seconds.

## Recording Limitations

- Microphone audio is supported, but in-game sounds are not recorded.
- Footage from before activation is not recorded.
- Recording frame rate depends on the player's game performance.
