import { pointValues, EventType } from "@/data/scoring";
import { getSeason, type Season } from "@/data/seasons";

/** Every scoring function is scoped to one season. */
function season(key: string): Season {
  const s = getSeason(key);
  if (!s) throw new Error(`Unknown season: ${key}`);
  return s;
}

export interface PlayerScore {
  playerId: string;
  name: string;
  total: number;
  breakdown: Partial<Record<EventType, number>>;
}

export interface TeamScore {
  slug: string;
  drafter: string;
  total: number;
  players: PlayerScore[];
}

export function getPlayerScores(seasonKey: string): Record<string, PlayerScore> {
  const { players, episodes } = season(seasonKey);
  const scores: Record<string, PlayerScore> = {};

  // Initialize all players
  for (const [id, player] of Object.entries(players)) {
    scores[id] = {
      playerId: id,
      name: player.name,
      total: 0,
      breakdown: {},
    };
  }

  // Tally events from all episodes
  for (const episode of episodes) {
    for (const event of episode.events) {
      const score = scores[event.player];
      if (!score) continue;
      const pts = pointValues[event.type] ?? 0;
      score.total += pts;
      score.breakdown[event.type] = (score.breakdown[event.type] ?? 0) + pts;
    }
  }

  return scores;
}

export function getTeamScores(seasonKey: string): TeamScore[] {
  const { teams } = season(seasonKey);
  const playerScores = getPlayerScores(seasonKey);

  return teams
    .map((team) => {
      const teamPlayers = team.playerIds.map((id) => playerScores[id]);
      const total = teamPlayers.reduce((sum, p) => sum + p.total, 0);
      return {
        slug: team.slug,
        drafter: team.drafter,
        total,
        players: teamPlayers,
      };
    })
    .sort((a, b) => b.total - a.total);
}

export function getTeamBySlug(seasonKey: string, slug: string): TeamScore | undefined {
  const allTeams = getTeamScores(seasonKey);
  return allTeams.find((t) => t.slug === slug);
}

export interface PlayerEpisodeScore {
  episode: number;
  title: string;
  points: number;
  events: { type: EventType; points: number }[];
}

const ELIMINATION_EVENTS: EventType[] = ["voted_out", "medevac", "quit"];

export function getEliminatedPlayerIds(seasonKey: string): Set<string> {
  const { episodes } = season(seasonKey);
  const eliminated = new Set<string>();
  for (const episode of episodes) {
    for (const event of episode.events) {
      if (ELIMINATION_EVENTS.includes(event.type)) {
        eliminated.add(event.player);
      }
    }
  }
  return eliminated;
}

export function getPlayerEpisodeBreakdown(seasonKey: string, playerId: string): PlayerEpisodeScore[] {
  return season(seasonKey).episodes
    .filter((ep) => ep.events.some((e) => e.player === playerId))
    .map((ep) => {
      const playerEvents = ep.events.filter((e) => e.player === playerId);
      const events = playerEvents.map((e) => ({
        type: e.type,
        points: pointValues[e.type] ?? 0,
      }));
      const points = events.reduce((sum, e) => sum + e.points, 0);
      return { episode: ep.episode, title: ep.title, points, events };
    });
}

export type DraftVerdict = "ahead" | "par" | "behind";

export interface DraftGrade {
  pickNo: number;
  round: number;
  drafter: string;
  playerId: string;
  name: string;
  points: number;
  /** 1 = top scorer among drafted picks. Ties share the better rank. */
  pointsRank: number;
  /** pickNo - pointsRank. Positive means the pick beat its slot. */
  slotDelta: number;
  /** points - replacement.points, or null when every castaway was drafted. */
  overReplacement: number | null;
  /**
   * How the pick's finish compares to the slot it cost. Deliberately
   * descriptive rather than evaluative: a late pick can run ahead of its slot
   * while still returning less than the undrafted player, so "ahead" states a
   * direction and makes no claim that the pick was good. Whether a pick was
   * good is replacement level's job. "par" covers finishes within a fifth of
   * the field of the slot, because pick 1 cannot do better than break even.
   */
  verdict: DraftVerdict;
}

/** The highest-scoring castaway nobody drafted: what was available for free. */
export interface ReplacementPlayer {
  playerId: string;
  name: string;
  points: number;
}

export interface DraftGrades {
  /** Sorted by where the player finished, then by the earlier pick. */
  grades: DraftGrade[];
  replacement: ReplacementPlayer | null;
  aboveReplacementCount: number;
}

/**
 * Grade every pick in a season's draft on return versus cost.
 *
 * Ranks are competition ranks over the drafted picks only, so pick number and
 * points rank share a 1..N scale and their difference is meaningful. The
 * undrafted field is deliberately excluded from the ranking and surfaced
 * separately as replacement level.
 *
 * Returns null for a season with no recorded draft order.
 */
export function getDraftGrades(seasonKey: string): DraftGrades | null {
  const { draft, players } = season(seasonKey);
  if (!draft) return null;

  const playerScores = getPlayerScores(seasonKey);
  const pointsFor = (id: string) => playerScores[id]?.total ?? 0;

  // Competition ranking over drafted picks: a tied group all take the rank of
  // the group's first member, and the next distinct total skips accordingly.
  const descending = [...draft].sort((a, b) => pointsFor(b.playerId) - pointsFor(a.playerId));
  const rankByPlayerId = new Map<string, number>();
  descending.forEach((pick, index) => {
    const pts = pointsFor(pick.playerId);
    const tiedWithPrevious = index > 0 && pointsFor(descending[index - 1].playerId) === pts;
    rankByPlayerId.set(
      pick.playerId,
      tiedWithPrevious ? rankByPlayerId.get(descending[index - 1].playerId)! : index + 1
    );
  });

  const draftedIds = new Set(draft.map((p) => p.playerId));
  const replacement = Object.keys(players)
    .filter((id) => !draftedIds.has(id))
    .map((id) => ({ playerId: id, name: players[id].name, points: pointsFor(id) }))
    .sort((a, b) => b.points - a.points)[0] ?? null;

  // A pick is "par" when it finished at, or within a fifth of the field of,
  // the slot it was taken at. Slot delta is bounded above by the pick number
  // (pick 1 can do no better than 0), so without a par band every early pick
  // would grade as a miss however well its player actually did.
  const parBand = Math.ceil(draft.length / 5);
  const verdictFor = (slotDelta: number): DraftVerdict => {
    if (slotDelta > 0) return "ahead";
    return slotDelta >= -parBand ? "par" : "behind";
  };

  const grades: DraftGrade[] = draft
    .map((pick) => {
      const points = pointsFor(pick.playerId);
      const pointsRank = rankByPlayerId.get(pick.playerId)!;
      return {
        pickNo: pick.pickNo,
        round: pick.round,
        drafter: pick.drafter,
        playerId: pick.playerId,
        name: playerScores[pick.playerId]?.name ?? pick.playerId,
        points,
        pointsRank,
        slotDelta: pick.pickNo - pointsRank,
        overReplacement: replacement ? points - replacement.points : null,
        verdict: verdictFor(pick.pickNo - pointsRank),
      };
    })
    .sort((a, b) => a.pointsRank - b.pointsRank || a.pickNo - b.pickNo);

  return {
    grades,
    replacement,
    aboveReplacementCount: grades.filter((g) => g.overReplacement !== null && g.overReplacement >= 0).length,
  };
}
