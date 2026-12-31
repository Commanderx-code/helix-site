export interface HelixPack {
  title: string;
  filename: string;
  version: string;
  date: string;
  bytes: number;
  instructions?: string;
}

// Upload each pack and checksum before publishing its entry. See README.
export const helixPacks: readonly HelixPack[] = [
  {
    title: 'Public Offline Pack',
    filename: 'helix-boot-0.9.1-2026-12-31-public.zip',
    version: '0.9.1',
    date: '2026-12-31',
    bytes: 11_194_135_162,
    instructions: 'Includes Ventoy and the Windows and Linux installers. Use the online installer to get tools supplied directly by their publishers.',
  },
];

// Null: no friends pack is published, and the Files page shows no card for one.
export const friendsPack: { version: string; date: string; bytes: number } | null = null;
