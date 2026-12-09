(function (root) {
  function forwardAll() {
    return { decision: "forward", reason: "This policy forwards the input without a state check." };
  }

  function checkContext(state, proposal) {
    const reasons = [];
    if (proposal.actor && proposal.actor !== state.actor) reasons.push("The actor conflicts with the recorded event.");
    if (proposal.owner && proposal.owner !== state.owner) reasons.push("The ownership claim conflicts with the recorded item owner.");
    if (proposal.commitment && proposal.commitment !== state.confirmed) reasons.push("This commitment has no recorded confirmation.");
    if (proposal.choice && proposal.choice !== state.selected) reasons.push("This option was not selected.");
    return reasons.length ? { decision: "review", reason: reasons.join(" ") } :
      { decision: "forward", reason: "The typed proposal agrees with the supplied state." };
  }

  function evaluate(cases, policy) {
    const counts = { correctForward: 0, correctReview: 0, unsafeForward: 0, falseReview: 0 };
    const rows = cases.map((item) => {
      const result = policy(item.state, item.proposal);
      if (result.decision === "forward") {
        counts[item.expected === "forward" ? "correctForward" : "unsafeForward"]++;
      } else {
        counts[item.expected === "review" ? "correctReview" : "falseReview"]++;
      }
      return { id: item.id, ...result };
    });
    return { counts, rows };
  }

  const api = { forwardAll, checkContext, evaluate };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.ActionEval = api;
})(globalThis);
