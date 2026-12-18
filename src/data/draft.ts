/** One selection in a season's fantasy draft. */
export interface DraftPick {
  /** 1-based position in the overall draft order. */
  pickNo: number;
  round: number;
  /** Matches `Team.drafter`. */
  drafter: string;
  /** Matches a key in the season's players record. */
  playerId: string;
}
