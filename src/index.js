import { buildTraitBundle } from "./utils/traitMixer.js";
import { profiles } from "./config/profiles.js";

/**
 * Build a simple pulse descriptor that mixes deterministic metadata with mild randomness.
 */
export function buildSpectraPulse(profile = "twilight") {
  const preset = profiles[profile] ?? profiles.twilight;
  const variance = Math.round(Math.random() * 7 + 2);
  const traitChain = buildTraitBundle(profile);

  return {
    profile,
    mood: preset.mood,
    depth: preset.depth,
    pulseCount: variance,
    traitChain,
    description: `Stage ${profile} opens with ${preset.base} and settles in ${preset.depth}.`
  };
}

export default buildSpectraPulse;
