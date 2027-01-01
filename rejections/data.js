// 1,000 Rejection Challenge log
// Add one entry per ask. Outcome is "No", "Ghosted", "Pending", or "Yes".
// "No" and "Ghosted" both count toward the 1,000 goal (log a ghost after
// ~2 weeks or one unanswered follow-up); "Yes" entries are surprise wins.
// "Pending" means still waiting on an answer — it counts as an ask only,
// and gets updated to another outcome once the answer comes in. A pending
// ask with no update after GHOST_AFTER_DAYS is shown as "Ghosted" automatically,
// or, if it has "waitUntilISO" (for asks with a known longer wait), the day after that date.
//
// Example:
// {
//   id: 1,
//   date: "Oct 19, 2026",
//   dateISO: "2026-10-19",
//   ask: "Asked a coffee shop for a free refill on a large latte",
//   category: "Everyday",
//   outcome: "No",
//   note: "Polite no, but they offered a discount next time"
// },

const GOAL = 1000;
const CHALLENGE_START = "2027-01-01";

const REJECTIONS = [
  {
    id: 1,
    date: "Jan 1, 2027",
    dateISO: "2027-01-01",
    ask: "Emailed Metrolinx to ask for a complimentary lanyard to be mailed to me",
    category: "Everyday",
    outcome: "Pending",
    waitUntilISO: "2027-01-29",
    note: "My first ask of 2027. An automatic reply came back the same day saying they mail them out within Ontario, and to expect the envelope in 3 to 4 weeks — around Jan 22 to 29."
  },
];

// Auto-ghost: pending asks older than GHOST_AFTER_DAYS count as ghosted
const GHOST_AFTER_DAYS = 14;
(function () {
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  REJECTIONS.forEach(r => {
    const age = (today - Date.parse(r.dateISO + 'T00:00:00Z')) / 86400000;
    const expired = r.waitUntilISO
      ? today > Date.parse(r.waitUntilISO + 'T00:00:00Z')
      : age >= GHOST_AFTER_DAYS;
    if (r.outcome === 'Pending' && expired) {
      r.outcome = 'Ghosted';
      r.autoGhosted = true;
    }
  });
})();
