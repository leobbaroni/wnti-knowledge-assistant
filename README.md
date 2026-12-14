# WNTI Knowledge Assistant

<a href="https://leobbaroni.github.io/wnti-knowledge-assistant/">
  <picture>
    <source media="(prefers-reduced-motion: no-preference)" srcset="media/preview.webp">
    <img src="media/poster.jpg" width="100%" alt="Play the WNTI Knowledge Assistant trailer on the project site.">
  </picture>
</a>

**[Watch the trailer · 22s](https://leobbaroni.github.io/wnti-knowledge-assistant/)** · **[Narrated walkthrough · 56s](https://leobbaroni.github.io/wnti-knowledge-assistant/#walkthrough)** · [System design](docs/system.md) · [Research and results](research/README.md)

The **World Nuclear Transport Institute (WNTI)** answers members’ questions about transporting nuclear material. A specialist preparing a reply may need to reconcile a convention, national rules and insurance guidance. A single exception can change which rule applies.

We built the WNTI Knowledge Assistant at **Nova School of Business and Economics** to help specialists prepare those replies. It searches a curated collection, drafts an answer with citations and lets a reviewer check the exact passages behind a claim.

Our study started with a practical question. If one carefully prepared search can produce a cited draft, **what do we gain from searching again, combining three drafts or revising the answer?**

## What a reviewer can check

Take a ferry that only crosses a harbour. A draft might correctly list road, rail and inland waterways as the modes covered by [Directive 2008/68/EC](https://eur-lex.europa.eu/eli/dir/2008/68/oj/eng). For this route, the important detail is the exception in Article 1(1)(c).

The reviewer can open the citation, read the surrounding provision and add that qualification to the draft. The assistant checks the saved revision again. An expert decides whether the evidence supports the revised wording and whether to approve it for external use.

## How we built it

| Design challenge | Our approach |
| --- | --- |
| Preserve context across document types | We kept legal provisions connected to their definitions and references. For reports and guidance, we used document structure to divide the text. Together the two routes produced **36,639 searchable passages** from 230 document packages. |
| Find both exact references and related language | We combined BM25 keyword search with vector search in Qdrant. When a question named a source, the selection step could reserve space for passages from that source. |
| Keep evidence visible during editing | The React and TypeScript workspace distinguishes passages the assistant found from passages the draft cites. A Python service built with FastAPI checks citations against the saved revision. |

[Follow a question through the system](docs/system.md) to see how five review depths use that evidence and what happens when a check fails.

## What we learned

**Finding the right document is only the first step.** In one test, a search found the passage needed to answer a question about incident reporting. The original selection rules kept a different passage from the same document. Our revised rules kept the one that covered all three required points.

Across 35 questions, we held the initial search fixed and changed how the assistant selected passages. The chart counts facts supported by the evidence that reached the drafting model, before it wrote a word.

![The earlier selection covered 54 of 111 required facts (49%). The revised selection covered 73 of 111 (66%).](media/coverage.svg)

**More work brought a small, uneven gain.** In a separate comparison, six workflows answered the same 50 questions once each, producing 300 drafts. One workflow used the model’s own knowledge. We scored the 250 drafts that used retrieval on support for claims, citation choice, coverage and caveats.

Only self-refinement significantly outscored the optimised single pass. It gained **0.0263 on a 0–1 scale** and used **60% more tokens** per answer. It scored higher on 28 questions, lower on 14 and tied on eight. We also asked for fuller answers, so the study could not isolate the effect of revision.

We recommend **one optimised pass by default**, with revision available when an omission could change the meaning of the reply.

## Explore the work

| Resource | What you can examine |
| --- | --- |
| [Research note](research/README.md) | The study design, scoring rules, uncertainty and limits on what we can conclude |
| [Passage selection](research/passage-selection.csv) | How often the model received evidence for individual facts and complete questions |
| [Workflow results](research/workflows.csv) | Scores, token use, estimated model costs and paired comparisons for the six workflows |
| [Plot the comparisons](research/plot.py) | A small Python script that draws the [interval chart](research/paired-effects.svg) from the aggregate results |

## Paper and project team

*Design and Evaluation of an Agentic Retrieval-Augmented Knowledge Support System for Nuclear Transport*

Master’s in Business Analytics · Nova School of Business and Economics · December 2026

| Author | Contribution |
| --- | --- |
| Robert Connor Brown | Assistant design and model workflows |
| Matteo De Francesco | Document processing and retrieval |
| Leonardo Beça Baroni | Evaluation design and analysis |

This Work Project was carried out with WNTI under the supervision of Nuno André da Silva.

The [trailer](media/trailer.mp4?raw=true) and [walkthrough](media/walkthrough.mp4?raw=true) are available as MP4s. The online walkthrough has [English captions](media/walkthrough.en.vtt) and uses an AI version of Leonardo Beça Baroni’s voice.

This repository presents the academic prototype and aggregate findings. The application, source collection and individual answer records remain private. The example illustrates the review process and does not constitute legal advice.
