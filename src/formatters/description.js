export function describePulse(pulse) {
  return [
    `Pulse profile: ${pulse.profile}`,
    `Mood: ${pulse.mood} · Depth: ${pulse.depth}`,
    `Trait chain: ${pulse.traitChain}`,
    `Counts: ${pulse.pulseCount}`,
    pulse.description
  ].join("\n");
}
