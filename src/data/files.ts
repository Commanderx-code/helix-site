export interface HelixPack {
  title: string;
  filename: string;
  version: string;
  date: string;
  bytes: number;
}

// Upload each pack and checksum before publishing its entry. See README.
export const helixPacks: readonly HelixPack[] = [
  {
    title: 'Offline pack',
    filename: 'helix-boot-0.9.2-2026-12-31-public.zip',
    version: '0.9.2',
    date: '2026-12-31',
    bytes: 11_194_148_130,
  },
];

// Null: no friends pack is published, and the Files page shows no card for one.
export const friendsPack: { version: string; date: string; bytes: number } | null = null;
