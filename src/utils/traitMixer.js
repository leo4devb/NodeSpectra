const traitCatalog = {
  twilight: ["glimmer", "hushed", "luminous", "bloom"],
  ember: ["smolder", "glow", "sigil", "embered"],
  default: ["flicker", "halo", "ripple", "pulse"]
};

function choose(words) {
  const idx = Math.floor(Math.random() * words.length);
  return words[idx];
}

export function buildTraitBundle(profile) {
  const pool = traitCatalog[profile] ?? traitCatalog.default;
  const first = choose(pool);
  const second = choose(pool.filter((word) => word !== first));

  return `${first} → ${second}`;
}
