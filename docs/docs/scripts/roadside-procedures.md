---
title: Roadside Procedures
---
# Roadside Procedures

This page contains documentation for the `Roadside Procedures` package, available on the store at [store.mirrorparkstudios.co.uk](https://store.mirrorparkstudios.co.uk/package/6862397).

## Requirements

The resource requires `ox_lib` and a compatible target resource. It can be used standalone or configured for a supported framework.

## Configuration

Configure Roadside Procedures in `Config.lua`. Notifications and framework checks can be customized in `Utils.lua`.

### General Configuration

| Option | Description |
| --- | --- |
| `Framework` | The framework used for police checks: `Standalone`, `ESX`, `QBCore`, `TMC`, or `oEssentials`. |
| `Targetting` | The target resource used for player interactions, such as `ox_target`, `qb-target`, or `qtarget`. |
| `PoliceJobs` | The job names allowed to use police interactions with ESX, QBCore, or TMC. |
| `CanTestSelf` | Enables the self-test commands when set to `true`. |
| `DrugWipe` | The weapon model used for the drug wipe. |
| `Breathalyser` | The weapon model used for the breathalyser. |

### Commands and Wait Times

| Option | Description |
| --- | --- |
| `Commands.ResetTestDruga` | The command used to reset the drug wipe display. |
| `Commands.SelfTestDruga` | The command used to request a drug wipe from yourself. |
| `Commands.SelfTestBreatha` | The command used to request a breathalyser test from yourself. |
| `WaitTimes.Breatha` | The delay before breathalyser results are displayed, in milliseconds. |
| `WaitTimes.Druga` | The delay before a passed drug wipe displays its results, in milliseconds. |

1 second is 1,000 milliseconds. The self-test commands are registered only when `CanTestSelf` is enabled.

## Usage

Equip the appropriate item and use the target interaction on a nearby player:

| Item | Weapon spawn code | Interaction |
| --- | --- | --- |
| Breathalyser | `WEAPON_BREATH` | **Breathalyser** |
| Drug wipe | `WEAPON_DRUGA` | **Drug Wipe** |

For a breathalyser test, use the arrow keys, number keys, and `Enter` to complete the device prompts. The target player can then enter a result or refuse the test.

For a drug wipe, the target player can select the control, cannabis, and cocaine results or refuse the test. Results are entered by the player being tested; they are not automatically obtained from an inventory or other system.

### Commands

| Default command | Description |
| --- | --- |
| `/drug_reset` | Reset the drug wipe display. |
| `/druga_self` | Request a drug wipe from yourself, if self-testing is enabled. |
| `/breath_self` | Start a breathalyser self-test, if self-testing is enabled. |

Command names can be changed in `Config.Commands`.
