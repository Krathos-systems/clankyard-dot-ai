const COLOURS = ["#7fb2f0", "#a99bf5", "#d79af0", "#f29ac4", "#6fd0dc", "#d8c9a8", "#9db4c8", "#c3b0a0"];

/** The pixel robot of a name. Must stay equal to `figure` in relay/src/ui.rs of ClankYard, so a robot here is the one in the app. */
export function figure(name: string): { cells: string; colour: string } {
  let hash = 2_166_136_261;
  for (const byte of new TextEncoder().encode(name)) hash = Math.imul(hash ^ byte, 16_777_619);
  hash = Math.imul(hash ^ (hash >>> 15), 2_246_822_507);
  let cells = "";
  for (let i = 0; i < 25; i++) {
    const x = i % 5;
    const y = Math.floor(i / 5);
    if (x === 2 || (hash >>> (y * 2 + Math.min(x, 4 - x))) & 1) cells += `M${x} ${y}h1v1h-1z`;
  }
  return { cells, colour: COLOURS[hash >>> 29] };
}
