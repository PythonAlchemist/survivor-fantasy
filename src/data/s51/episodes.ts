import type { Episode } from "../episodes";

export const s51Episodes: Episode[] = [
  {
    episode: 1,
    title: "Permanent Uncertainty",
    airDate: "2026-09-23",
    events: [
      // --- Marooning: Lewis volunteers for Exile Island (joins the losing
      // tribe after the episode; not part of either tribe's roster yet, so
      // he scores no tribal_win/survive_tribal this episode) ---

      // --- Reward Challenge: Captains' negotiation/thumb war for starting
      // supplies (Kristin beat Kilby; Savu wins pot/flint/machete + fishing
      // gear, Toka gets shelter supplies only) ---
      { player: "alexis", type: "tribal_win" },
      { player: "ana", type: "tribal_win" },
      { player: "carter", type: "tribal_win" },
      { player: "cristian", type: "tribal_win" },
      { player: "eric", type: "tribal_win" },
      { player: "kristin", type: "tribal_win" },
      { player: "linnea", type: "tribal_win" },
      { player: "ori", type: "tribal_win" },
      { player: "rob", type: "tribal_win" },
      { player: "sharonda", type: "tribal_win" },

      // --- Immunity Challenge (Savu 1st, Toka to Tribal) ---
      { player: "alexis", type: "tribal_win" },
      { player: "ana", type: "tribal_win" },
      { player: "carter", type: "tribal_win" },
      { player: "cristian", type: "tribal_win" },
      { player: "eric", type: "tribal_win" },
      { player: "kristin", type: "tribal_win" },
      { player: "linnea", type: "tribal_win" },
      { player: "ori", type: "tribal_win" },
      { player: "rob", type: "tribal_win" },
      { player: "sharonda", type: "tribal_win" },

      // --- Survive Tribal Council (Toka minus Aaliyah) ---
      { player: "brady", type: "survive_tribal" },
      { player: "devin", type: "survive_tribal" },
      { player: "jelly", type: "survive_tribal" },
      { player: "jenna", type: "survive_tribal" },
      { player: "kilby", type: "survive_tribal" },
      { player: "maggie", type: "survive_tribal" },
      { player: "mike", type: "survive_tribal" },
      { player: "patt", type: "survive_tribal" },
      { player: "thienan", type: "survive_tribal" },

      // --- Correct Vote (6 Toka members voted for Aaliyah) ---
      { player: "brady", type: "correct_vote" },
      { player: "kilby", type: "correct_vote" },
      { player: "maggie", type: "correct_vote" },
      { player: "mike", type: "correct_vote" },
      { player: "patt", type: "correct_vote" },
      { player: "thienan", type: "correct_vote" },

      // --- Zero Votes Received at Tribal (the 6 above, plus Devin and
      // Jelly, who voted for Jenna and received none themselves) ---
      { player: "brady", type: "zero_votes_received" },
      { player: "devin", type: "zero_votes_received" },
      { player: "jelly", type: "zero_votes_received" },
      { player: "kilby", type: "zero_votes_received" },
      { player: "maggie", type: "zero_votes_received" },
      { player: "mike", type: "zero_votes_received" },
      { player: "patt", type: "zero_votes_received" },
      { player: "thienan", type: "zero_votes_received" },

      // --- Idols & Advantages ---
      { player: "rob", type: "find_idol" },

      // --- Voted Out (6-2 over Jenna; both played Shot in the Dark,
      // which has no matching scoring category — not otherwise logged) ---
      { player: "aaliyah", type: "voted_out" },

      // --- Survive Episode (all 20 remaining players, incl. Lewis on Exile) ---
      { player: "alexis", type: "survive_episode" },
      { player: "ana", type: "survive_episode" },
      { player: "brady", type: "survive_episode" },
      { player: "carter", type: "survive_episode" },
      { player: "cristian", type: "survive_episode" },
      { player: "devin", type: "survive_episode" },
      { player: "eric", type: "survive_episode" },
      { player: "jelly", type: "survive_episode" },
      { player: "jenna", type: "survive_episode" },
      { player: "kilby", type: "survive_episode" },
      { player: "kristin", type: "survive_episode" },
      { player: "lewis", type: "survive_episode" },
      { player: "linnea", type: "survive_episode" },
      { player: "maggie", type: "survive_episode" },
      { player: "mike", type: "survive_episode" },
      { player: "ori", type: "survive_episode" },
      { player: "patt", type: "survive_episode" },
      { player: "rob", type: "survive_episode" },
      { player: "sharonda", type: "survive_episode" },
      { player: "thienan", type: "survive_episode" },
    ],
  },
  {
    episode: 2,
    title: "Weaponized Honesty",
    airDate: "2026-09-30",
    events: [
      // --- Reward Challenge: pairs drag a 500lb whale apparatus through
      // water and over a roller; Savu fell behind and lost. Toka wins ---
      { player: "brady", type: "tribal_win" },
      { player: "devin", type: "tribal_win" },
      { player: "jelly", type: "tribal_win" },
      { player: "jenna", type: "tribal_win" },
      { player: "kilby", type: "tribal_win" },
      { player: "lewis", type: "tribal_win" },
      { player: "maggie", type: "tribal_win" },
      { player: "mike", type: "tribal_win" },
      { player: "patt", type: "tribal_win" },
      { player: "thienan", type: "tribal_win" },

      // --- Immunity Challenge (Toka 1st, Savu to Tribal) ---
      { player: "brady", type: "tribal_win" },
      { player: "devin", type: "tribal_win" },
      { player: "jelly", type: "tribal_win" },
      { player: "jenna", type: "tribal_win" },
      { player: "kilby", type: "tribal_win" },
      { player: "lewis", type: "tribal_win" },
      { player: "maggie", type: "tribal_win" },
      { player: "mike", type: "tribal_win" },
      { player: "patt", type: "tribal_win" },
      { player: "thienan", type: "tribal_win" },

      // --- Survive Tribal Council (Savu minus Ana) ---
      { player: "alexis", type: "survive_tribal" },
      { player: "carter", type: "survive_tribal" },
      { player: "cristian", type: "survive_tribal" },
      { player: "eric", type: "survive_tribal" },
      { player: "kristin", type: "survive_tribal" },
      { player: "linnea", type: "survive_tribal" },
      { player: "ori", type: "survive_tribal" },
      { player: "rob", type: "survive_tribal" },
      { player: "sharonda", type: "survive_tribal" },

      // --- Correct Vote (6 Savu members voted for Ana; Rob, Carter, Ori
      // and Ana herself voted Eric instead, 4 votes, not enough) ---
      { player: "alexis", type: "correct_vote" },
      { player: "cristian", type: "correct_vote" },
      { player: "eric", type: "correct_vote" },
      { player: "kristin", type: "correct_vote" },
      { player: "linnea", type: "correct_vote" },
      { player: "sharonda", type: "correct_vote" },

      // --- Zero Votes Received at Tribal (Eric took 4 votes and does not
      // qualify; everyone else who survived took none) ---
      { player: "alexis", type: "zero_votes_received" },
      { player: "carter", type: "zero_votes_received" },
      { player: "cristian", type: "zero_votes_received" },
      { player: "kristin", type: "zero_votes_received" },
      { player: "linnea", type: "zero_votes_received" },
      { player: "ori", type: "zero_votes_received" },
      { player: "rob", type: "zero_votes_received" },
      { player: "sharonda", type: "zero_votes_received" },

      // --- Idols & Advantages ---
      { player: "jelly", type: "find_idol" },

      // --- Voted Out (6-4 over Eric; Rob's plan to cover Eric with his
      // own idol never came into play — neither idol nor Eric's unused
      // Shot in the Dark was needed) ---
      { player: "ana", type: "voted_out" },

      // --- Survive Episode (all 19 remaining players) ---
      { player: "alexis", type: "survive_episode" },
      { player: "brady", type: "survive_episode" },
      { player: "carter", type: "survive_episode" },
      { player: "cristian", type: "survive_episode" },
      { player: "devin", type: "survive_episode" },
      { player: "eric", type: "survive_episode" },
      { player: "jelly", type: "survive_episode" },
      { player: "jenna", type: "survive_episode" },
      { player: "kilby", type: "survive_episode" },
      { player: "kristin", type: "survive_episode" },
      { player: "lewis", type: "survive_episode" },
      { player: "linnea", type: "survive_episode" },
      { player: "maggie", type: "survive_episode" },
      { player: "mike", type: "survive_episode" },
      { player: "ori", type: "survive_episode" },
      { player: "patt", type: "survive_episode" },
      { player: "rob", type: "survive_episode" },
      { player: "sharonda", type: "survive_episode" },
      { player: "thienan", type: "survive_episode" },
    ],
  },
  {
    episode: 3,
    title: "What I'm Smellin' Is Stinky",
    airDate: "2026-10-07",
    events: [
      // --- Mutiny/journey twist: Carter (Savu) and Devin (Toka) each visit
      // the other tribe's camp with the option to switch permanently. Toka
      // intercepts Carter's advantage clue and he misses his ride back,
      // mutinying onto Toka for good. Devin finds an extra vote at Savu's
      // well (with Sharonda's help) but returns to Toka. Net effect: Savu
      // drops to 7, Toka grows to 11 for this episode's challenge/Tribal. ---

      // --- Rob quits before the challenge, citing a foot injury; he gives
      // his episode-1 idol to Carter on his way out. No event category
      // fits a mid-episode idol handoff (not a new find), so it's not
      // otherwise logged. ---

      // --- Combined Reward/Immunity Challenge: one challenge, not two.
      // Savu wins immunity + a reward of egg-laying hens despite competing
      // down a man (7 vs. Toka's 11, with Carter now on their side) ---
      { player: "alexis", type: "tribal_win" },
      { player: "cristian", type: "tribal_win" },
      { player: "eric", type: "tribal_win" },
      { player: "kristin", type: "tribal_win" },
      { player: "linnea", type: "tribal_win" },
      { player: "ori", type: "tribal_win" },
      { player: "sharonda", type: "tribal_win" },

      // --- Survive Tribal Council (Toka, 11 attendees incl. mutineer
      // Carter, minus Patt) ---
      { player: "brady", type: "survive_tribal" },
      { player: "carter", type: "survive_tribal" },
      { player: "devin", type: "survive_tribal" },
      { player: "jelly", type: "survive_tribal" },
      { player: "jenna", type: "survive_tribal" },
      { player: "kilby", type: "survive_tribal" },
      { player: "lewis", type: "survive_tribal" },
      { player: "maggie", type: "survive_tribal" },
      { player: "mike", type: "survive_tribal" },
      { player: "thienan", type: "survive_tribal" },

      // --- Correct Vote (6-5: Carter, Jenna, Kilby, Lewis, Maggie, and
      // Thien An blindside Patt; Maggie's flip broke a vote-trade promise
      // to Brady for his extra-vote advantage. Brady, Devin, Jelly, Mike,
      // and Patt voted for Kilby instead and came up one vote short) ---
      { player: "carter", type: "correct_vote" },
      { player: "jenna", type: "correct_vote" },
      { player: "kilby", type: "correct_vote" },
      { player: "lewis", type: "correct_vote" },
      { player: "maggie", type: "correct_vote" },
      { player: "thienan", type: "correct_vote" },

      // --- Zero Votes Received at Tribal (Kilby took 5 votes and does not
      // qualify; everyone else who survived took none) ---
      { player: "brady", type: "zero_votes_received" },
      { player: "carter", type: "zero_votes_received" },
      { player: "devin", type: "zero_votes_received" },
      { player: "jelly", type: "zero_votes_received" },
      { player: "jenna", type: "zero_votes_received" },
      { player: "lewis", type: "zero_votes_received" },
      { player: "maggie", type: "zero_votes_received" },
      { player: "mike", type: "zero_votes_received" },
      { player: "thienan", type: "zero_votes_received" },

      // --- Idols & Advantages: both extra-vote advantages planted for the
      // journey twist were found this episode (Brady at Toka's oar, Devin
      // at Savu's well) ---
      { player: "brady", type: "find_advantage" },
      { player: "devin", type: "find_advantage" },

      // --- Voted Out (6-5 over Kilby's planned "kill shot") ---
      { player: "patt", type: "voted_out" },

      // --- Quit ---
      { player: "rob", type: "quit" },

      // --- Survive Episode (all 17 remaining players) ---
      { player: "alexis", type: "survive_episode" },
      { player: "brady", type: "survive_episode" },
      { player: "carter", type: "survive_episode" },
      { player: "cristian", type: "survive_episode" },
      { player: "devin", type: "survive_episode" },
      { player: "eric", type: "survive_episode" },
      { player: "jelly", type: "survive_episode" },
      { player: "jenna", type: "survive_episode" },
      { player: "kilby", type: "survive_episode" },
      { player: "kristin", type: "survive_episode" },
      { player: "lewis", type: "survive_episode" },
      { player: "linnea", type: "survive_episode" },
      { player: "maggie", type: "survive_episode" },
      { player: "mike", type: "survive_episode" },
      { player: "ori", type: "survive_episode" },
      { player: "sharonda", type: "survive_episode" },
      { player: "thienan", type: "survive_episode" },
    ],
  },
  {
    episode: 4,
    title: "That's the Magic of Survivor",
    airDate: "2026-10-14",
    events: [
      // --- Tribe switch (Day 8): 17 players redrawn into three tribes.
      // Jeff brought 18 buffs expecting three tribes of six; Rob's quit
      // last episode left Savu a man short at five.
      //   Dina (new):  Cristian, Eric, Linnea, Sharonda (ex-Savu) + Kilby,
      //                Lewis (ex-Toka)
      //   Savu:        Alexis, Ori (stayed) + Devin, Jelly, Jenna (ex-Toka)
      //   Toka:        Brady, Carter, Maggie, Mike, Thien An (stayed) +
      //                Kristin (ex-Savu)
      // No journey, no new idols or advantages this episode. Jelly still
      // holds her episode-2 idol, undisclosed to the new tribe. ---

      // --- Combined Reward/Immunity Challenge "Mazed and Confused": one
      // challenge, not two (same pattern as episode 3), with a coffee kit
      // attached. Two tribes safe for the first time this season, so
      // finishing order matters: Dina 1st, Toka 2nd, Savu well behind. ---

      // --- Tribal Challenge Win (1st) — Dina ---
      { player: "cristian", type: "tribal_win" },
      { player: "eric", type: "tribal_win" },
      { player: "kilby", type: "tribal_win" },
      { player: "lewis", type: "tribal_win" },
      { player: "linnea", type: "tribal_win" },
      { player: "sharonda", type: "tribal_win" },

      // --- Tribal Challenge (2nd) — Toka. First use of this category:
      // episodes 1-3 only ever had one safe tribe. ---
      { player: "brady", type: "tribal_second" },
      { player: "carter", type: "tribal_second" },
      { player: "kristin", type: "tribal_second" },
      { player: "maggie", type: "tribal_second" },
      { player: "mike", type: "tribal_second" },
      { player: "thienan", type: "tribal_second" },

      // --- Survive Tribal Council (Savu, 5 attendees minus Jenna) ---
      { player: "alexis", type: "survive_tribal" },
      { player: "devin", type: "survive_tribal" },
      { player: "jelly", type: "survive_tribal" },
      { player: "ori", type: "survive_tribal" },

      // --- Correct Vote (4-1: Alexis, Devin, Jelly, and Ori all vote
      // Jenna. The ex-Toka bloc never held — Devin and Jelly had been on
      // opposite sides of the Patt vote, so they sided with the two
      // original Savus instead of their old tribemate) ---
      { player: "alexis", type: "correct_vote" },
      { player: "devin", type: "correct_vote" },
      { player: "jelly", type: "correct_vote" },
      { player: "ori", type: "correct_vote" },

      // --- Zero Votes Received at Tribal (Alexis drew Jenna's lone vote
      // after pitching Jenna on a split against Devin and Jelly and having
      // the pitch reported straight back to them, so she does not qualify) ---
      { player: "devin", type: "zero_votes_received" },
      { player: "jelly", type: "zero_votes_received" },
      { player: "ori", type: "zero_votes_received" },

      // --- Voted Out (Jenna, 4-1) ---
      { player: "jenna", type: "voted_out" },

      // --- Survive Episode (all 16 remaining players) ---
      { player: "alexis", type: "survive_episode" },
      { player: "brady", type: "survive_episode" },
      { player: "carter", type: "survive_episode" },
      { player: "cristian", type: "survive_episode" },
      { player: "devin", type: "survive_episode" },
      { player: "eric", type: "survive_episode" },
      { player: "jelly", type: "survive_episode" },
      { player: "kilby", type: "survive_episode" },
      { player: "kristin", type: "survive_episode" },
      { player: "lewis", type: "survive_episode" },
      { player: "linnea", type: "survive_episode" },
      { player: "maggie", type: "survive_episode" },
      { player: "mike", type: "survive_episode" },
      { player: "ori", type: "survive_episode" },
      { player: "sharonda", type: "survive_episode" },
      { player: "thienan", type: "survive_episode" },
    ],
  },
  {
    episode: 5,
    title: "Not Here to Get a Pedicure",
    airDate: "2026-10-21",
    events: [
      // --- Day 10 Double Tribal Council: per the season's announced twist,
      // only the FIRST place tribe won immunity at the combined
      // Reward/Immunity Challenge, sending both losing tribes to Tribal to
      // vote out one person each. So there is no tribal_second this
      // episode even though three tribes competed -- 2nd place was not
      // safe. (Contrast episode 4, where 2nd place was safe.) ---

      // --- Combined Reward/Immunity Challenge (buoy retrieval and net
      // toss; Mike hit the clinching shot): Toka 1st, winning immunity
      // plus a pastry reward. Dina and Savu both to Tribal. ---
      { player: "brady", type: "tribal_win" },
      { player: "carter", type: "tribal_win" },
      { player: "kristin", type: "tribal_win" },
      { player: "maggie", type: "tribal_win" },
      { player: "mike", type: "tribal_win" },
      { player: "thienan", type: "tribal_win" },

      // --- Journey: the third Extra Vote of the season went to the
      // immunity-winning tribe, who sent one member to a losing tribe's
      // camp to gift it to anyone they chose. Maggie drew the trip at
      // random (forfeiting her share of the pastries), picked Dina, and
      // handed out TWO extra votes -- the journey one plus the one she had
      // taken off Brady from the episode-3 Mutiny twist -- to Lewis and
      // Kilby. Scored as find_advantage for the newly acquired journey
      // advantage only, matching the episode-3 precedent (Brady and Devin
      // each took find_advantage for a journey extra vote, no
      // journey_win); the Brady handoff is a transfer, not a new find, and
      // has no matching category, same as Rob's idol handoff in ep 3. ---
      { player: "maggie", type: "find_advantage" },

      // --- Survive Tribal Council: Savu (4 attendees minus Alexis) ---
      { player: "devin", type: "survive_tribal" },
      { player: "jelly", type: "survive_tribal" },
      { player: "ori", type: "survive_tribal" },

      // --- Survive Tribal Council: Dina (6 attendees minus Linnea) ---
      { player: "cristian", type: "survive_tribal" },
      { player: "eric", type: "survive_tribal" },
      { player: "kilby", type: "survive_tribal" },
      { player: "lewis", type: "survive_tribal" },
      { player: "sharonda", type: "survive_tribal" },

      // --- Correct Vote: Savu (3-1, Devin, Jelly and Ori all vote Alexis.
      // Jelly wavered on turning on Devin but Alexis's own pitch about
      // building new in-roads talked her out of it) ---
      { player: "devin", type: "correct_vote" },
      { player: "jelly", type: "correct_vote" },
      { player: "ori", type: "correct_vote" },

      // --- Correct Vote: Dina. No single decisive ballot here -- the
      // initial vote tied 4-4 (Cristian, Eric, Sharonda and Linnea on
      // Lewis; Kilby and Lewis each voting Linnea twice off Maggie's extra
      // votes), the revote deadlocked 4-4, and Linnea was then eliminated
      // 4-0 by consensus when the ex-Savu bloc refused a 1-in-4 rock draw.
      // League ruling for deadlocks: credit every player who cast a vote
      // for the eliminated castaway in ANY round, which here is all five
      // survivors (the official voting history records the consensus as a
      // 4-0 vote column). ---
      { player: "cristian", type: "correct_vote" },
      { player: "eric", type: "correct_vote" },
      { player: "kilby", type: "correct_vote" },
      { player: "lewis", type: "correct_vote" },
      { player: "sharonda", type: "correct_vote" },

      // --- Zero Votes Received at Tribal: Savu (Devin took Alexis's lone
      // vote and does not qualify) ---
      { player: "jelly", type: "zero_votes_received" },
      { player: "ori", type: "zero_votes_received" },

      // --- Zero Votes Received at Tribal: Dina (Lewis took 4 votes on the
      // initial vote and 4 again on the revote, so he does not qualify) ---
      { player: "cristian", type: "zero_votes_received" },
      { player: "eric", type: "zero_votes_received" },
      { player: "kilby", type: "zero_votes_received" },
      { player: "sharonda", type: "zero_votes_received" },

      // --- Advantages used: the two extra votes were decisive. Without
      // them Dina's first vote is 4-2 and Lewis goes home; with them it is
      // 4-4, and the deadlock ended with Linnea leaving instead. Lewis's
      // separate "Blood Ring Idol" bluff -- his silver ring, pitched to
      // Sharonda as linking their fates for two Tribals -- was fake and
      // Cristian exposed it, so no idol event is logged. ---
      { player: "kilby", type: "use_advantage_successfully" },
      { player: "lewis", type: "use_advantage_successfully" },

      // --- Voted Out (Alexis 3-1 at Savu; Linnea 4-4/4-4/4-0 at Dina).
      // No Shot in the Dark plays at either Tribal. ---
      { player: "alexis", type: "voted_out" },
      { player: "linnea", type: "voted_out" },

      // --- Survive Episode (all 14 remaining players) ---
      { player: "brady", type: "survive_episode" },
      { player: "carter", type: "survive_episode" },
      { player: "cristian", type: "survive_episode" },
      { player: "devin", type: "survive_episode" },
      { player: "eric", type: "survive_episode" },
      { player: "jelly", type: "survive_episode" },
      { player: "kilby", type: "survive_episode" },
      { player: "kristin", type: "survive_episode" },
      { player: "lewis", type: "survive_episode" },
      { player: "maggie", type: "survive_episode" },
      { player: "mike", type: "survive_episode" },
      { player: "ori", type: "survive_episode" },
      { player: "sharonda", type: "survive_episode" },
      { player: "thienan", type: "survive_episode" },
    ],
  },
  {
    episode: 6,
    title: "I Love Crying",
    airDate: "2026-10-28",
    events: [
      // --- Summit (Day 11): one player from each tribe -- Sharonda (Dina,
      // Cristian rigged the draw), Ori (Savu) and Kristin (Toka, voted over
      // Mike). Two take home a feast of ribs and corn; the third stays on
      // Exile and earns a "tethered" idol playable only on the two
      // food-takers, which becomes a full idol (usable on anyone, herself
      // included) if both Sharonda and Ori go home. Sharonda talked
      // Kristin into staying. The feast has no matching category (not a
      // challenge win, same as Maggie's ep-5 pastries), so Ori and
      // Sharonda score nothing for it. Kristin was back on Toka for the
      // challenge, so she is in Toka's tribal_win. ---

      // --- Immunity Challenge "UnBraidy Bunch" (immunity only, no
      // reward): two tribes safe again, as in episode 4. Toka 1st, Dina
      // 2nd, Savu to Tribal for the fourth straight time. ---

      // --- Tribal Challenge Win (1st) — Toka ---
      { player: "brady", type: "tribal_win" },
      { player: "carter", type: "tribal_win" },
      { player: "kristin", type: "tribal_win" },
      { player: "maggie", type: "tribal_win" },
      { player: "mike", type: "tribal_win" },
      { player: "thienan", type: "tribal_win" },

      // --- Tribal Challenge (2nd) — Dina ---
      { player: "cristian", type: "tribal_second" },
      { player: "eric", type: "tribal_second" },
      { player: "kilby", type: "tribal_second" },
      { player: "lewis", type: "tribal_second" },
      { player: "sharonda", type: "tribal_second" },

      // --- Idols & Advantages: Kristin's tethered idol scored as
      // find_idol (league ruling: it is a real immunity idol, just with
      // play restrictions). ---
      { player: "kristin", type: "find_idol" },

      // --- Survive Tribal Council (Savu, 3 attendees minus Ori) ---
      { player: "devin", type: "survive_tribal" },
      { player: "jelly", type: "survive_tribal" },

      // --- Correct Vote (2-0: Devin and Jelly vote Ori. Ori pitched each
      // of them on blindsiding the other, but Jelly sat on her ep-2 idol
      // and Devin stayed put) ---
      { player: "devin", type: "correct_vote" },
      { player: "jelly", type: "correct_vote" },

      // --- Zero Votes Received at Tribal (Ori forfeited his vote to play
      // Shot in the Dark, so nobody voted against Devin or Jelly) ---
      { player: "devin", type: "zero_votes_received" },
      { player: "jelly", type: "zero_votes_received" },

      // --- Voted Out (Ori, 2-0). His Shot in the Dark read "Not Safe";
      // no category exists for a SitD play, so it is not scored. ---
      { player: "ori", type: "voted_out" },

      // --- Survive Episode (all 13 remaining players) ---
      { player: "brady", type: "survive_episode" },
      { player: "carter", type: "survive_episode" },
      { player: "cristian", type: "survive_episode" },
      { player: "devin", type: "survive_episode" },
      { player: "eric", type: "survive_episode" },
      { player: "jelly", type: "survive_episode" },
      { player: "kilby", type: "survive_episode" },
      { player: "kristin", type: "survive_episode" },
      { player: "lewis", type: "survive_episode" },
      { player: "maggie", type: "survive_episode" },
      { player: "mike", type: "survive_episode" },
      { player: "sharonda", type: "survive_episode" },
      { player: "thienan", type: "survive_episode" },
    ],
  },
  {
    episode: 7,
    title: "The Girl at the Prom",
    airDate: "2026-11-04",
    events: [
      // --- Merge (Day 13): the final 13 become Tovuto. First episode
      // with individual challenges, so no tribal_win/tribal_second. ---

      // --- Individual Immunity: "Ten Foot Pole" balance challenge, Mike
      // outlasting Lewis at the end ---
      { player: "mike", type: "individual_immunity" },

      // --- Individual Reward: "Grub Hub" -- eat two grubs, first ten to
      // finish win the merge feast. Multiple winners, so all ten score.
      // Kristin and Cristian forfeited; Sharonda finished 11th. ---
      { player: "brady", type: "individual_reward" },
      { player: "carter", type: "individual_reward" },
      { player: "devin", type: "individual_reward" },
      { player: "eric", type: "individual_reward" },
      { player: "jelly", type: "individual_reward" },
      { player: "kilby", type: "individual_reward" },
      { player: "lewis", type: "individual_reward" },
      { player: "maggie", type: "individual_reward" },
      { player: "mike", type: "individual_reward" },
      { player: "thienan", type: "individual_reward" },

      // --- Survive Tribal Council (all 13 attended, minus Brady; Mike
      // counts -- he attended and survived, immune or not) ---
      { player: "carter", type: "survive_tribal" },
      { player: "cristian", type: "survive_tribal" },
      { player: "devin", type: "survive_tribal" },
      { player: "eric", type: "survive_tribal" },
      { player: "jelly", type: "survive_tribal" },
      { player: "kilby", type: "survive_tribal" },
      { player: "kristin", type: "survive_tribal" },
      { player: "lewis", type: "survive_tribal" },
      { player: "maggie", type: "survive_tribal" },
      { player: "mike", type: "survive_tribal" },
      { player: "sharonda", type: "survive_tribal" },
      { player: "thienan", type: "survive_tribal" },

      // --- Correct Vote (9-4: Cristian, Devin, Eric, Jelly, Kilby,
      // Kristin, Maggie, Mike and Sharonda on Brady; Brady, Carter, Lewis
      // and Thien An on Eric. Mike tipped Kristin that the Toka vote for
      // Eric was a cover, and Kilby and Maggie broke from Brady's side) ---
      { player: "cristian", type: "correct_vote" },
      { player: "devin", type: "correct_vote" },
      { player: "eric", type: "correct_vote" },
      { player: "jelly", type: "correct_vote" },
      { player: "kilby", type: "correct_vote" },
      { player: "kristin", type: "correct_vote" },
      { player: "maggie", type: "correct_vote" },
      { player: "mike", type: "correct_vote" },
      { player: "sharonda", type: "correct_vote" },

      // --- Zero Votes Received at Tribal (everyone but Brady and Eric,
      // who took 4 votes and survived) ---
      { player: "carter", type: "zero_votes_received" },
      { player: "cristian", type: "zero_votes_received" },
      { player: "devin", type: "zero_votes_received" },
      { player: "jelly", type: "zero_votes_received" },
      { player: "kilby", type: "zero_votes_received" },
      { player: "kristin", type: "zero_votes_received" },
      { player: "lewis", type: "zero_votes_received" },
      { player: "maggie", type: "zero_votes_received" },
      { player: "mike", type: "zero_votes_received" },
      { player: "sharonda", type: "zero_votes_received" },
      { player: "thienan", type: "zero_votes_received" },

      // --- Idols & Advantages: none found or played. Kristin handed her
      // tethered idol to Sharonda for safekeeping -- a transfer, not a
      // find, so not scored (same as Rob's ep-3 handoff). Devin's ep-3
      // extra vote went unplayed. ---

      // --- Voted Out (Brady, 9-4; first juror) ---
      { player: "brady", type: "voted_out" },

      // --- Survive Episode (all 12 remaining players) ---
      { player: "carter", type: "survive_episode" },
      { player: "cristian", type: "survive_episode" },
      { player: "devin", type: "survive_episode" },
      { player: "eric", type: "survive_episode" },
      { player: "jelly", type: "survive_episode" },
      { player: "kilby", type: "survive_episode" },
      { player: "kristin", type: "survive_episode" },
      { player: "lewis", type: "survive_episode" },
      { player: "maggie", type: "survive_episode" },
      { player: "mike", type: "survive_episode" },
      { player: "sharonda", type: "survive_episode" },
      { player: "thienan", type: "survive_episode" },

      // --- Make Merge (all 13 who reached Tovuto, Brady included) ---
      { player: "brady", type: "make_merge" },
      { player: "carter", type: "make_merge" },
      { player: "cristian", type: "make_merge" },
      { player: "devin", type: "make_merge" },
      { player: "eric", type: "make_merge" },
      { player: "jelly", type: "make_merge" },
      { player: "kilby", type: "make_merge" },
      { player: "kristin", type: "make_merge" },
      { player: "lewis", type: "make_merge" },
      { player: "maggie", type: "make_merge" },
      { player: "mike", type: "make_merge" },
      { player: "sharonda", type: "make_merge" },
      { player: "thienan", type: "make_merge" },
    ],
  },
  {
    episode: 8,
    title: "Load the Ark, Two by Two",
    airDate: "2026-11-11",
    events: [
      // --- "Double Duos" twist (Day 15): the 12 remaining players paired
      // themselves off, competed as pairs, and voted out a PAIR at Tribal,
      // sending two people home at once. Pairs: Carter & Cristian, Devin &
      // Jelly, Eric & Thien An, Kilby & Kristin, Lewis & Sharonda, Maggie
      // & Mike. ---

      // --- Combined Reward/Immunity Challenge "Couples Therapy": one
      // challenge, not two (same ruling as episodes 3-5), so the Yellow
      // pair scores individual_immunity only and no separate
      // individual_reward for the spaghetti. Lewis and Sharonda won; they
      // shared the reward with Jelly and Kristin (invited guests, not
      // winners, so no events) and sent Cristian on the journey. Carter
      // and Cristian won the first stage and took a six-block discount
      // into stage two -- an in-challenge edge rather than a found
      // advantage, and they lost anyway, so nothing is logged for it. ---
      { player: "lewis", type: "individual_immunity" },
      { player: "sharonda", type: "individual_immunity" },

      // --- Idols & Advantages: Cristian wagered his vote on the journey
      // and won an Extra Vote, then handed it to Eric with instructions to
      // pile on Devin and Jelly. Eric read the room as a comfortable
      // majority and never cast it, so there is a find_advantage but no
      // use_advantage_successfully. ---
      { player: "cristian", type: "find_advantage" },

      // --- Jelly played her episode-2 hidden immunity idol on herself and
      // Devin, wiping out all eight votes against the Blue pair -- the
      // eight that would otherwise have sent them both home. ---
      { player: "jelly", type: "play_idol_correctly" },

      // --- Survive Tribal Council (all 12 attend, minus Kilby and
      // Kristin) ---
      { player: "carter", type: "survive_tribal" },
      { player: "cristian", type: "survive_tribal" },
      { player: "devin", type: "survive_tribal" },
      { player: "eric", type: "survive_tribal" },
      { player: "jelly", type: "survive_tribal" },
      { player: "lewis", type: "survive_tribal" },
      { player: "maggie", type: "survive_tribal" },
      { player: "mike", type: "survive_tribal" },
      { player: "sharonda", type: "survive_tribal" },
      { player: "thienan", type: "survive_tribal" },

      // --- Correct Vote: Devin alone, 1-0-0. Eight players (Carter, Eric,
      // Kilby, Lewis, Maggie, Mike, Sharonda, Thien An) wrote Devin &
      // Jelly and were erased by the idol; Jelly wrote Carter & Cristian
      // and was erased by Cristian's successful Shot in the Dark; Devin
      // wrote Kilby & Kristin, the only ballot left standing, and it
      // eliminated two people on its own. One correct_vote for the pair
      // ballot, not two -- a player casts one vote per Tribal, same as the
      // one-per-Tribal treatment of the two Tribals in episode 5. ---
      { player: "devin", type: "correct_vote" },

      // --- Zero Votes Received at Tribal: votes received disqualify a
      // player whether or not they were later negated (the episode-5 Lewis
      // precedent), so Devin and Jelly (8 each), Carter and Cristian (1
      // each) and the departing Kilby and Kristin (1 each) are all out. ---
      { player: "eric", type: "zero_votes_received" },
      { player: "lewis", type: "zero_votes_received" },
      { player: "maggie", type: "zero_votes_received" },
      { player: "mike", type: "zero_votes_received" },
      { player: "sharonda", type: "zero_votes_received" },
      { player: "thienan", type: "zero_votes_received" },

      // --- Voted Out (Kilby and Kristin, 1-0-0, as the first two jury
      // members). Kristin played her Shot in the Dark and drew "Not Safe";
      // Cristian played his and drew "Safe". ---
      { player: "kilby", type: "voted_out" },
      { player: "kristin", type: "voted_out" },

      // --- Survive Episode (all 10 remaining players) ---
      { player: "carter", type: "survive_episode" },
      { player: "cristian", type: "survive_episode" },
      { player: "devin", type: "survive_episode" },
      { player: "eric", type: "survive_episode" },
      { player: "jelly", type: "survive_episode" },
      { player: "lewis", type: "survive_episode" },
      { player: "maggie", type: "survive_episode" },
      { player: "mike", type: "survive_episode" },
      { player: "sharonda", type: "survive_episode" },
      { player: "thienan", type: "survive_episode" },
    ],
  },
  {
    episode: 9,
    title: "Wilder Than a Cat in a Bathtub",
    airDate: "2026-11-18",
    events: [
      // --- Reward Challenge "Heroes End": a SEPARATE challenge from
      // immunity, same as episode 7, so both score. Ten players split into
      // two teams of five by schoolyard pick; Mike's Purple team beat
      // Sharonda's team to the slingshot targets and took a helicopter
      // tour of Fiji plus a fried chicken picnic. Lewis scores the reward
      // even though he did not survive the episode. ---
      { player: "devin", type: "individual_reward" },
      { player: "eric", type: "individual_reward" },
      { player: "lewis", type: "individual_reward" },
      { player: "mike", type: "individual_reward" },
      { player: "thienan", type: "individual_reward" },

      // --- Immunity Challenge "Invertigo": Carter outlasted Lewis
      // head-to-head on the suspended ramp after more than half an hour
      // for his first individual immunity. ---
      { player: "carter", type: "individual_immunity" },

      // --- Idols & Advantages: nothing scored. Maggie worked out that
      // Jelly's episode-8 idol came from the old Toka beach, so a new one
      // should be planted there, and the tribe tore the island apart. No
      // real idol was found. Devin built a FAKE idol out of the paper from
      // Jelly's spent idol and steered Maggie straight past the plant; she
      // refused to pick it up. Fake idols do not score, matching the
      // episode-5 precedent for Lewis's "Blood Ring Idol" bluff. ---

      // --- Tribal Council: no vote was held. Jeff offered the
      // Million-Dollar Coin Flip -- call the coin right and you double the
      // prize pot, take safety and receive an idol; call it wrong and you
      // are out on the spot. Lewis, Cristian, Devin and Eric all
      // volunteered, Lewis took it, called fire, and the coin came up
      // water. He was eliminated without a single ballot being cast and
      // the extra million rolls over to Survivor 52. ---

      // --- Survive Tribal Council (the 9 who attended and stayed).
      // League ruling, confirmed with the commissioner before scoring:
      // survive_tribal is credited for a no-vote Tribal, on the
      // attendees-minus-the-boot pattern used since episode 1, even though
      // nobody was ever at risk of a vote. ---
      { player: "carter", type: "survive_tribal" },
      { player: "cristian", type: "survive_tribal" },
      { player: "devin", type: "survive_tribal" },
      { player: "eric", type: "survive_tribal" },
      { player: "jelly", type: "survive_tribal" },
      { player: "maggie", type: "survive_tribal" },
      { player: "mike", type: "survive_tribal" },
      { player: "sharonda", type: "survive_tribal" },
      { player: "thienan", type: "survive_tribal" },

      // --- No Correct Vote this episode: nobody voted, so nobody can have
      // voted correctly. ---

      // --- No Zero Votes Received either. League ruling, also confirmed
      // with the commissioner: a Tribal where zero ballots exist does not
      // hand every survivor the point, because the category tracks
      // avoiding votes aimed at you rather than the absence of voting.
      // This is the one place episode 9 departs from reading the rule
      // literally. ---

      // --- Eliminated (Lewis, no vote). Third league ruling: the
      // coin-flip elimination is scored as voted_out for the standard -3,
      // even though the wiki lists him as "Eliminated" rather than 11th
      // Voted Out and no vote occurred. Nothing in the schema covers a
      // wagered elimination -- medevac and quit both misdescribe it -- and
      // leaving it unscored would mean a roster loses a player for free.
      // He is the 3rd jury member. ---
      { player: "lewis", type: "voted_out" },

      // --- Survive Episode (all 9 remaining players) ---
      { player: "carter", type: "survive_episode" },
      { player: "cristian", type: "survive_episode" },
      { player: "devin", type: "survive_episode" },
      { player: "eric", type: "survive_episode" },
      { player: "jelly", type: "survive_episode" },
      { player: "maggie", type: "survive_episode" },
      { player: "mike", type: "survive_episode" },
      { player: "sharonda", type: "survive_episode" },
      { player: "thienan", type: "survive_episode" },
    ],
  },
  {
    episode: 10,
    title: "Sorting Hogs",
    airDate: "2026-11-25",
    events: [
      // --- Double Tribal Council episode (Days 18 and 19): the final nine
      // went to Tribal twice with the same pool of players, so each Tribal
      // is scored on its own, following the episode-5 precedent for two
      // Tribals in one episode. A player can therefore bank survive_tribal
      // twice, and Carter banks a full Tribal's worth of points on Day 18
      // before going home on Day 19. ---

      // --- Day 18 Combined Reward/Immunity Challenge "Track Sabbath"
      // (balance a ball on two ropes along a narrowing beam, last person
      // standing): one challenge, not two, so Mike scores
      // individual_immunity only and no separate individual_reward for the
      // PB&J, chips, lemonade and brownies -- same ruling as episodes 3-5
      // and 8. Mike shared the meal with Cristian, Maggie and Sharonda;
      // invited guests are not winners, so they score nothing, matching
      // the episode-8 treatment of Jelly and Kristin. ---
      { player: "mike", type: "individual_immunity" },

      // --- Day 19 Immunity Challenge "Game is Afoot" (feet only: unwind a
      // rope, stack blocks in a circle, plant the flag): immunity only,
      // with no reward attached, so this one is a clean
      // individual_immunity for Cristian. ---
      { player: "cristian", type: "individual_immunity" },

      // --- Idols & Advantages: nothing scored, at either Tribal. The only
      // idol in play all episode was Devin's fake -- the one he planted
      // and "found" with Maggie on Day 17 -- and she had already worked
      // out it was a plant, so the bluff died without a vote behind it.
      // Fake idols do not score (episode-5 and episode-9 precedent).
      // Carter still held the real idol Rob handed him on his way out in
      // episode 3 and went home with it unplayed; it was never a new find
      // and never played, so there is nothing to log. No Shots in the Dark
      // were played at either Tribal. ---

      // --- Day 18 Tribal Council (Tribal Council 11): Survive Tribal,
      // all 9 attendees minus Maggie. Sharonda ran the swing, telling Mike
      // that Maggie was coming for him and telling Cristian that Maggie
      // was coming for her, which peeled Carter and Cristian off the plan
      // they had just made to vote Devin. ---
      { player: "carter", type: "survive_tribal" },
      { player: "cristian", type: "survive_tribal" },
      { player: "devin", type: "survive_tribal" },
      { player: "eric", type: "survive_tribal" },
      { player: "jelly", type: "survive_tribal" },
      { player: "mike", type: "survive_tribal" },
      { player: "sharonda", type: "survive_tribal" },
      { player: "thienan", type: "survive_tribal" },

      // --- Day 18 Correct Vote: Maggie 7-1-1. Carter, Cristian, Devin,
      // Eric, Jelly, Mike and Sharonda wrote Maggie; Thien An was left out
      // of the plan and wrote Devin; Maggie wrote Jelly. ---
      { player: "carter", type: "correct_vote" },
      { player: "cristian", type: "correct_vote" },
      { player: "devin", type: "correct_vote" },
      { player: "eric", type: "correct_vote" },
      { player: "jelly", type: "correct_vote" },
      { player: "mike", type: "correct_vote" },
      { player: "sharonda", type: "correct_vote" },

      // --- Day 18 Zero Votes Received: everyone at that Tribal except
      // Maggie (7), Devin (1, from Thien An) and Jelly (1, from Maggie). ---
      { player: "carter", type: "zero_votes_received" },
      { player: "cristian", type: "zero_votes_received" },
      { player: "eric", type: "zero_votes_received" },
      { player: "mike", type: "zero_votes_received" },
      { player: "sharonda", type: "zero_votes_received" },
      { player: "thienan", type: "zero_votes_received" },

      // --- Day 19 Tribal Council (Tribal Council 12): Survive Tribal, all
      // 8 attendees minus Carter. The majority moved on Carter
      // specifically to get him out before he could play the idol he was
      // still carrying. ---
      { player: "cristian", type: "survive_tribal" },
      { player: "devin", type: "survive_tribal" },
      { player: "eric", type: "survive_tribal" },
      { player: "jelly", type: "survive_tribal" },
      { player: "mike", type: "survive_tribal" },
      { player: "sharonda", type: "survive_tribal" },
      { player: "thienan", type: "survive_tribal" },

      // --- Day 19 Correct Vote: Carter 5-2-1. Devin, Eric, Jelly, Mike
      // and Sharonda wrote Carter; Carter and Cristian wrote Thien An;
      // Thien An wrote Mike. Cristian wins immunity and still misses the
      // vote. ---
      { player: "devin", type: "correct_vote" },
      { player: "eric", type: "correct_vote" },
      { player: "jelly", type: "correct_vote" },
      { player: "mike", type: "correct_vote" },
      { player: "sharonda", type: "correct_vote" },

      // --- Day 19 Zero Votes Received: everyone at that Tribal except
      // Carter (5), Thien An (2) and Mike (1). Sharonda is now the only
      // player left who has never received a vote all season. ---
      { player: "cristian", type: "zero_votes_received" },
      { player: "devin", type: "zero_votes_received" },
      { player: "eric", type: "zero_votes_received" },
      { player: "jelly", type: "zero_votes_received" },
      { player: "sharonda", type: "zero_votes_received" },

      // --- Voted Out: Maggie (7-1-1, Day 18, 4th jury member) and Carter
      // (5-2-1, Day 19, 5th jury member). ---
      { player: "maggie", type: "voted_out" },
      { player: "carter", type: "voted_out" },

      // --- Survive Episode (all 7 remaining players) ---
      { player: "cristian", type: "survive_episode" },
      { player: "devin", type: "survive_episode" },
      { player: "eric", type: "survive_episode" },
      { player: "jelly", type: "survive_episode" },
      { player: "mike", type: "survive_episode" },
      { player: "sharonda", type: "survive_episode" },
      { player: "thienan", type: "survive_episode" },
    ],
  },
  {
    episode: 11,
    title: "My Fangs Feel a Little Sharp Today",
    airDate: "2026-12-02",
    events: [
      // --- Day 20 Journey: a painted-nut draw sent Sharonda out alone by
      // boat to finish the job Lewis started at the marooning -- chopping
      // through the mast he failed to fell in episode 1. She got through
      // it despite never having swung an axe, which won the tribe six
      // days of rice (no category, same as Maggie's ep-5 pastries and the
      // ep-6 summit feast) plus the season's first Safety Without Choice.
      // League ruling: this is scored as journey_win AND find_advantage.
      // Episodes 3, 5 and 8 all logged journey advantages as
      // find_advantage with no journey_win, but each of those was a draw,
      // a wager or a plain find -- episode 11 is the first journey with an
      // actual task to complete and win, so the challenge itself scores
      // too. ---
      { player: "sharonda", type: "journey_win" },
      { player: "sharonda", type: "find_advantage" },

      // --- Day 21 Combined Reward/Immunity Challenge "DDD" (spin inside a
      // metal frame to wind in a buoy, spin again, carry letter blocks
      // over a balance beam, solve the word puzzle): one challenge, not
      // two, so Sharonda scores individual_immunity only and no separate
      // individual_reward for the hamburgers, fries and soft drinks --
      // same ruling as episodes 3-5, 8 and 10. She shared the meal with
      // Devin and Jelly, and invited guests are not winners, so they
      // score nothing (episode-8 and episode-10 precedent). Eric took the
      // snub badly and it pushed him into a defensive Tribal. ---
      { player: "sharonda", type: "individual_immunity" },

      // --- Idols & Advantages: no new finds, and no
      // use_advantage_successfully for either advantage played.
      //
      // Sharonda played her Safety Without Choice on Devin, pulling him
      // out of Tribal before the vote -- safe, but with no ballot and no
      // view of the blindside ("he's already in the dark about the vote
      // anyway"). League ruling: not scored as used successfully. The
      // episode-5 test is whether the advantage changed the outcome, and
      // this one did not -- Cristian leaves 4-2 with Devin gone and 4-3
      // with him there. It is distinguished from episode 8 (Eric's extra
      // vote never cast) only in that this one was actually played.
      //
      // Cristian handed his episode-8 journey Extra Vote to Jelly to keep
      // it out of reach of a Knowledge Is Power he suspected was in play.
      // A transfer is not a new find and has no matching category, same as
      // Rob's ep-3 idol handoff and Maggie's ep-5 extra-vote handoff.
      // Jelly played it and split her two ballots between Cristian and
      // Thien An; the second one landed on a non-boot and changed nothing,
      // so it fails the same decisiveness test.
      //
      // Cristian was still carrying the real idol Carter passed him on his
      // way out in episode 10 -- also a transfer, never a find -- and went
      // home with it in his pocket, unplayed, for the second straight
      // episode that an idol left the game that way. ---

      // --- Survive Tribal Council (Tribal Council 13): all 7 attendees
      // minus Cristian. Devin is credited even though Sharonda's advantage
      // marched him out before a single vote was read -- he attended and
      // he survived, which is the attendees-minus-the-boot pattern used
      // since episode 1 and extended to a no-vote Tribal in episode 9. ---
      { player: "devin", type: "survive_tribal" },
      { player: "eric", type: "survive_tribal" },
      { player: "jelly", type: "survive_tribal" },
      { player: "mike", type: "survive_tribal" },
      { player: "sharonda", type: "survive_tribal" },
      { player: "thienan", type: "survive_tribal" },

      // --- Correct Vote: Cristian 4-2. Jelly, Mike, Sharonda and Thien An
      // wrote Cristian; Cristian wrote Thien An, as did Jelly's extra
      // ballot. Jelly gets one correct_vote, not two, for voting twice --
      // one per Tribal, the ep-5 and ep-8 treatment. Devin cast no vote
      // (removed by the Safety Without Choice) and Eric cast none either
      // (playing a Shot in the Dark forfeits your vote), so neither can
      // score here. ---
      { player: "jelly", type: "correct_vote" },
      { player: "mike", type: "correct_vote" },
      { player: "sharonda", type: "correct_vote" },
      { player: "thienan", type: "correct_vote" },

      // --- Zero Votes Received at Tribal: everyone except Cristian (4) and
      // Thien An (2). Eric qualifies -- he burned his vote on a Shot in
      // the Dark that read "Not Safe", and then nobody wrote his name
      // anyway, so the die he was spooked into playing cost him a ballot
      // and bought him nothing. Sharonda still has not taken a single vote
      // all season. ---
      { player: "devin", type: "zero_votes_received" },
      { player: "eric", type: "zero_votes_received" },
      { player: "jelly", type: "zero_votes_received" },
      { player: "mike", type: "zero_votes_received" },
      { player: "sharonda", type: "zero_votes_received" },

      // --- Voted Out: Cristian (4-2, Day 21, 6th jury member). Devin had
      // started the week pushing to cut Cristian loose to build his own
      // resume, and Sharonda ran it through instead -- then used her
      // advantage to make sure Devin was not in the room for it. Eric's
      // Shot in the Dark drew "Not Safe"; no category exists for a SitD
      // play, so it is not scored (ep-6 and ep-8 precedent). Cristian
      // remains undrafted, so the -3 lands on no roster. ---
      { player: "cristian", type: "voted_out" },

      // --- Survive Episode (all 6 remaining players) ---
      { player: "devin", type: "survive_episode" },
      { player: "eric", type: "survive_episode" },
      { player: "jelly", type: "survive_episode" },
      { player: "mike", type: "survive_episode" },
      { player: "sharonda", type: "survive_episode" },
      { player: "thienan", type: "survive_episode" },
    ],
  },
  {
    episode: 12,
    title: "My Time Is Up",
    airDate: "2026-12-09",
    events: [
      // --- Day 22 Reward Challenge "Attachment Issues" (all six roped to
      // one line, leap into the ocean and haul through a series of
      // obstacles; first to finish wins): a SEPARATE challenge from
      // immunity this week, same as episodes 7 and 9, so both score. Jelly
      // got there first and won the loved-ones visit -- Mexican food with
      // her father John on his birthday. She took Mike and Sharonda, and
      // invited guests are not winners, so they score nothing here
      // (episode-8, -10 and -11 precedent; distinguished from episode 9,
      // where the winning *team* of five all scored because the team
      // itself won). Devin begged to be taken so he could see his mother,
      // was left behind, and spent the rest of the episode on it. ---
      { player: "jelly", type: "individual_reward" },

      // --- Day 23 Immunity Challenge "Stacked Up" (balance on a wobbly
      // beam, stack balls on a stand with a long pole, top it with the
      // celebratory whale): Mike beat Thien An to the whale on his 33rd
      // birthday for his third individual immunity of the season, after
      // episodes 7 and 10. Thien An's last ball would not seat, and losing
      // that race is what put her on the block. ---
      { player: "mike", type: "individual_immunity" },

      // --- Idols & Advantages: nothing found and nothing played, the
      // first clean week on that front since episode 9. Every idol and
      // advantage in the season is accounted for and out of the game --
      // Cristian carried the last real idol out in his pocket in episode
      // 11 without playing it. ---

      // --- Survive Tribal Council (Tribal Council 14, Tovuto): all 6
      // attendees minus Thien An. Mike counts despite wearing the
      // necklace -- attended and survived, the episode-7 treatment. ---
      { player: "devin", type: "survive_tribal" },
      { player: "eric", type: "survive_tribal" },
      { player: "jelly", type: "survive_tribal" },
      { player: "mike", type: "survive_tribal" },
      { player: "sharonda", type: "survive_tribal" },

      // --- Correct Vote: Thien An 4-2. Eric, Jelly, Mike and Sharonda
      // wrote Thien An; Devin and Thien An wrote Eric. The plan going in
      // was Eric, and Devin blew it up himself -- a mid-Tribal tirade that
      // laid out his and Jelly's whole game in front of everyone sent
      // Jelly and Sharonda into a side conversation where they dropped the
      // promise they had made him and moved the vote to Thien An. Devin
      // stuck with Eric and missed. ---
      { player: "eric", type: "correct_vote" },
      { player: "jelly", type: "correct_vote" },
      { player: "mike", type: "correct_vote" },
      { player: "sharonda", type: "correct_vote" },

      // --- Zero Votes Received at Tribal: everyone except Thien An (4)
      // and Eric (2). Eric is the rare player to take votes, cast a
      // correct vote and survive in the same Tribal -- he was the target
      // until the side deal moved, and he still wrote the right name.
      // Sharonda finishes the pre-finale run without a single vote against
      // her all season. ---
      { player: "devin", type: "zero_votes_received" },
      { player: "jelly", type: "zero_votes_received" },
      { player: "mike", type: "zero_votes_received" },
      { player: "sharonda", type: "zero_votes_received" },

      // --- Voted Out: Thien An (4-2, Day 23, 6th place, 7th jury member).
      // No Shot in the Dark was played this week -- she never played hers
      // all season and leaves with it unused. The -3 lands on Mikayla, who
      // now has only Devin left standing. ---
      { player: "thienan", type: "voted_out" },

      // --- Survive Episode (final 5) ---
      { player: "devin", type: "survive_episode" },
      { player: "eric", type: "survive_episode" },
      { player: "jelly", type: "survive_episode" },
      { player: "mike", type: "survive_episode" },
      { player: "sharonda", type: "survive_episode" },
    ],
  },
  {
    episode: 13,
    title: "Heavy Is the Head That Wears the Crown",
    airDate: "2026-12-16",
    events: [
      // --- Finale, Days 24-26. Final 5: Devin, Eric, Jelly, Mike,
      // Sharonda. Two Tribals and a Final Tribal Council, each scored on
      // its own, following the s50 finale and the episode-5 and -10
      // precedent for multiple Tribals in one episode. ---

      // === FINAL 5 ===

      // --- Day 24 Combined Reward/Immunity Challenge (start perched on a
      // high pole, bucket water down a chute to release a key, swim it
      // back, then run two balls along a winding snake track): one
      // challenge, so Sharonda scores individual_immunity only and no
      // separate individual_reward for the steak, potatoes, wine and
      // cheesecake -- the standing ruling from episodes 3-5, 8, 10 and 11.
      // She took Jelly on the reward; invited guests are not winners and
      // score nothing (episodes 8, 10, 11 and 12). ---
      { player: "sharonda", type: "individual_immunity" },

      // --- Tribal Council 15 (Day 24), Mike 4-1: Devin, Eric, Jelly and
      // Sharonda wrote Mike; Mike wrote Eric. With Sharonda immune and
      // Mike's three immunity wins and helicopter ride on the resume, the
      // other four moved on him as the last real threat left. Mike saw it
      // coming and fired at Eric. ---
      { player: "devin", type: "survive_tribal" },
      { player: "eric", type: "survive_tribal" },
      { player: "jelly", type: "survive_tribal" },
      { player: "sharonda", type: "survive_tribal" },

      { player: "devin", type: "correct_vote" },
      { player: "eric", type: "correct_vote" },
      { player: "jelly", type: "correct_vote" },
      { player: "sharonda", type: "correct_vote" },

      // Eric took Mike's lone vote, so he is the only survivor of this
      // Tribal who misses zero_votes_received -- the second straight week
      // he has absorbed votes and still voted correctly.
      { player: "devin", type: "zero_votes_received" },
      { player: "jelly", type: "zero_votes_received" },
      { player: "sharonda", type: "zero_votes_received" },

      // Mike: 5th place, 8th jury member.
      { player: "mike", type: "voted_out" },

      // === FINAL 4 ===

      // --- Day 25 Final Immunity Challenge (smash a crate for a key,
      // free a machete, chop a rope, build a ladder from rope rungs, then
      // solve the whale puzzle at the top): no reward attached, so Eric's
      // win is a clean individual_immunity -- the same distinction drawn
      // for Cristian's second-night win in episode 10. It is Eric's first
      // and only individual immunity of the season, and it bought him the
      // decision the episode title comes from. ---
      { player: "eric", type: "individual_immunity" },

      // --- Tribal Council 16 (Day 25): no vote. Eric took Sharonda
      // straight to the Final Three and sent Devin and Jelly to
      // fire-making -- the first fire-making in the show's history where
      // both players burned through their supplies and had to start over,
      // after more than an hour with both fires out. Devin won it.
      //
      // survive_tribal goes to the three who walked out, the
      // attendees-minus-the-boot pattern held to since episode 1 and
      // applied to no-vote Tribals in episodes 9 and 11. No correct_vote
      // or zero_votes_received, because no ballots were cast. ---
      { player: "devin", type: "survive_tribal" },
      { player: "eric", type: "survive_tribal" },
      { player: "sharonda", type: "survive_tribal" },

      // Jelly: 4th place, 9th jury member. Losing fire-making is scored as
      // voted_out, the only category that fits an elimination at Tribal,
      // exactly as Rizo's s50 fire-making loss was scored. There is no
      // separate category for it and none was invented.
      { player: "jelly", type: "voted_out" },

      // === FINAL TRIBAL COUNCIL ===

      // --- Tribal Council 17: Devin, Eric and Sharonda face a nine-person
      // jury. ---
      { player: "devin", type: "reach_ftc" },
      { player: "eric", type: "reach_ftc" },
      { player: "sharonda", type: "reach_ftc" },

      // --- Jury Vote, Sharonda 9-0-0. All nine jurors -- Carter,
      // Cristian, Jelly, Kilby, Kristin, Lewis, Maggie, Mike and Thien An
      // -- wrote Sharonda. Devin and Eric received none, and are tied as
      // runners-up at 2nd. One jury_vote event per ballot received, the
      // s50 treatment. ---
      { player: "sharonda", type: "jury_vote" },
      { player: "sharonda", type: "jury_vote" },
      { player: "sharonda", type: "jury_vote" },
      { player: "sharonda", type: "jury_vote" },
      { player: "sharonda", type: "jury_vote" },
      { player: "sharonda", type: "jury_vote" },
      { player: "sharonda", type: "jury_vote" },
      { player: "sharonda", type: "jury_vote" },
      { player: "sharonda", type: "jury_vote" },

      // --- Sole Survivor: Sharonda Cox. She finished the season without a
      // single vote cast against her and swept the jury -- the third
      // Perfect Game in the show's history after J.T. Thomas (Tocantins)
      // and John Cochran (Caramoan), and the first by a woman or a person
      // of color. ---
      { player: "sharonda", type: "sole_survivor" },

      // --- Survive Episode (final 3, runners-up included, per s50) ---
      { player: "devin", type: "survive_episode" },
      { player: "eric", type: "survive_episode" },
      { player: "sharonda", type: "survive_episode" },
    ],
  },
];
