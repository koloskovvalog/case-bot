import { createHash, createHmac, randomBytes } from "node:crypto";

export type WeightedOutcome<T> = { id: string; weight: number; value: T };

const UINT256_RANGE = 1n << 256n;

/** Generate a server seed. Store it privately; publish only its SHA-256 commitment before play. */
export function createServerSeed(): string {
  return randomBytes(32).toString("hex");
}

export function commitServerSeed(serverSeed: string): string {
  return createHash("sha256").update(serverSeed, "utf8").digest("hex");
}

/**
 * Deterministic weighted selection using HMAC-SHA256.
 * The server seed must remain secret until the associated nonce range is closed.
 */
export function selectWeightedOutcome<T>(
  serverSeed: string,
  clientSeed: string,
  nonce: number,
  outcomes: WeightedOutcome<T>[],
): WeightedOutcome<T> {
  if (!serverSeed || !clientSeed) throw new Error("Seeds are required");
  if (!Number.isSafeInteger(nonce) || nonce < 0) throw new Error("Nonce must be a non-negative safe integer");
  if (outcomes.length === 0) throw new Error("At least one outcome is required");

  const totalWeight = outcomes.reduce((sum, outcome) => {
    if (!Number.isSafeInteger(outcome.weight) || outcome.weight <= 0) {
      throw new Error("Outcome weights must be positive safe integers");
    }
    return sum + BigInt(outcome.weight);
  }, 0n);

  if (totalWeight > UINT256_RANGE) throw new Error("Total weight exceeds the supported range");

  const key = Buffer.from(serverSeed, "utf8");
  const message = (counter: number) => JSON.stringify([clientSeed, nonce, counter]);
  const acceptanceLimit = (UINT256_RANGE / totalWeight) * totalWeight;

  let counter = 0;
  let roll: bigint;
  do {
    const digest = createHmac("sha256", key).update(message(counter)).digest("hex");
    roll = BigInt(`0x${digest}`);
    counter += 1;
  } while (roll >= acceptanceLimit);

  let cursor = roll % totalWeight;
  for (const outcome of outcomes) {
    const weight = BigInt(outcome.weight);
    if (cursor < weight) return outcome;
    cursor -= weight;
  }

  throw new Error("Weighted selection failed");
}
