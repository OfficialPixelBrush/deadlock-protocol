---
order: 1
---

# What we know

This page is mostly just to gather my thoughts and notes as I figured stuff out. So... yeah.

- Deadlock utilizes UDP for it's networking protocol
- Deadlock servers are on Port `27015` by default
- Strings are sent with a 1-byte length prefix, e.g. `1A` (21) for `NETWORK_DISCONNECT_EXITING`

- After login, server seems to send `82 44 fb 1e bc`, while client sends `82 8b c1 aa 32` as start of packet? Some kind of identifier?
- After this identifier, 2 Byte packet counter. Goes up by 1 every UDP packet
