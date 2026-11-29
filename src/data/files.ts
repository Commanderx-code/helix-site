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
    title: 'Full Pack',
    filename: 'Helix.zip',
    version: '0.7.2',
    date: '2026-10-05',
    bytes: 39_315_420_458,
    instructions: 'Extract Helix.zip and open README.txt in the Helix folder to join all 19 parts and set up your USB.',
  },
];
