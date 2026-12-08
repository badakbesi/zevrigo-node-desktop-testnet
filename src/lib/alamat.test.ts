import { describe, expect, it } from 'vitest';
import { periksaAlamatAwal } from './alamat';

/** Alamat testnet sungguhan dari spesifikasi-format-v0.1.md Bagian 8 (vektor uji BIP340 #0, jenis 0). */
const ALAMAT_CONTOH_SAH =
  'tzvrg1qlycg5qvjtrp3qjf5f7zl382j9x6nrjz9sdhenvyxq8c3808qxmusgxrxjr';
/** Alamat regtest sah (checksum benar) — harus ditolak sebagai jaringan lain di aplikasi testnet ini. */
const ALAMAT_REGTEST =
  'rzvrg1qjdyrjv4zg5ykef5f7ww7vpysezk543yj6w50tmnwkmutjtjxcekqz5cp69';

describe('periksaAlamatAwal', () => {
  it('menerima alamat tzvrg1 yang sah', () => {
    expect(periksaAlamatAwal(ALAMAT_CONTOH_SAH)).toEqual({
      sah: true,
      alasan: null,
    });
  });

  it('menolak masukan kosong', () => {
    expect(periksaAlamatAwal('')).toEqual({ sah: false, alasan: 'kosong' });
    expect(periksaAlamatAwal('   ')).toEqual({ sah: false, alasan: 'kosong' });
  });

  it('menolak alamat jaringan lain (regtest dan mainnet)', () => {
    expect(periksaAlamatAwal(ALAMAT_REGTEST)).toEqual({
      sah: false,
      alasan: 'jaringan-lain',
    });
    expect(
      periksaAlamatAwal(
        'zvrg1qlycg5qvjtrp3qjf5f7zl382j9x6nrjz9sdhenvyxq8c3808qxmush8h94g',
      ),
    ).toEqual({ sah: false, alasan: 'jaringan-lain' });
  });

  it('menolak huruf besar, karakter bukan bech32, dan panjang tidak wajar', () => {
    expect(periksaAlamatAwal(ALAMAT_CONTOH_SAH.toUpperCase())).toEqual({
      sah: false,
      alasan: 'format',
    });
    expect(periksaAlamatAwal('tzvrg1abc!@#')).toEqual({
      sah: false,
      alasan: 'format',
    });
    expect(periksaAlamatAwal('tzvrg1qqqq')).toEqual({
      sah: false,
      alasan: 'format',
    });
  });
});
