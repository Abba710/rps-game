import type { MoveSnapshot } from "./move-serialization";

const API_URL = import.meta.env.VITE_API_URL?.replace(/\/+$/, "");

if (!API_URL) {
  throw new Error("VITE_API_URL is not configured");
}

const CLIENT_ID_KEY = "game-client-id";

export type CommitResponse = {
  roundId: string;
  commitment: string;
  protocolVersion: 1;
};

export type ActiveRound = CommitResponse & {
  moves: MoveSnapshot[];
};

export type RevealResponse = {
  roundId: string;
  move: MoveSnapshot;
  nonce: string;
  hmacKey: string;
  commitment: string;
  protocolVersion: 1;
};

export class ApiError extends Error {
  public status: number;
  public code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

export function getClientId(): string {
  let clientId = localStorage.getItem(CLIENT_ID_KEY);

  if (!clientId) {
    clientId = crypto.randomUUID();
    localStorage.setItem(CLIENT_ID_KEY, clientId);
  }

  return clientId;
}

async function request<T>(endpoint: string, body?: unknown): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    method: body === undefined ? "GET" : "POST",
    headers: body === undefined ? {} : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(
      response.status,
      data?.error?.code ?? "UNKNOWN_ERROR",
      data?.error?.message ?? "Request failed",
    );
  }

  if (data === null) {
    throw new Error("Invalid server response");
  }

  return data as T;
}

// Serialize commits because each new commit replaces the previous
// database record for the same clientId.
let commitQueue: Promise<void> = Promise.resolve();

export function commitRound(moves: MoveSnapshot[]): Promise<ActiveRound> {
  const snapshot = moves.map(({ id, label, icon }) => ({
    id,
    label,
    icon,
  }));

  const task = commitQueue.then(async () => {
    const response = await request<CommitResponse>("/api/commit", {
      clientId: getClientId(),
      moves: snapshot,
    });

    return {
      ...response,
      moves: snapshot,
    };
  });

  commitQueue = task.then(
    () => undefined,
    () => undefined,
  );

  return task;
}

export function revealRound(
  round: ActiveRound,
  playerMove: MoveSnapshot,
): Promise<RevealResponse> {
  return request<RevealResponse>("/api/reveal", {
    clientId: getClientId(),
    roundId: round.roundId,
    playerMove,
  });
}

export function checkHealth() {
  return request<{ status: "ok" }>("/api/health");
}
