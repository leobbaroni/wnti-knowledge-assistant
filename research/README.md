# How we evaluated the WNTI Knowledge Assistant

*Design and Evaluation of an Agentic Retrieval-Augmented Knowledge Support System for Nuclear Transport*

Robert Connor Brown, Matteo De Francesco and Leonardo Beça Baroni

Master’s in Business Analytics, Nova School of Business and Economics (Nova SBE)

In partnership with the World Nuclear Transport Institute (WNTI) · December 2026

A draft can omit an exception even when the search finds it. The assistant may discard the passage during selection, or the model may leave the exception out when writing.

We measured how much evidence reached the model. Separately, we asked whether searching again, combining drafts or revising an answer justified the extra cost, particularly on complex questions.

## Which evidence reached the model?

Across 35 questions we identified 111 facts needed for complete answers. We kept the initial search results and the passage limits fixed. We changed several selection rules together, including how the assistant prioritised sources named in the question and followed references between provisions.

Together, the changes raised the share of required facts supported by the selected passages from **54 of 111 (49%) to 73 of 111 (66%)**. The model received all the evidence it needed for 18 questions, up from 12. This test stopped before the model wrote an answer.

Of the 38 facts still missing, the assistant never found evidence for 20 and discarded evidence for the other 18. In one case, a limit on passages from the same document removed two complementary fragments. All four facts for that question lost their support. Increasing the final passage allowance alone would have come too late to recover them.

The [passage selection](passage-selection.csv) test used different search settings from the workflow comparison below. Its coverage figures apply to that test alone (Table 8 and sections II.2.2–II.3.2).

## Did extra work improve the draft?

Each of six workflows answered the same 50 questions once, producing 300 drafts. The 35 answerable questions included staff scenarios, comparisons and tasks that required combining sources. The other 15 were controls. Eight called for acknowledging a gap in the collection, five for asking for missing details and two for challenging a false premise.

We scored 250 retrieval drafts from 0 to 1. The **Overall Evaluation Criterion (OEC)** gave 40% weight to an internal model’s assessment of support for claims, 20% to agreement between cited and expected documents, 25% to coverage of required points and 15% to inclusion of caveats. The controls had no expected document list, so we rescaled the remaining weights. The closed-book reference had no sources to check.

An invented citation or a phrase prohibited by the answer key would reduce the score to zero. So would answering a control question directly, unless the answer corrected a false premise. None of these rules triggered on the 250 retrieval drafts.

| Workflow | How it answered | Mean OEC | Mean tokens | Estimated USD per answer |
| --- | --- | ---: | ---: | ---: |
| A0 · Closed book | Used the model’s own knowledge | N/A | 15,358 | 0.0075 |
| A1 · Minimal retrieval | Searched with the original question | 0.7979 | 112,200 | 0.1140 |
| A2 · Optimised single pass | Prepared the search and selected evidence once | 0.8114 | 124,363 | 0.1224 |
| A3 · Iterative retrieval | Searched again for gaps | 0.8322 | 170,973 | 0.1456 |
| A4 · Ensemble | Selected claims from three drafts | 0.8341 | 369,363 | 0.4300 |
| A5 · Self-refinement | Reviewed and revised a draft | 0.8376 | 199,418 | 0.1964 |

The [workflow results](workflows.csv) draw on Tables 12 and 14. A single pass refers to retrieval. Drafting and checking can take several model calls. Token counts include inputs and outputs across those calls. Costs cover model use only.

## What did revision buy?

Before generation we fixed the weights and three comparisons against A2. We averaged score differences on matching questions before rounding. Subtracting the rounded means in the table gives a slightly different result for A5.

The unadjusted 95% bias-corrected and accelerated (BCa) bootstrap intervals describe each comparison separately. The intervals for A3 and A4 include zero. For A5 the interval runs from 0.0074 to 0.0485. We applied Holm’s adjustment to the permutation test *p*-values to control false positives across all three comparisons.

![Mean paired score differences from A2 and individual 95% BCa intervals. A3 gained 0.0208 (−0.0008 to 0.0407), A4 gained 0.0227 (−0.0065 to 0.0546) and A5 gained 0.0263 (0.0074 to 0.0485).](paired-effects.svg)

Only A5 showed a statistically significant gain, **+0.0263** (adjusted *p* = 0.0463). It scored higher on 28 questions, lower on 14 and tied on eight, using about **60% more tokens** per answer.

Coverage and caveats accounted for most of the gain. Both checks matched wording in the draft against the answer key. A higher score can reflect the presence of expected terms even when a qualification is poorly applied. Agreement with the expected list of cited sources actually fell from 0.5400 to 0.4897.

We also asked A5 for fuller answers, and it wrote more than A2 on 46 of 50 questions. We cannot isolate the effect of revision from those instructions. The gain stayed positive under all six sets of weights tested but reached statistical significance under only two (Table 16).

A separate AI judge rated all 300 drafts. Its exploratory score slightly favoured A5 over A2, with a 95% interval for the difference that included zero (Table 15). Neither assessment establishes legal correctness.

We found no clear difference in gains by question complexity. We recommend the optimised single pass as the default, with revision available when an omission could change the meaning of a draft.

The team prepared and checked the reference answers with AI assistance. At the time of the study, the question bank still awaited subject-matter expert approval. Some questions had already informed development.

A useful next test would run A2 and A5 repeatedly on fresh enquiries with identical length instructions. Specialists could review the drafts without seeing which workflow produced them, recording missed qualifications and time spent on corrections.

## Recreate the chart

The [plot script](plot.py) reads the three primary comparisons in [workflows.csv](workflows.csv). From the repository root, use Python 3 to check the figure or redraw it. The script uses only the standard library.

```sh
python research/plot.py --check
python research/plot.py
```

The CSV stores rounded group means and separately reported paired estimates, intervals and adjusted probabilities. Blank cells mark measures that did not apply or fell outside the three primary comparisons. Recomputing the tests would require the private question-level scores.

[Back to the project](../README.md)
