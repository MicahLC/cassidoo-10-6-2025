
const edits = [
  { timestamp: "2025-10-06T08:00:00Z", component: "Header" },
  { timestamp: "2025-10-06T08:01:00Z", component: "Header" },
  { timestamp: "2025-10-06T08:02:00Z", component: "Header" },
  { timestamp: "2025-10-06T08:04:00Z", component: "Header" },
  { timestamp: "2025-10-06T08:05:00Z", component: "Header" },
  { timestamp: "2025-10-06T08:15:00Z", component: "Header" },
  { timestamp: "2025-10-06T08:20:00Z", component: "Header" },
  { timestamp: "2025-10-06T08:07:00Z", component: "Footer" },
  { timestamp: "2025-10-06T08:15:00Z", component: "Footer" },
  { timestamp: "2025-10-06T08:24:59.999Z", component: "Header" },
  { timestamp: "2025-10-06T08:25:00Z", component: "Header" },
];

var groupChangelogEdits = edits => {
    return edits.reduce(
        (accumulator, currentValue) => {
            const { timestamp, component } = currentValue;
            const lastEntry = accumulator.findLast(e => e.component === component);
            let needNewEntry = !lastEntry;
            if (lastEntry) {
                const previousStart = new Date(lastEntry.start);
                const newTime = new Date(timestamp);
                if (newTime - previousStart < 10*60*1000) { // 10 minutes worth of milliseconds
                    lastEntry.end = timestamp;
                } else {
                    needNewEntry = true;
                }
            }
            if (needNewEntry) {
                accumulator.push({ component, start: timestamp, end: timestamp});
            }
            return accumulator;
        },
        []
    );
}

const results = groupChangelogEdits(edits);
console.log(results);

console.log(groupChangelogEdits([]));