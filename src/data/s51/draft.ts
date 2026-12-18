import type { DraftPick } from "../draft";

/**
 * Survivor 51 draft order, from the live snake draft on 19 September 2026.
 * Four rounds over five drafters; Cristian Chavez went undrafted.
 * Raw draft record, including pick timestamps: docs/draft-archive/s51-draft-raw.json
 */
export const s51Draft: DraftPick[] = [
  { pickNo: 1, round: 1, drafter: "Chris S", playerId: "mike" },
  { pickNo: 2, round: 1, drafter: "Sam", playerId: "jelly" },
  { pickNo: 3, round: 1, drafter: "Lauren", playerId: "maggie" },
  { pickNo: 4, round: 1, drafter: "Chris L", playerId: "brady" },
  { pickNo: 5, round: 1, drafter: "Mikayla", playerId: "thienan" },
  { pickNo: 6, round: 2, drafter: "Mikayla", playerId: "devin" },
  { pickNo: 7, round: 2, drafter: "Chris L", playerId: "alexis" },
  { pickNo: 8, round: 2, drafter: "Lauren", playerId: "lewis" },
  { pickNo: 9, round: 2, drafter: "Sam", playerId: "linnea" },
  { pickNo: 10, round: 2, drafter: "Chris S", playerId: "eric" },
  { pickNo: 11, round: 3, drafter: "Chris S", playerId: "kristin" },
  { pickNo: 12, round: 3, drafter: "Sam", playerId: "jenna" },
  { pickNo: 13, round: 3, drafter: "Lauren", playerId: "carter" },
  { pickNo: 14, round: 3, drafter: "Chris L", playerId: "kilby" },
  { pickNo: 15, round: 3, drafter: "Mikayla", playerId: "aaliyah" },
  { pickNo: 16, round: 4, drafter: "Mikayla", playerId: "patt" },
  { pickNo: 17, round: 4, drafter: "Chris L", playerId: "ori" },
  { pickNo: 18, round: 4, drafter: "Lauren", playerId: "rob" },
  { pickNo: 19, round: 4, drafter: "Sam", playerId: "ana" },
  { pickNo: 20, round: 4, drafter: "Chris S", playerId: "sharonda" },
];
