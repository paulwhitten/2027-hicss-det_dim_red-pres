// Copies the input file into the output folder once, then again on every change.
// Used by `npm run monitor` to keep reveal.js-master/ in sync with the root index.html.
const fs = require('fs');
const path = require('path');
const { program } = require('commander');

const options = program
   .version('0.0.2')
   .requiredOption('-i, --input <input_file>', 'input file')
   .requiredOption('-o, --output <output_location>', 'output folder')
   .parse(process.argv)
   .opts();

const outFile = path.join(options.output, path.basename(options.input));

function copy() {
   fs.copyFileSync(options.input, outFile);
   console.log('Copied', options.input, 'to', outFile);
}

copy();
fs.watchFile(options.input, { interval: 500 }, copy);
