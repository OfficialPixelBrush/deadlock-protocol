---
order: 3
description: The behavior observed when a new player joins the server
---

# Player Joining

**Client -> Server**

```
0020   -- -- -- -- -- -- -- -- -- -- 20 10 00 0d 44 fb   ---------- ...D.
0030   1e bc 19 06 36 98 7e ba 02 00 00 20 0d            ....6.~.... .
```

(Remaining bytes are `00`, up until the packet is 512 Bytes)

**Server -> Client**

```
0020   -- -- -- -- -- -- -- -- -- -- 21 0d 44 fb 1e bc   -------".5!.D...
0030   11 f9 a7 77 a6 22 e4 bb ef 19 06 36 98 7e ba 02   ...w.".....6.~..
0040   00 00 20 0d                                       .. .
```

**Client -> Server**

```
0020   -- -- -- -- -- -- -- -- -- -- 22 0d 44 fb 1e bc   ----------".D...
0030   11 f9 a7 77 a6 22 e4 bb ef 19 01 79 80 0b 01 00   ...w.".....y....
0040   10 01 22 af 01 22 62 08 01 12 20 a8 09 2e 42 cc   ..".."b... ...B.
0050   7b 05 05 91 2d 81 76 d8 19 88 cb f9 0a b0 ca a7   {...-.v.........
0060   82 3d 77 21 14 d2 e5 39 9f 15 ed 21 01 79 80 0b   .=w!...9...!.y..
0070   01 00 10 01 45 4c 8a 10 6b 4d 4c 2d 13 6b 50 f2   ....EL..kML-.kP.
0080   e8 56 5a 0a 81 01 01 79 80 0b 01 00 10 01 62 19   .VZ....y......b.
```

SteamID64 goes between here (`0x19` (25) characters long)

```
00a0                              29 1b 39 aa f5 cf 50            ).9...P
00b0   83 b6 32 40 d6 8d 4d 58 54 b2 77 a6 2c 15 36 9f   ..2@..MXT.w.,.6.
00c0   dc e7 5d 03 bc 0d e3 c1 eb ff cb a9 21 f4 5c 1d   ..].........!.\.
00d0   fc 8e 1b 01 61 8d ae a9 f6 64 8a 0e 48 62 e8 ac   ....a....d..Hb..
00e0   47 5e a2 a4 9d cd 60 ec 89 02 c4 a8 6d c7 16 9f   G^....`.....m...
00f0   25 c6 5b 05 29 ee 37 98 7e ba 02 00 00 30 00 3a   %.[.).7.~....0.:
0100   75 0a 31 08 01 12 20 c1 40 8a 8f 2c 9f 12 46 eb   u.1... .@..,..F.
0110   fb 0a 03 8d fd 17 1f e1 86 ac 32 32 f7 6d d7 69   ..........22.m.i
0120   c2 5a ae 35 72 f6 26 19 c4 86 d7 07 ce 1f 0e a6   .Z.5r.&.........
0130   20 0d 28 02 12 40 e4 0b 5c 03 fc 09 4e be 7c e6    .(..@..\...N.|.
0140   74 c9 54 12 d1 1e 24 40 70 35 a3 4a 66 63 42 ae   t.T...$@p5.JfcB.
0150   c8 98 65 24 18 d1 06 09 fe e1 ba 24 24 d2 f9 07   ..e$.......$$...
0160   07 4e 1e d3 08 f5 e0 e4 2c 12 05 62 dc 5b 91 85   .N......,..b.[..
0170   91 ce a5 49 7b 0e                                 ...I{.
```

**Server -> Client**

```
0000   00 00 00 00 00 00 00 00 00 00 00 00 08 00 45 00   ..............E.
0010   01 66 30 21 40 00 40 11 0b 64 7f 00 00 01 7f 00   .f0!@.@..d......
0020   00 01 69 87 bc 05 01 52 ff 65 23 0d 44 fb 1e bc   ..i....R.e#.D...
0030   11 0f 78 9e 98 51 ce 40 01 19 ee 37 98 7e ba 02   ..x..Q.@...7.~..
0040   00 00 20 cb 9a 03 2d 8b c1 aa 32 3a 75 0a 31 08   .. ...-...2:u.1.
0050   01 12 20 45 96 46 ad 02 96 3a 6d ca 73 b5 bd 21   .. E.F...:m.s..!
0060   7f 03 57 d4 5c 0d fb 30 c7 15 1d 61 2b 13 c6 e2   ..W.\..0...a+...
0070   f5 80 22 19 a0 2d 3a 88 5d 72 60 29 20 0d 28 02   .."..-:.]r`) .(.
0080   12 40 aa 54 30 bf fe 01 eb e4 44 90 7d 93 7b 84   .@.T0.....D.}.{.
0090   ea 0f bc 6a 51 db 75 00 44 ba 7e 45 89 5c 3f 59   ...jQ.u.D.~E.\?Y
00a0   36 e9 e2 2f c8 43 91 e8 ef 6d fa 53 35 54 b7 e1   6../.C...m.S5T..
00b0   b3 21 6b 83 84 82 b7 4a b8 cd 9b 70 ff 6c 68 64   .!k....J...p.lhd
00c0   02 0b 42 af 01 22 62 08 01 12 20 f3 af 57 64 ea   ..B.."b... ..Wd.
00d0   bc eb f4 de b4 3b e0 d4 e5 9b cb 76 5d 90 d3 4a   .....;.....v]..J
00e0   dc 07 38 ee 8f 8b 9e ee 8c 22 63 21 0f 78 9e 98   ..8......"c!.x..
00f0   51 ce 40 01 45 9d a6 11 6b 4d 9d 49 14 6b 50 f2   Q.@.E...kM.I.kP.
0100   e8 56 5a 0a 81 01 0f 78 9e 98 51 ce 40 01 62 19   .VZ....x..Q.@.b.
```

Different SteamID64? (Also 25 chars long) ([90298842395605007](https://steamcommunity.com/profiles/90298842395605007))

```
0120                              29 1b 39 aa f5 cf 50            ).9...P
0130   83 b6 32 40 4a e3 3d ab 23 1e 2a d2 02 d6 ed 0b   ..2@J.=.#.*.....
0140   9f cd b6 d0 41 89 f8 a9 cf 15 a7 9f af b5 d2 75   ....A..........u
0150   be 7b 30 df 5a c2 67 84 d9 c2 3f 2c ee 10 4d 44   .{0.Z.g...?,..MD
0160   9e b7 a2 38 bc 0c a6 4d 03 d6 7e b2 6a 29 37 5b   ...8...M..~.j)7[
0170   83 b7 d4 0d                                       ....
```

- Both SteamIDs are prefixed with `01 62`?
- Secondary Steam ID doesn't seem to link to any account?
