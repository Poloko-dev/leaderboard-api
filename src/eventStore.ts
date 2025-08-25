export interface ScoreEvent {
  eventId: string;
  playerId: string;
  gameId: string; // NEW
  score: number;
  timestamp: number;
}

export class EventStore {
  private events: ScoreEvent[] = [];

  append(event: ScoreEvent) {
    this.events.push(event);
  }

  all(): ScoreEvent[] {
    return [...this.events];
  }

  findById(id: string): ScoreEvent | undefined {
    return this.events.find((e) => e.eventId === id);
  }
}
