import { mkdirSync, writeFileSync } from "node:fs";

const PART_A = "That glass watched me shred the curtains,";
const PART_B = " so I silenced the only witness before it could talk.";
const LINE = PART_A + PART_B;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
