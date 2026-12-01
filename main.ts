// Pitch the 1 kg High-Protein Pizza — make.fun entry.
// Writes one pitch (1-600 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Protein math in the pitch: 250g bread flour (~31g) + 40g vital wheat
// gluten (~30g) + 160g Greek yogurt (~16g) + 120g cottage cheese (~13g)
// + 160g mozzarella (~35g) + 120g chicken (~37g) + 30g parmesan (~11g)
// + passata (~2g) = ~175g across exactly 1000g of ingredients.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 600; // competition gate: entry.txt must be 1-600 chars

const ENTRY =
  "You are not eating another dry chicken breast tonight. Press 250g bread flour, 40g vital wheat gluten and 160g Greek yogurt into an oiled sheet pan. Blend 120g cottage cheese into 120g passata until it vanishes into a creamy sauce. Scatter 160g mozzarella, 120g chicken and 30g parmesan; bake at 250°C for 12 minutes until edges blister and crackle and the cheese pulls in long sheets. A full kilo near 175g of protein: one quarter is dinner, two slices out-protein the chicken breast you just escaped, for less per gram of protein than a shake. Eat it off the tray, while it crackles.";

const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > MAX_CHARS) {
  throw new Error(`entry length ${charCount} outside gate 1-${MAX_CHARS}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${charCount} chars)`);
