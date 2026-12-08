---
title: Custom EUP Config
---
# Custom EUP Config

This page contains documentation for the `Custom EUP Config` package, available on the store at [store.mirrorparkstudios.co.uk](https://store.mirrorparkstudios.co.uk/package/6199783).

## Requirements

Once you've purchased and downloaded the package, it is ready-to-run within your FiveM server.

To use this resource, ensure your EUP files are named correctly.

Place the DLC name before the slot name. For example, the DLC name `mp_m_freemode_01_mps_custom` is used in:

- `mp_m_freemode_01_mps_custom^jbib_001_u.ydd`
- `mp_m_freemode_01_mps_custom^jbib_diff_001_a_uni.ytd`

The slot number can be any number from `000` to `100`.

Props, such as head and eye items, use a different DLC name. For example:

- `mp_m_freemode_01_p_mps_custom^p_head_001.ydd`
- `mp_m_freemode_01_p_mps_custom^p_head_diff_001_a.ytd`

:::info
Our support team can do this for you, but at an extra charge depending on the amount of EUP items.
:::

## GTA Clothing Guidance

GTA clothing uses three attributes:

| Attribute | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | Number | Yes | The component number, from 0 to 11. |
| `drawable` | Number | Yes | The drawable number. |
| `texture` | Number | Yes | The texture number. |

### Component IDs

Usage varies between ped models.

| Component | Name | Description |
| --- | --- | --- |
| 0 | `head` | Head models |
| 1 | `berd` | Beards and masks |
| 2 | `hair` | Hair models |
| 3 | `uppr` | Upper body models |
| 4 | `lowr` | Lower body models |
| 5 | `hand` | Hands and arms |
| 6 | `feet` | Shoes and feet |
| 7 | `teef` | Accessories |
| 8 | `accs` | Miscellaneous clothing parts and accessories |
| 9 | `task` | Gear and equipment |
| 10 | `decl` | Overlays like text and emblems |
| 11 | `jbib` | Miscellaneous accessories and alternative upper body models |
