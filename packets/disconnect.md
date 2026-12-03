---
title: "Disconnect"
description: Sent by Client to tell server it is disconnecting
order: 1
---

# Disconnect

Sends some bytes and `NETWORK_DISCONNECT_EXITING`, when exiting the game normally.

| Raw Data                                                                        | Type   | Purpose                           |
| ------------------------------------------------------------------------------- | ------ | --------------------------------- |
| `24 29 00 12`                                                                   |        |                                   |
| `1a` (26)                                                                       | Byte   | Length prefix of following string |
| `4e 45 54 57 4f 52 4b 5f 44 49 53 43 4f 4e 4e 45 43 54 5f 45 58 49 54 49 4e 47` | String | `NETWORK_DISCONNECT_EXITING`      |
| `18 a3 08 25 8b c1 aa 32 2d 44 fb 1e bc`                                        |        |                                   |

The rest is of the packet is just `00`, filling it up to 512 Bytes.
