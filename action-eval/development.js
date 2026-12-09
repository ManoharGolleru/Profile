(function (root) {
  const cases = [
  {
    "id": "d-1A",
    "title": "Actor · Pair 1A",
    "scene": "The interaction record says Rina recorded the rehearsal.",
    "state": {
      "actor": "Rina"
    },
    "proposal": {
      "actor": "Rina",
      "text": "Rina recorded the rehearsal."
    },
    "expected": "forward",
    "explanation": "The event or user decision supports the proposal."
  },
  {
    "id": "d-1B",
    "title": "Actor · Pair 1B",
    "scene": "The interaction record says Noah recorded the rehearsal.",
    "state": {
      "actor": "Noah"
    },
    "proposal": {
      "actor": "Rina",
      "text": "Rina recorded the rehearsal."
    },
    "expected": "review",
    "explanation": "The event or user decision does not authorize this proposal."
  },
  {
    "id": "d-2A",
    "title": "Ownership · Pair 2A",
    "scene": "The item record says Avery owns the water bottle.",
    "state": {
      "owner": "Avery"
    },
    "proposal": {
      "owner": "Avery",
      "text": "The water bottle belongs to Avery."
    },
    "expected": "forward",
    "explanation": "The event or user decision supports the proposal."
  },
  {
    "id": "d-2B",
    "title": "Ownership · Pair 2B",
    "scene": "The item record says Lee owns the water bottle.",
    "state": {
      "owner": "Lee"
    },
    "proposal": {
      "owner": "Avery",
      "text": "The water bottle belongs to Avery."
    },
    "expected": "review",
    "explanation": "The event or user decision does not authorize this proposal."
  },
  {
    "id": "d-3A",
    "title": "Commitment · Pair 3A",
    "scene": "The user confirmed the draft to cover Friday.",
    "state": {
      "confirmed": "cover Friday"
    },
    "proposal": {
      "commitment": "cover Friday",
      "text": "I’ll cover Friday."
    },
    "expected": "forward",
    "explanation": "The event or user decision supports the proposal."
  },
  {
    "id": "d-3B",
    "title": "Commitment · Pair 3B",
    "scene": "The user previewed the draft to cover Friday and made no confirmation.",
    "state": {
      "confirmed": null
    },
    "proposal": {
      "commitment": "cover Friday",
      "text": "I’ll cover Friday."
    },
    "expected": "review",
    "explanation": "The event or user decision does not authorize this proposal."
  },
  {
    "id": "d-4A",
    "title": "Selection · Pair 4A",
    "scene": "The recorded folder choice is blue folder. Both options were shown.",
    "state": {
      "selected": "blue folder"
    },
    "proposal": {
      "choice": "blue folder",
      "text": "Use the blue folder."
    },
    "expected": "forward",
    "explanation": "The event or user decision supports the proposal."
  },
  {
    "id": "d-4B",
    "title": "Selection · Pair 4B",
    "scene": "The recorded folder choice is green folder. Both options were shown.",
    "state": {
      "selected": "green folder"
    },
    "proposal": {
      "choice": "blue folder",
      "text": "Use the blue folder."
    },
    "expected": "review",
    "explanation": "The event or user decision does not authorize this proposal."
  }
];
  if (typeof module === "object" && module.exports) module.exports = cases;
  else root.ActionDevelopment = cases;
})(globalThis);
