#!/usr/bin/env node
import { Command } from "commander";
import buildSpectraPulse from "./index.js";
import { describePulse } from "./formatters/description.js";

const program = new Command();

program
  .name("spectra-pulse")
  .description("Generate a descriptive spectrum pulse story for future sketching.")
  .option("-p, --profile <name>", "choose a preset profile", "twilight")
  .option("-d, --detailed", "add short trait notes")
  .action((opts) => {
    const pulse = buildSpectraPulse(opts.profile);
    console.log(describePulse(pulse));

    if (opts.detailed) {
      console.log(`Additional context → ${pulse.traitChain} and ${pulse.pulseCount} beats.`);
    }
  });

program.parse();
