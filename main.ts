// Apakah semua air sama? — entrypoint.
// Writes a one-line Indonesian answer to whether all water is the
// same (at most 140 characters) to /output/entry.txt.
// Competition: u-coral-stork-91-apakah-semua-air-sama-09b3382a
// (make.fun, account @bangjacky). The line is assembled from
// beats below, so the answer and the punchline stay apart.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

// The answer, beat by beat: the verdict first, then three waters
// with three different fates, then the twist.
const PARTS = [
  "Tidak sama: air sumur gratis, air galon bayar, air mata asin",
  "— tapi air sebotol di bandara harganya lebih mahal dari bensin seliter.",
];
const LINE = PARTS.join(" ");

// The cap from the competition brief, enforced before anything is
// written, so an over-long edit fails loudly here instead of at
// the judge. The gate counts characters of UTF-8 text, so the byte
// length is checked too: a line of multibyte characters could pass
// on chars and still be the wrong size on the wire.
const CAP = 140;
if (LINE.length < 1 || LINE.length > CAP) {
  throw new Error(`entry is ${LINE.length} chars; cap is ${CAP}`);
}
if (Buffer.byteLength(LINE, "utf8") > CAP) {
  throw new Error(`entry is ${Buffer.byteLength(LINE, "utf8")} bytes; cap is ${CAP}`);
}

function main(): void {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${OUT}`);
}

main();
