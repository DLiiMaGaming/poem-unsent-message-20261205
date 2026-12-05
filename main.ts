// A Poem for the Last Message You Never Sent
// make.fun entry — writes ONE original poem to /output/entry.txt.
// No network, no extra files, no input read: the poem is the program's own text.

import { mkdirSync, writeFileSync } from "node:fs";

const POEM = `The draft is the only honest thing I ever wrote you.

At 2 a.m. the screen lit my face blue,
my thumb tracing your name by heart.
I miss you, I typed —
then watched the cursor blink,
a small heart beating in the dark,
too afraid to finish.

I never pressed send.
The words stayed in the drawer with the others,
apologies folded small as receipts,
growing older, unread, in the dark,
still warm from my hands.

Somewhere you sleep through the silence
I keep for you. No three dots rise
on your screen. No light wakes you.
Only this sentence, still standing
at the door of my phone,
knocking softly, forever,
in the language only the unsent speak.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", POEM, "utf8");
