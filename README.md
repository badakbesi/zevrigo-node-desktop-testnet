# Zevrigo Node Desktop — TESTNET

> **Tujuan jaringan `testnet`** — lihat [`ai_advisory_hub/TUJUAN_PEMISAHAN_JARINGAN.md`](../../ai_advisory_hub/TUJUAN_PEMISAHAN_JARINGAN.md).

**DIPISAH 1 Des 2026 malam** dari varian regtest. Kode `mesin/src/lib.rs` diubah nyata (bukan cuma dokumentasi):
`Network::Regtest` → `Network::Testnet`, port RPC lokal `28801` → `18801`, argumen sidecar `--regtest` →
`--testnet`, domain explorer `demo-explorer` → `testnet-explorer`. Diverifikasi terhadap port/konvensi penamaan
di `zevrigo/apps/node/src/daemon/mod.rs` (`default_p2p_port`, `TESTNET_SEEDS`).

| Hal | Nilai |
|---|---|
| Identifier | `com.zevrigo.node.testnet` |
| Nama tampil | Zevrigo Node Testnet |
| RPC lokal | `127.0.0.1:18801` |
| Gerbang RPC publik | `testnet-gerbang-rpc.zevrigo.online` (route tunnel **belum dipasang**, lihat `zevrigo_lab/testnet/zevrigo-testnet/README.md`) |
| Explorer | `testnet-explorer.zevrigo.online` (route tunnel **belum dipasang**) |
| Status | Kode siap, **belum bisa dipakai sungguhan** sampai layanan publik testnet (explorer/gerbang-RPC) hidup |

`tests.rs` disesuaikan penuh (alamat HRP `tzvrg`, port 18800/18801, assert URL testnet).

Varian regtest: `zevrigo_lab/regtest/zevrigo-node-desktop-regtest/`. Varian mainnet (belum fungsional):
`zevrigo_lab/mainet/zevrigo-node-desktop-mainet/`.
