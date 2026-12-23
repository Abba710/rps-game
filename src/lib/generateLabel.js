function genName() {
  const onsets = [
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
  const nuclei = ["a", "e", "o", "ae", "io", "ia", "a", "e"];
  const codas = [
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
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  return (
    pick(onsets) +
    pick(nuclei) +
    pick(onsets) +
    pick(nuclei) +
    pick(codas)
  ).replace(/^./, (c) => c.toUpperCase());
}

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const RULES = [() => `${genName()}`];

export function generateEpicLabel() {
  return pick(RULES)();
}
