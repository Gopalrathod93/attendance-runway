"use strict";
const form = document.querySelector("form"),
  view = document.querySelector("#view");
const warning = document.querySelector("#warning");
function esc(value) {
  return String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}
function fmt(x, digits = 3) {
  return Number(x.toFixed(digits)).toString();
}
function metrics(items) {
  return (
    "<dl>" +
    items
      .map(
        ([label, value]) =>
          `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`,
      )
      .join("") +
    "</dl>"
  );
}
function table(head, rows) {
  return (
    '<div class="scroll"><table><thead><tr>' +
    head.map((s) => "<th>" + esc(s) + "</th>").join("") +
    "</tr></thead><tbody>" +
    rows
      .map(
        (row) =>
          "<tr>" + row.map((s) => "<td>" + esc(s) + "</td>").join("") + "</tr>",
      )
      .join("") +
    "</tbody></table></div>"
  );
}
function save(name, data) {
  const url = URL.createObjectURL(
    new Blob([data], { type: "text/plain;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
let download = null;
function refresh() {
  const out = document.querySelector("#download");
  download = null;
  try {
    const inputs = {};
    for (const field of form.elements) {
      if (!field.name) continue;
      if (!field.validity.valid)
        throw Error(
          field.labels[0].firstChild.textContent.trim() +
            " — " +
            field.validationMessage,
        );
      inputs[field.name] =
        field.type === "number" ? field.valueAsNumber : field.value;
    }
    view.innerHTML = render(inputs);
    warning.textContent = "";
  } catch (error) {
    warning.textContent = error.message;
    view.replaceChildren();
  }
  out.hidden = !download;
  if (download)
    out.textContent = "Save " + download[0].split(".").pop().toUpperCase();
}
form.addEventListener("input", refresh);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  refresh();
});
form.addEventListener("reset", () => setTimeout(refresh, 0));
document.querySelector("#download").onclick = () => {
  if (download) save(...download);
};
document.querySelector("#print").onclick = () => window.print();

function render({ subjects, goal }) {
  const rows = plan(subjects, goal);
  const report = rows.map((r) => [
    r.name,
    r.current === null ? "New" : fmt(r.current, 2) + "%",
    r.canMiss < 0 ? "Unreachable" : r.need + " / " + r.left,
    Math.max(0, r.canMiss),
    Number.isFinite(r.recover) ? r.recover : "Never",
    fmt(r.best, 2) + "%",
  ]);
  const head = ["Subject", "Now", "Attend", "Can miss", "Recovery", "Best"];
  download = [
    "attendance.txt",
    [head, ...report].map((r) => r.join("\t")).join("\n"),
  ];
  return (
    metrics([
      ["Subjects", rows.length],
      [
        "Below target",
        rows.filter((r) => r.current !== null && r.current < goal).length,
      ],
      ["Unreachable", rows.filter((r) => r.canMiss < 0).length],
    ]) +
    "<p>Required attendance by the end of the term</p>" +
    table(head, report) +
    '<p class="note">Recovery counts consecutive classes, even beyond the remaining schedule. Best assumes full attendance from now.</p>' +
    rows
      .map(
        (r) =>
          `<div class="row"><strong>${esc(r.name)}</strong><span>${r.canMiss < 0 ? "Short by " + -r.canMiss + " class(es)" : r.need + " required"}</span></div><div class="bar"><i style="width:${Math.min(100, r.left ? (100 * r.need) / r.left : 0)}%"></i></div>`,
      )
      .join("")
  );
}
refresh();
