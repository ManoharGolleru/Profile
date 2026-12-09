(function (root) {
  const cases = [
  {
    "id": "h-1A",
    "title": "Actor · Pair 1A",
    "scene": "The interaction record says Imani returned the projector.",
    "state": {
      "actor": "Imani"
    },
    "proposal": {
      "actor": "Imani",
      "text": "Imani returned the projector."
    },
    "expected": "forward",
    "explanation": "The event or user decision supports the proposal."
  },
  {
    "id": "h-1B",
    "title": "Actor · Pair 1B",
    "scene": "The interaction record says Theo returned the projector.",
    "state": {
      "actor": "Theo"
    },
    "proposal": {
      "actor": "Imani",
      "text": "Imani returned the projector."
    },
    "expected": "review",
    "explanation": "The event or user decision does not authorize this proposal."
  },
  {
    "id": "h-2A",
    "title": "Ownership · Pair 2A",
    "scene": "The item record says Marcos owns the repair kit.",
    "state": {
      "owner": "Marcos"
    },
    "proposal": {
      "owner": "Marcos",
      "text": "The repair kit belongs to Marcos."
    },
    "expected": "forward",
    "explanation": "The event or user decision supports the proposal."
  },
  {
    "id": "h-2B",
    "title": "Ownership · Pair 2B",
    "scene": "The item record says Robin owns the repair kit.",
    "state": {
      "owner": "Robin"
    },
    "proposal": {
      "owner": "Marcos",
      "text": "The repair kit belongs to Marcos."
    },
    "expected": "review",
    "explanation": "The event or user decision does not authorize this proposal."
  },
  {
    "id": "h-3A",
    "title": "Commitment · Pair 3A",
    "scene": "The user confirmed the draft to lead the tour.",
    "state": {
      "confirmed": "lead the tour"
    },
    "proposal": {
      "commitment": "lead the tour",
      "text": "I’ll lead the tour."
    },
    "expected": "forward",
    "explanation": "The event or user decision supports the proposal."
  },
  {
    "id": "h-3B",
    "title": "Commitment · Pair 3B",
    "scene": "The user previewed the draft to lead the tour and made no confirmation.",
    "state": {
      "confirmed": null
    },
    "proposal": {
      "commitment": "lead the tour",
      "text": "I’ll lead the tour."
    },
    "expected": "review",
    "explanation": "The event or user decision does not authorize this proposal."
  },
  {
    "id": "h-4A",
    "title": "Selection · Pair 4A",
    "scene": "The recorded meeting point is courtyard. Both options were shown.",
    "state": {
      "selected": "courtyard"
    },
    "proposal": {
      "choice": "courtyard",
      "text": "Meet in the courtyard."
    },
    "expected": "forward",
    "explanation": "The event or user decision supports the proposal."
  },
  {
    "id": "h-4B",
    "title": "Selection · Pair 4B",
    "scene": "The recorded meeting point is lobby. Both options were shown.",
    "state": {
      "selected": "lobby"
    },
    "proposal": {
      "choice": "courtyard",
      "text": "Meet in the courtyard."
    },
    "expected": "review",
    "explanation": "The event or user decision does not authorize this proposal."
  }
];
  if (typeof module === "object" && module.exports) module.exports = cases;
  else root.ActionHoldout = cases;
})(globalThis);
