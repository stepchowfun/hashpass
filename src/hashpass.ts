// Use the synchronous SHA-256 implementation for the password derivation rounds.
import { sha256 } from '@noble/hashes/sha2.js';

const rounds = Math.pow(2, 16);

export default function hashpass(domain: string, universalPassword: string): string {
  let bytes: Uint8Array = new TextEncoder().encode(
    `${domain.trim().toLowerCase()}/${universalPassword}`,
  );

  for (let i = 0; i < rounds; i += 1) {
    bytes = sha256(bytes);
  }

  // Encode the SHA-256 digest as a Base64 password prefix.
  return btoa(String.fromCharCode(...bytes)).slice(0, 16);
}
