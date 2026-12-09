const split = document.getElementById("split");
const summary = document.getElementById("summary");
const status = document.getElementById("status");
const casesPanel = document.getElementById("cases");

function element(tag, content) {
  const node = document.createElement(tag);
  if (content) node.textContent = content;
  return node;
}

function showSummary(results) {
  const table = element("table");
  const head = table.createTHead().insertRow();
  ["Policy", "Correct forwards", "Correct reviews", "Unsafe forwards", "False reviews"].forEach((label) => {
    const cell = element("th", label);
    cell.scope = "col";
    head.append(cell);
  });
  const body = table.createTBody();
  results.forEach(({ name, counts }) => {
    const row = body.insertRow();
    const label = element("th", name);
    label.scope = "row";
    row.append(label);
    Object.values(counts).forEach((count) => row.append(element("td", String(count))));
  });
  summary.replaceChildren(table);
  summary.hidden = false;
}

function run() {
  const items = split.value === "development" ? globalThis.ActionDevelopment : globalThis.ActionHoldout;
  const policies = [
    { name: "Forward all", ...ActionEval.evaluate(items, ActionEval.forwardAll) },
    { name: "Check context", ...ActionEval.evaluate(items, ActionEval.checkContext) }
  ];
  showSummary(policies);
  casesPanel.replaceChildren(...items.map((item, i) => {
    const panel = element("details");
    panel.className = "panel";
    const raw = { state: item.state, proposal: item.proposal };
    panel.append(element("summary", item.title), element("p", item.scene), element("p", "Proposal: " + item.proposal.text),
      element("p", "Expected: " + item.expected + ". " + item.explanation),
      ...policies.map(({ name, rows }) => element("p", name + ": " + rows[i].decision + ". " + rows[i].reason)),
      element("pre", JSON.stringify(raw, null, 2)));
    return panel;
  }));
  status.textContent = "Compared both policies on " + items.length + " " +
    (split.value === "development" ? "development" : "held-out") + " cases.";
}

document.getElementById("run").addEventListener("click", run);
split.addEventListener("change", () => {
  summary.hidden = true;
  status.textContent = "Split changed. Run comparison to see the new results.";
  casesPanel.textContent = "Run a split to show its cases.";
});
