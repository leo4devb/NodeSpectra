#!/usr/bin/env node
import { Command } from "commander";
import buildSpectraPulse from "./index.js";

const program = new Command();

program
  .name("spectra-pulse")
  .description("Generate a descriptive spectrum pulse story for future sketching.")
  .option("-p, --profile <name>", "choose a preset profile", "twilight")
  .option("-d, --detailed", "add short trait notes")
  .action((opts) => {
    const pulse = buildSpectraPulse(opts.profile);
    console.log(`Pocket pulse for ${pulse.profile}:\n${pulse.description}`);

    if (opts.detailed) {
      console.log(`Depth: ${pulse.depth}, Mood: ${pulse.mood}, Counts: ${pulse.pulseCount}`);
    }
  });

program.parse();
