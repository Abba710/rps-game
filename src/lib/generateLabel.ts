function genName(): string {
  const onsets: string[] = [
    "b",
    "d",
    "g",
    "k",
    "m",
    "r",
    "s",
    "v",
    "z",
    "c",
    "dr",
    "vh",
    "rh",
    "gh",
    "kr",
    "gr",
    "th",
    "sy",
    "ty",
  ];

  const nuclei: string[] = ["a", "e", "o", "ae", "io", "ia", "a", "e"];

  const codas: string[] = [
    "on",
    "ax",
    "ar",
    "or",
    "al",
    "es",
    "gon",
    "gar",
    "rax",
    "rion",
    "thor",
    "xes",
  ];

  const pick = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

  return (
    pick(onsets) +
    pick(nuclei) +
    pick(onsets) +
    pick(nuclei) +
    pick(codas)
  ).replace(/^./, (c) => c.toUpperCase());
}

const pick = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

const RULES: (() => string)[] = [() => genName()];

export function generateEpicLabel(): string {
  return pick(RULES)();
}
