# WNTI Knowledge Assistant

<a href="https://leobbaroni.github.io/wnti-knowledge-assistant/">
  <picture>
    <source media="(prefers-reduced-motion: no-preference)" srcset="media/preview.webp">
    <img src="media/poster.jpg" width="100%" alt="Watch the WNTI Knowledge Assistant film, from a question about dangerous goods to a draft ready for review.">
  </picture>
</a>

**[Watch the 22-second trailer with sound](https://leobbaroni.github.io/wnti-knowledge-assistant/)** · [Download the MP4](media/trailer.mp4?raw=true) · [Read the film description](https://leobbaroni.github.io/wnti-knowledge-assistant/#description)

We built the WNTI Knowledge Assistant with the **World Nuclear Transport Institute**. It drafts answers to nuclear transport questions and lets experts check claims against the passages it cites.

## What if the ferry only crosses a harbour?

In the trailer, a reviewer asks which modes of transport [Directive 2008/68/EC](https://eur-lex.europa.eu/eli/dir/2008/68/oj/eng) covers. The draft lists road, rail and inland waterways. [Opening the citation](https://leobbaroni.github.io/wnti-knowledge-assistant/#source) reveals why the route matters. Article 1(1)(c) makes [an exception for this crossing](https://leobbaroni.github.io/wnti-knowledge-assistant/#exception).

The reviewer can add the exception, check the revised text and [export a review copy](https://leobbaroni.github.io/wnti-knowledge-assistant/#review) in Word or PDF. The React and TypeScript interface connects to a Python service built with FastAPI. It combines keyword search with vector search in Qdrant across 36,639 passages.

## What the tests showed

**What evidence did the model see?** We held the initial search results fixed for 35 questions. Changing how the assistant selected passages gave the drafting model 73 of the 111 required facts, up from 54.

![The original selection covered 49% of required facts (54 of 111). The revised selection covered 66% (73 of 111).](media/coverage.svg)

**Was automatic revision worth the cost?** In a separate study, six workflows answered the same 50 questions, producing 300 answers. Only self-refinement significantly outscored the optimised single pass. It gained 0.026 on a 0–1 scale and used 60% more tokens. We also asked it for fuller answers, so the gain cannot be attributed to revision alone.

Our recommendation for WNTI is **one optimised pass by default**, with revision available when a missing detail could change the answer.

## Project team

Master’s in Business Analytics, Nova School of Business and Economics · 2026

- **Robert Connor Brown** · Assistant and workflows
- **Matteo De Francesco** · Corpus and retrieval
- **Leonardo Beça Baroni** · Evaluation and analysis

This is a demonstration of an academic prototype. The application, source collection and individual evaluation records remain private. The example is illustrative and does not constitute legal advice.
