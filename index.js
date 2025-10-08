import { groupChangelogEdits } from "./group.js";

const edits = [
  { timestamp: "2025-10-06T08:00:00Z", component: "Header" },
  { timestamp: "2025-10-06T08:05:00Z", component: "Header" },
  { timestamp: "2025-10-06T08:20:00Z", component: "Header" },
  { timestamp: "2025-10-06T08:07:00Z", component: "Footer" },
  { timestamp: "2025-10-06T08:15:00Z", component: "Footer" },
];
console.log("Should match what Cassidy put in the newsletter", groupChangelogEdits(edits));

console.log("Should be an empty array:", groupChangelogEdits([]));

console.log("Should be a single entry with identical start and end", groupChangelogEdits([{ timestamp: "2025-10-06T08:00:00Z", component: "Header" }]));

const boundary = [
  { timestamp: "2025-10-06T08:00:00Z", component: "Header" },
  { timestamp: "2025-10-06T08:09:59.998Z", component: "Header" },
  { timestamp: "2025-10-06T08:09:59.999Z", component: "Header" },
  { timestamp: "2025-10-06T08:10:00Z", component: "Header" },
];
console.log("Should be two entries, where the second is 10 minutes after the first", groupChangelogEdits(boundary));