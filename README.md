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
| Gerbang RPC publik | `testnet-gerbang-rpc.zevrigo.online` (route tunnel dipasang 8 Des 2026, lihat `zevrigo-node-testnet/compose.yaml`) |
| Explorer | `testnet-explorer.zevrigo.online` (route tunnel dipasang 8 Des 2026) |
| Status | Kode siap; layanan publik testnet sudah aktif. CI rilis memakai commit inti `bc6c0d8` (sama dengan wallet-testnet, Q325a) |

`tests.rs` disesuaikan penuh (alamat HRP `tzvrg`, port 18800/18801, assert URL testnet).

Varian regtest: `zevrigo_lab/regtest/zevrigo-node-desktop-regtest/`. Varian mainnet (belum fungsional):
`zevrigo_lab/mainet/zevrigo-node-desktop-mainet/`.
