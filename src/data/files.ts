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
    filename: 'helix-boot-0.8.0-2026-12-02-public.zip',
    version: '0.8.0',
    date: '2026-12-02',
    bytes: 6_105_996_469,
    instructions: 'Includes Ventoy and the Windows and Linux installers. Use the online installer to get tools supplied directly by their publishers.',
  },
];

// Set once the friends pack is uploaded; the Files page shows its card only then.
export const friendsPack: { version: string; date: string; bytes: number } | null = {
  version: '0.8.1',
  date: '2026-12-02',
  bytes: 31_419_358_445,
};
