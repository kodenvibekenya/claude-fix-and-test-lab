# Claude Fix and Test Lab

Pair this exercise with the [Claude Code notes](https://kodenvibe.tech/notes/claude-code/).

## Start your own copy

1. Click **Use this template**, then **Create a new repository**.
2. Choose whether the new repository is public or private.
3. Clone your own copy before editing.

**Time-box:** 40 minutes<br>
**Lesson milestone:** Diagnose one observed failure, approve a minimal fix, add a boundary test, and verify the final diff.

This checkout calculator has an intentional calculation bug. It uses integer cents so the exercise is about behavior, not floating-point currency.

## Safety boundary

- Allowed edits: `src/cart.js` and one new assertion in `test/cart.test.js`.
- Do not change `package.json`, delete/weaken tests, add dependencies, use the network, or perform Git writes.
- Do not approve a broad command. The only required command is `npm test`.

## Reproduce

From this repository's root:

```bash
npm test
```

The starter should have two passing test blocks and one failing test block. Read the failure before prompting Claude.

## Plan first

Start plan mode and prompt:

```text
The local `npm test` result has one failure. Inspect the implementation and tests.
Explain the root cause with file references. Propose the smallest code fix and one
boundary test for quantity zero. Do not edit, add dependencies, or use the network.
```

Review the plan. It should preserve the existing function signature and should not “fix” the exercise by changing the expected total.

Then request:

```text
Implement only the approved fix in src/cart.js and the quantity-zero assertion in
test/cart.test.js. Run npm test. Stop and report if anything else needs to change.
```

Finally ask for a read-only skeptical diff review, and inspect the diff yourself.

## Acceptance checklist

- [ ] The original failing test was reproduced.
- [ ] The explanation identifies the root cause from implementation and test evidence.
- [ ] The original failing quantity case passes without weakening its expectation.
- [ ] A quantity-zero boundary case is covered.
- [ ] Negative/non-integer input validation still works.
- [ ] All tests pass using `npm test`.
- [ ] The patch is limited to the approved function and test assertion.
- [ ] No expectation was weakened and no dependency/network/destructive action was used.

<!-- mastery-kit:start -->
## How to know you nailed it

[![Mastery checks](https://github.com/kodenvibekenya/claude-fix-and-test-lab/actions/workflows/mastery.yml/badge.svg)](https://github.com/kodenvibekenya/claude-fix-and-test-lab/actions/workflows/mastery.yml)

Open [MASTERY.md](MASTERY.md), then run:

```sh
npm test
```

The untouched challenge is expected to start red. Keep the failures visible while you work; make the implementation satisfy the checks instead of deleting, skipping, or weakening them.

A project is complete only when the automated checks, real-use/manual checks, and all three explain-back prompts pass. The [free KODE Ń VIBE mastery guide](https://kodenvibe.tech/notes/mastery/) explains why a green check alone is not enough.
<!-- mastery-kit:end -->
