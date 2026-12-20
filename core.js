"use strict";
function plan(subjects, goal) {
  const lines = subjects.trim().split(/\n/);
  if (lines.length > 100) throw Error("Enter at most 100 subjects.");
  return lines.map((line, i) => {
    const [name, ...fields] = line.split(",").map((s) => s.trim());
    const [present, held, left] = fields.map(Number);
    if (
      !name ||
      fields.length !== 3 ||
      fields.some((x) => !/^\d{1,5}$/.test(x)) ||
      present > held ||
      held + left === 0
    )
      throw Error(
        "Check line " +
          (i + 1) +
          ". Use a subject and three counts, with attended ≤ held.",
      );
    const need = Math.max(0, Math.ceil((goal * (held + left)) / 100) - present);
    const deficit = goal * held - 100 * present;
    const recover =
      held === 0
        ? 1
        : deficit <= 0
          ? 0
          : goal === 100
            ? Infinity
            : Math.ceil(deficit / (100 - goal));
    return {
      name,
      current: held ? (100 * present) / held : null,
      need,
      recover,
      canMiss: left - need,
      best: (100 * (present + left)) / (held + left),
      left,
    };
  });
}
if (typeof module !== "undefined") module.exports = { plan };
