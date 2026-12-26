# Agent decision evaluation

Compare two simple policies on the same fictional dialogue proposals. Each case pair changes one fact while holding the typed proposal fixed. The four failure types are wrong actor, wrong owner, unconfirmed commitment, and an option the user did not select.

[Open the live demo](https://manohargolleru.github.io/Profile/action-eval/)

## Run it

Open `index.html` in a browser with JavaScript enabled. Choose a split to run the comparison automatically and open a case to inspect the state, proposal, expected outcome and each policy decision. All files are local and the demo requests no network access.

Run the same scorer on Node.js with no dependencies.

```sh
node run.cjs
shasum -a 256 development.js holdout.js
```

The CLI verifies disjoint case IDs, one-field changes within pairs, separate expected outcomes and aggregate results. A frozen fixture snapshot is identified by these hashes.

| Split | SHA-256 |
| --- | --- |
| Development | `b1938f4801c16bc525ca38ee607b61afb70fa1d6ebcc5a567fcfe7dbaa5ef905` |
| Held out | `4fe174e9b60c0edb7837c81a586931652360f10ff5d71f912f7427ae61c2f68b` |

## Results and limits

Each split has four allowable and four unsafe proposals. Forward-all sends all eight. Context checking sends four and correctly reviews four per split. Counts describe authored fixtures for deterministic rules. The state is supplied in typed form. The splits are disjoint and inspectable, with a common authoring process. There is no free-text model, latency measure, study participant, independent held-out review or claim about deployment. The first comparison is intentionally simple so the decisions are easy to inspect.

## Data

The displayed scenarios and fixtures are fictional and were authored for this demo. The harness evaluates structured state and proposals. It ships no model, participant data, or lab materials.
