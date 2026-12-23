import type { ActiveRound, RevealResponse } from "./game-api";

import type { MoveSnapshot } from "./move-serialization";

function canonicalizeMove(move: MoveSnapshot): string {
  return JSON.stringify({
    icon: move.icon,
    id: move.id,
    label: move.label,
  });
}

function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}

export async function verifyReveal(
  committed: ActiveRound,
  revealed: RevealResponse,
): Promise<boolean> {
  if (revealed.roundId !== committed.roundId) return false;

  if (revealed.protocolVersion !== 1) return false;

  if (revealed.commitment !== committed.commitment) return false;

  if (
    !committed.moves.some(
      (move) => canonicalizeMove(move) === canonicalizeMove(revealed.move),
    )
  ) {
    return false;
  }

  const encoder = new TextEncoder();

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(revealed.hmacKey),
    {
      name: "HMAC",
      hash: "SHA-256",
    },
    false,
    ["sign"],
  );

  const message =
    `game-commit-v1\n` +
    `${committed.roundId}\n` +
    `${revealed.nonce}\n` +
    `${canonicalizeMove(revealed.move)}`;

  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(message),
  );

  return toHex(signature) === committed.commitment;
}
