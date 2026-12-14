# What happens to a citation when the answer changes?

[Project overview](../README.md) · [Narrated walkthrough](https://leobbaroni.github.io/wnti-knowledge-assistant/#walkthrough) · [Research and results](../research/README.md)

Imagine a reviewer at the World Nuclear Transport Institute (WNTI) preparing a reply about a ferry carrying dangerous goods. The draft correctly lists the modes of transport covered by an EU directive. Does that settle the question for this crossing?

## Reading the exception

Consider [Article 1 of Directive 2008/68/EC](https://eur-lex.europa.eu/eli/dir/2008/68/oj/eng), the example in the walkthrough.

| What the reviewer reads | What it establishes |
| --- | --- |
| The opening of Article 1(1) | The directive covers carriage by road, rail and inland waterway. This answers the general question about transport modes. |
| The exception in Article 1(1)(c) | The directive excludes carriage by a ferry whose journey consists **solely** of crossing an inland waterway or harbour. |
| The proposed reply | Add the exception beside the general rule. If the route is unclear, ask whether the ferry travels beyond the crossing before drawing a conclusion. |

A citation can point to the right article while the draft omits the decisive condition. We designed the assistant so a reviewer could trace a claim to its passage and check the wording again after an edit.

## What the system keeps separate

The assistant uses **retrieval-augmented generation**. A search selects a small set of passages for the model to read before it drafts a reply. We keep three records distinct so that the reviewer can reconstruct what happened.

| Record | What it lets the reviewer check |
| --- | --- |
| Search results | Did the assistant find a passage covering the exception? |
| Cited evidence | Which passages did the answer actually use to support its claims? |
| Saved draft | Does the evidence still support the wording after the reviewer edits it? |

The React and TypeScript interface presents the draft and the evidence together. A Python service built with FastAPI coordinates retrieval, drafting and review. A saved task can continue after the user closes the browser tab, so the reviewer can return to the result in Workspace.

## How a passage reaches the drafting model

During development, some articles exceeded the search model’s input limit. The model could match the opening rule but miss an exception at the end. We kept each legal provision intact and linked shorter, searchable passages back to it.

The legal route reads structured XML directly. For legal PDFs, a language model reconstructs the provisions, translating where needed. The system also records explicit references between provisions. The second route uses Docling to split reports and guidance along headings and other document boundaries. Together the two routes produced 36,639 searchable passages from 230 document packages. Translation and extraction can introduce errors, so reviewers may need to consult the original publication.

In the study’s **Standard answer** workflow, BM25 keyword search returned up to 80 candidates. It could match a directive number exactly. Vector search in Qdrant returned up to 40 passages by meaning, so it could find a description of the same journey in different words. Reciprocal rank fusion combined the lists using each passage’s position in the rankings.

The assistant selected up to 24 candidates, reserving up to half the places for relevant sources named in the question. It narrowed the list to 12 passages and could follow direct legal references once. The drafting model received eight primary passages plus up to three linked provisions. A passage could therefore match the search and still never reach the model.

## Five ways to prepare a draft

Staff choose a review depth in **Ask**. The table maps the interface labels to the [five retrieval workflows in the study](../research/README.md#did-extra-work-improve-the-draft). The counts describe the study configuration. A single retrieval round can involve several queries and model calls.

| Review depth | What changes |
| --- | --- |
| Quick answer · A1 | Searches with the original question and drafts a short reply. |
| Standard answer · A2 | Identifies the parts of the question, prepares the search and reviews the answer after one retrieval round. |
| Deep review · A3 | Looks for missing evidence in up to three rounds. Gaps can remain when the search stops. |
| Panel review · A4 | Combines claims from three focused drafts. They can draw on the same sources, so agreement offers limited corroboration. |
| Refined answer · A5 | Reviews an initial draft and allows up to two further revisions. A revision can still lose a qualification. |

The study also included a sixth condition, A0, in which the model answered from its own knowledge. This gave us a comparison for the value of retrieval. Staff choose among the five modes above.

## Checking the saved revision

In **Workspace**, the reviewer can read the passage behind a citation alongside other passages the search found. Suppose the draft cites only the opening rule. Accepting an additional passage about the exception reserves a label such as `C4`. The reviewer must still add that label to the new sentence. Moving the sentence leaves the label intact.

Saving runs a rule-based check on the current text and citations without calling the model again. The original model assessment stays in the history. An uncited factual claim or an unknown label blocks approval. A warning that a passage may support only part of a claim calls for expert judgement. If the check cannot finish, Workspace keeps the edit and pauses approval until a recheck succeeds.

**Supported for review** means the checks found source support and no open issue. **Approved** records a human decision about that revision. Staff can export a Word or PDF copy for internal review. An external-use export requires approval of the current revision and includes any limitations the reviewer accepted and the reasons for doing so.
