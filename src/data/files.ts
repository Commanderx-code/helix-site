export interface HelixPack {
  title: string;
  filename: string;
  version: string;
  date: string;
  bytes: number;
  instructions?: string;
}

// Upload each pack and checksum before publishing its entry. See README.
export const helixPacks: readonly HelixPack[] = [];
