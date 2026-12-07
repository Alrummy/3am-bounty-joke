const fs = require('fs');
const path = require('path');

// The joke: the agent's bounty money goes straight into compute that guarantees the next loss.
const text = 'At 3am my agent finally won a bounty, then spent the $2 prize renting the GPU that will lose the next one.';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), text + '\n');
