import type { ScoreEvent } from "./eventStore";

export interface LeaderboardEntry {
  playerId: string;
  score: number;
  timestamp: number;
}

export class ReadModel {
  private bestByGame = new Map<string, Map<string, LeaderboardEntry>>();
  private top10ByGame = new Map<string, LeaderboardEntry[]>();

  apply(event: ScoreEvent) {
    if (!this.bestByGame.has(event.gameId)) {
      this.bestByGame.set(event.gameId, new Map());
      this.top10ByGame.set(event.gameId, []);
    }

    const bestByPlayer = this.bestByGame.get(event.gameId)!;
    const existing = bestByPlayer.get(event.playerId);

    if (
      !existing ||
      event.score > existing.score ||
      (event.score === existing.score && event.timestamp < existing.timestamp)
    ) {
      bestByPlayer.set(event.playerId, {
        playerId: event.playerId,
        score: event.score,
        timestamp: event.timestamp,
      });
    }

    // Recompute top 10
    const top = Array.from(bestByPlayer.values())
      .sort((a, b) =>
        b.score !== a.score ? b.score - a.score : a.timestamp - b.timestamp
      )
      .slice(0, 10);

    this.top10ByGame.set(event.gameId, top);
  }

  getTop10(gameId: string): LeaderboardEntry[] {
    return this.top10ByGame.get(gameId) ?? [];
  }

  rebuild(events: ScoreEvent[]) {
    this.bestByGame.clear();
    this.top10ByGame.clear();
    for (const e of events) this.apply(e);
  }
}
