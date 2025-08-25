export type PlayerId = string;

export interface ScoreSubmission {
  playerId: PlayerId;
  score: number;
  // optional idempotency key
  eventId?: string;
  // optional client timestamp (ms since epoch)
  timestamp?: number;
}

export interface ScoreEvent {
  eventId: string;
  type: "ScoreSubmitted";
  playerId: PlayerId;
  score: number;
  timestamp: number; // ms since epoch
}

export interface LeaderboardEntry {
  playerId: PlayerId;
  score: number;
  // when the best score was submitted
  timestamp: number;
}
