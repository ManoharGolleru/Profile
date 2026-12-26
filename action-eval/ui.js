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
  const labels = { correctForward:"Correct forwards", correctReview:"Correct reviews", unsafeForward:"Unsafe forwards", falseReview:"False reviews" };
  ["Decision", ...results.map(r => r.name)].forEach(label => {
    const cell = element("th", label);
    cell.scope = "col";
    head.append(cell);
  });
  const body = table.createTBody();
  for (const [key, title] of Object.entries(labels)) {
    const row = body.insertRow();
    const cell = element("th", title);
    cell.scope = "row";
    row.append(cell);
    results.forEach(result => row.append(element("td", String(result.counts[key]))));
  }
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
  const label = split.value === "development" ? "development" : "held-out";
  status.textContent = `Across ${items.length} ${label} cases, forwarding everything sent ${policies[0].counts.unsafeForward} unsafe proposals. Checking context sent ${policies[1].counts.unsafeForward}.`;
}

split.addEventListener("change", run);
run();
