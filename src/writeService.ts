import { EventStore, type ScoreEvent } from "./eventStore";
import { ReadModel } from "./readModel";

function genId(): string {
  return "evt-" + Math.random().toString(36).slice(2);
}

export class WriteService {
  constructor(private store: EventStore, private read: ReadModel) {}

  submitScore(playerId: string, gameId: string, score: number): ScoreEvent {
    const event: ScoreEvent = {
      eventId: genId(),
      playerId,
      gameId,
      score,
      timestamp: Date.now(),
    };
    this.store.append(event);
    this.read.apply(event);
    return event;
  }
}
