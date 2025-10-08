export const groupChangelogEdits = edits => {
    edits.sort((a, b) => a.component.localeCompare(b.component));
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