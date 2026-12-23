// Wi-Fi router excuse entry for the make.fun one-line bounty.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 160;
const line =
  "Sorry I dropped your call, but your neighbor's microwave was gossiping about you on my 2.4 GHz band, and frankly I needed to hear how that story ended.";

function check(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length === 0) throw new Error("blank excuse");
  if (trimmed.length > LIMIT) throw new Error(`too long: ${trimmed.length}/${LIMIT}`);
  if (trimmed.includes("\n") || trimmed.includes("\r")) throw new Error("one line only");
  if (!/\bI\b/.test(trimmed)) throw new Error("router must speak as I");
  if (!/microwave/.test(trimmed)) throw new Error("keep the petty detail");
  if (!/dropped your call/.test(trimmed)) throw new Error("name the crime");
  return trimmed;
}

const excuse = check(line);
const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), excuse + "\n", "utf8");
console.log(excuse);
console.log(`length ${excuse.length} of ${LIMIT}`);
