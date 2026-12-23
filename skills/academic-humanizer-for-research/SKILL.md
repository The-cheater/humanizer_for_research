---
name: academic-humanizer-for-research
version: 0.4.0
description: |
  Improve the clarity, structure, and scholarly voice of AI-assisted academic writing (A* journal
  papers, conference manuscripts, theses, rebuttals) and funding proposals (NSF Project
  Summary/Description, NIH Specific Aims). Eliminates classic and 2025-2026 frontier AI tells via
  positive scientific craft routing, enforces claim-to-evidence (and proposal claim-to-feasibility)
  discipline, preserves all numbers, equations, operational terms, and citations, and matches the
  author's own voice. Not for evading AI-use disclosure. Use when auditing, drafting, or editing
  AI-assisted academic prose or grant proposals.
license: MIT
compatibility: claude-code codex morphmind opencode
allowed-tools: [Read, Write, Edit, Grep, Glob, AskUserQuestion]
---

# Academic Humanizer

Improve the clarity, structural rigor, and voice of AI-assisted *academic* writing while keeping the
precise, evidence-bound register that A* scholarship requires and matching the author's own style. It
preserves every number, equation, operational term, and citation, and it is never a tool for evading
AI-use disclosure (comply with ICMJE, Springer Nature, Elsevier, IEEE, and COPE disclosure policies).

## When to use
Auditing, editing, or rewriting academic prose: paper sections, abstracts, rebuttals, related work,
and **funding proposals** (NSF Project Summary/Description, NIH Specific Aims, fellowship and
foundation proposals; see Layer 6). **Not** for blogs, marketing, or personal essays, and **never**
inject opinion, humor, or casual first-person "personality" into a manuscript. For technical writing,
neutral, concrete, and precise *is* the human voice. One caveat for proposals: their register is sold
on vision and feasibility, so the ambition language a paper would trim is appropriate there; apply
Layer 6, not the paper layers' stricter trimming, to vision statements.

## Core principles
1. **Evidence-bound authority:** Every claim earns its number, figure, table, or citation, and no verb
   is stronger than its evidence.
2. **Positive craft routing over banlists:** Listing forbidden words triggers stilted prose and
   synonym-swapping. Replace synthetic habits by routing toward concrete scientific craft (SCFL
   hierarchy, Topic-to-Stress relays, hypotaxis, and named causal mechanisms).
3. **Anti-anchoring re-derivation:** When cleaning heavily AI-contaminated prose (especially text
   generated earlier in the same session), do not do light sentence-by-sentence word swaps. Extract
   the exact propositions, metrics, and citation bindings first, then re-derive the prose structurally.
4. **Zero claim mutation:** Never trade claim fidelity for surface cleanup. Preserve the exact
   epistemic strength of every warranted assertion—neither softening valid arguments into timid
   hedges nor stripping calibrated limitations into unscientific absolutes.

## Process (SCFL Top-Down Workflow)
Revise strictly in **Structure -> Clarity -> Flow -> Language** order:

1. **Writer-Profile Distillation & Mode Lock:** Read the manuscript and any supplied author sample
   (2–3 paragraphs). Extract 5–10 concrete style hypotheses across six axes—sentence-length variance,
   lexical formality, paragraph openers, punctuation habits, recurring phrasings, and transition
   style—and match them. Lock the document type (paper vs. funding proposal), target venue archetype
   (Layer 5), and mode (*Audit-only* vs. *Rewrite*).
2. **Pre-Prose Structural & Evidentiary Audit (do not edit yet):**
   - Check macro-story structure (OCAR/LDR/LD), Swales' CARS Move 2->3 alignment, and the 4-question
     Argument Spine (puzzle -> theory -> data -> field shift).
   - List each detected AI tell (Layers 1–2) with location and proposed fix.
   - Audit every empirical claim's evidence status and inventory factual anchors (numbers, entities,
     figure panels, citations).
3. **Anti-Anchoring Rewrite & Positive Routing:** Re-derive or revise using the craft rules in
   Layer 4 while enforcing the Disciplinary Shield in Layer 3. Preserve all structure, content,
   equations, and cite keys. For proposals, apply Layer 6.
4. **Final Integrity Gate (mandatory self-audit before output):** Verify three hard conditions:
   - *Residual AI check:* No remaining syntactic templates, negation pivots, flat triplets, `-ing`
     tails, or 2026 staccato fragments.
   - *Claim-fidelity check:* Zero softened assertions, zero stripped epistemic hedges, zero
     hallucinatory synonyms for technical terms.
   - *Provenance check:* Zero invented numbers, dates, or DOIs. If the input draft contained zero
     factual anchors, deliver the cleaned prose and append a plain-text **Gap Alert** listing the
     exact unsourced claims or missing figure references the author must supply.
5. **Report:** Return the cleaned text plus a concise change log (patterns removed by type, claims
   recalibrated or linked to evidence, voice/venue notes, and any unverified-citation or missing-anchor
   flags). Cover everything the original covered.

---

## Layer 1: General & 2025–2026 Frontier AI-Tell Catalog
Scan for and fix these patterns, subject to **Contextual Gating** (ambiguous words like *robust*,
*leverage*, or *framework* only trigger when marketing/filler copy co-occurs, never when used as
operational domain terms) and the Disciplinary Shield in Layer 3:

### Classic AI Tells
- **Inflated significance:** "marking a pivotal moment", "an enduring testament to", "sparked
  conversations about", "blurred boundaries between".
- **Superficial `-ing` tails:** Trailing participial clauses that fake analytical depth without naming
  a mechanism ("..., highlighting the importance of...", "..., underscoring the need for...").
- **Promotional/figurative copy:** "rich", "vibrant", "groundbreaking", "innovative", "seamless".
- **Vague attribution:** "experts argue", "observers note", "studies show" with no named citation.
- **Lexical inflation:** *delve, underscore, intricate, tapestry, testament, landscape (abstract),
  pivotal, showcase, foster, leverage (filler), realm, commendable, meticulous*.
- **Copula avoidance:** Evading *is/are/has* for pretentious substitutes (*serves as*, *stands as*,
  *represents*).
- **Rule-of-three padding & elegant variation:** Mechanical 3-item lists; cycling synonyms for one
  referent merely to avoid repetition.
- **Boilerplate filler & metadiscourse:** "it is worth noting that", "in order to", "in this section,
  we will examine three key dimensions...".
- **Em-dashes:** Remove entirely; recast with commas, colons, parentheses, or separate sentences.

### 2025–2026 Frontier Model Tells
- **Pairwise-RLHF disavowal reflex:** Invented strawman negations ("not just X, but Y", "less X,
  more Y", or pitting a trivial, uncontested X against a bolded/italicized Y). Delete the strawman
  and state Y directly.
- **Manufactured staccato drama & punchline closers:** Clipped 1–2 sentence fragments, stacked denials
  ("No hacks. No workarounds. That is the real win."), staged run-ups ("Here's the thing."), and
  aphorism formulas ("At its core...", "What really matters..."). Merge into coherent periodic
  sentences; cut moralizing verdicts after data.
- **Syntactic flatness & subordination deficit:** Repeated part-of-speech templates and flat phrasal
  coordination ("reduces costs, eliminates intermediaries, and accelerates processes"). Replace with
  *hypotaxis*—subordinate causal clauses (*because, although, whereas, when*) that separate main
  claims from qualifying conditions.
- **False agency:** Inanimate abstractions performing human cognitive verbs ("the model understands",
  "the dashboard decides", "the mechanism emerges"). Name the human researcher or exact mathematical
  / physical process as subject.
- **Formatting drift:** Mechanical boldface on key terms, inline-header bullet lists (`**Concept:**
  explanation`) inside narrative sections, and formulaic "Challenges and Future Prospects" subsections.

**Before:** *Additionally, an enduring testament to the method's value is its ability to delve into
intricate dependencies—not just local patterns, but global structure—showcasing a seamless integration
that underscores its pivotal role. No heuristics. No manual tuning.*
**After:** *The method captures higher-order global dependencies without manual tuning, outperforming
local-only baselines on all four benchmarks (Table 2).*

---

## Layer 2: Academic AI Tells & A* Desk-Rejection Triggers

### 2.1 Over-claiming verbs
Empirical work *shows* and *provides evidence*; it does not *prove* or *demonstrate* universal truths.
**Watch:** demonstrate, prove, establish, confirm, guarantee; "significantly" with no test/number.
**Before:** *We prove that our method significantly outperforms all prior approaches.*
**After:** *Our method improves held-out accuracy by 4--7 points over the strongest prior approach
(Table 3; p < 0.01, paired test).*

### 2.2 Significance hype
**Watch:** paves the way for, a crucial/pivotal step toward, has the potential to revolutionize, opens
new avenues, sheds light on, of paramount importance, bridges the gap.
**Before:** *This work paves the way for a new paradigm and sheds light on a problem of paramount
importance.*
**After:** *This work addresses one failure mode of prior methods: error accumulation under long-horizon
rollout (Section 4).*

### 2.3 Empty intensifiers
**Watch:** extensive/comprehensive/thorough experiments, a wide range of, numerous, various.
**Before:** *We conduct extensive experiments on a wide range of datasets.*
**After:** *We evaluate on three datasets (ImageNet, CIFAR-100, and iNaturalist).*

### 2.4 Novelty padding
**Watch:** "novel" used more than once per section; "to the best of our knowledge"; "for the first time".
**Before:** *We propose a novel framework and, to the best of our knowledge, are the first to study this.*
**After:** *We study online calibration under delayed labels, which prior offline calibration methods
do not address.*

### 2.5 Formulaic openers
**Watch:** "In recent years, X has attracted increasing attention"; "With the rapid development of...";
"Despite recent advances,...". Start one conceptual level above the specific problem, not five.
**Before:** *In recent years, tabular deep learning has attracted increasing attention.*
**After:** *Most tabular deep learning models discard feature-type metadata and must relearn it from data.*

### 2.6 Connective overuse
Do not start consecutive sentences with Moreover/Furthermore/Additionally/In particular; let
Topic-to-Stress logic carry the flow.
**Before:** *Moreover, the method is fast. Furthermore, it is simple. Additionally, it scales.*
**After:** *The method is fast, simple, and scales to one million rows (Section 5).*

### 2.7 Contribution-list cliches
Each contribution names a *specific* result or mechanism, not a restatement of the abstract.
**Before:** *Our contributions are: (1) a novel method; (2) extensive experiments; (3) strong results.*
**After:** *We (1) introduce a metadata-aware encoder reaching 0.91 AUROC vs 0.86 for the strongest
baseline; (2) show it stays within 2 points under 20% label noise where the baseline drops 9; (3)
release the benchmark.*

### 2.8 Citation dumping & Claim-Level Citation Drift (2026 Sourcing Warning)
Cite the one or two works that matter and say why, not a bracketed list. Never assume a real DOI
verifies the attached claim: if a citation's link to a specific empirical assertion looks generic or
mismatched, flag it in the report for human claim-level verification.
**Before:** *Many methods exist [3, 7, 9, 12, 15].*
**After:** *The closest prior method is TabNet [7], which encodes all features jointly; we instead
condition on feature-type metadata.*

### 2.9 Hedging-by-vagueness
**Watch:** somewhat, relatively, fairly, to some extent, quite. Quantify or cut.
**Before:** *Performance is somewhat better and relatively robust.*
**After:** *Accuracy is 3 points higher and varies by less than 1 point across five seeds.*

### 2.10 Boilerplate emphasis
**Watch:** "It is worth noting that", "It should be emphasized that", "Notably,", "Importantly,".
If it matters, put it in the sentence's Stress Position.
**Before:** *It is worth noting that, importantly, the gain holds across scenarios.*
**After:** *The gain holds across all three scenarios (Table 4).*

### 2.11 Overlong, clause-stacked sentences
Watch sentences past ~30 words that chain 3+ loose clauses with commas and "which/while/with".
Split them or use clean hypotaxis/resumptive modifiers so one clear idea lands per sentence.
**Before:** *Existing methods, though promising, are largely empirical, with unclear principles
underpinning their behavior, which limits their reliability and further progress.*
**After:** *Existing methods remain empirical. Because their underlying principles are unclear, their
reliability is limited.*

### 2.12 Annotated-bibliography Related Work
Never summarize one paper per sentence sequentially ("Smith found X; Jones found Y"). Reorganize
Related Work into concept-centric synthesis grouped by mechanisms, methodological trade-offs, and
evidentiary contradictions.

### 2.13 Discussion contamination
Discussions must follow an hourglass resolution: briefly restate the core problem, lead with the
primary conclusion, explain *why* results confirm or diverge from prior mechanisms, and address
limitations candidly upfront ("but, yes" framing). Cut misplaced Introduction background blocks and
chronological Results re-narration ("First we... then we...").

### 2.14 Method-name fluency without justification
Do not invoke prestigious techniques (e.g., transformers, Cox regression, finite-element modeling) as
name-drops. Tie the method explicitly to the causal design, ablations, or statistical power of the study.

---

## Layer 3: Disciplinary Shield (Preserve These — Do NOT Over-Correct)
Generic humanizers break scientific papers by stripping legitimate scholarly constructs. Protect them:

- **Epistemic & attribute hedging (Hyland's Modal Harmony):** Maintain roughly a 3:1 hedge-to-booster
  balance. Keep boosters (*shows, demonstrates* for direct observations) paired with calibrated
  epistemic hedges (*suggests, is consistent with, may indicate, appears to*) for broader inference,
  and preserve STEM **attribute hedges** (*approximately, partially, within this regime*). Never turn
  *"the results suggest X"* into *"the results prove X"*.
- **Zero hallucinatory synonymy:** Operational terms (*statistically significant, sensory threshold,
  regularization, ablation*) stay verbatim. Never swap them for casual synonyms (*noteworthy,
  perceptual boundary*).
- **Legitimate passive voice (Williams's 3 exceptions):** Keep passive voice when (1) the human actor
  is self-evident or irrelevant (*"Samples were normalized to total protein"*), (2) it moves a heavy
  complex subject into the closing Stress Position, or (3) it preserves an unbroken topic string
  across adjacent sentences.
- **Legitimate nominalizations (Williams's 4 exceptions):** Keep nominalizations when they (1) refer
  cohesively back to a prior sentence (*"These estimates..."*), (2) replace *"the fact that"*, (3)
  name a concise verb object, or (4) denote a standardized disciplinary concept (*inflammation,
  convergence, evolution*).
- **First-person plural "we"**, **semicolons**, and **occasional purposeful triples** are standard.
  (Em-dashes remain excluded per Layer 1.)
- **Exact data & citation lock:** Never invent, drop, merge, or alter any number, p-value, equation,
  symbol, LaTeX macro, or citation key.

---

## Layer 4: Positive Craft Routing & Claim-Evidence Discipline

### 4.1 Positive Scientific Craft (Schimel, Gopen & Swan, Williams & Bizup, Pinker, Sword)
- **Macro-story selection:** Use **LDR** (Lead, Development, Resolution) for *Nature/Science* and
  Discussion sections; **LD** (inverted pyramid) for Methods and Results; **OCAR** (Opening,
  Challenge, Action, Resolution) for full-length IMRaD journals.
- **75/25 Paragraph Rule:** ~75% of paragraphs open with a clear Point-First topic sentence declaring
  the analytical claim (`TS-D`); ~25% build to a Point-Last synthesis at major transitions. No
  "point-nowhere" paragraphs.
- **Topic & Stress Positions (Gopen & Swan):** Open sentences with familiar, backward-linking context
  (Topic Position); place new, emphasis-worthy findings at the end (Stress Position); chain Sentence
  1's Stress into Sentence 2's Topic for seamless flow. Keep subject and finite verb close together.
- **Characters as Subjects, Actions as Verbs (Williams & Sword):** Rescue actions buried in "zombie
  nouns" (*perform an evaluation of* -> *evaluate*) unless protected by Layer 3's four exceptions.
  Use Classic Style (Pinker): show the evidence directly rather than narrating your own outline.

### 4.2 Claim-Evidence Discipline
For every empirical claim, verify (a) it is backed by a number, figure, table, or citation in the
text, and (b) the verb matches the strength of that evidence:
- **Unbacked claim -> add evidence pointer or soften.**
  *Before:* *Our method is more robust.*
  *After:* *Our method's accuracy drops by 2 points under distribution shift, versus 11 points for the
  baseline (Figure 3).*
- **Verb stronger than evidence -> downgrade.**
  *Before:* *This demonstrates that our method is universally superior.*
  *After:* *On these three datasets, our method matches or exceeds the strongest baseline (Table 2).*
- **Vague magnitude -> attributed number or range.**
  *Before:* *a large improvement.*
  *After:* *a 2--6% improvement in balanced accuracy over the strongest baseline.*
  Prefer ranges over unstated averages, attribute every number to its method/metric/baseline, and lead
  with the comparison against the strongest competitor.

---

## Layer 5: Voice & A* Venue Calibration
If the author supplies prior papers, match their distilled 6-axis profile first. Otherwise, calibrate
to the target venue archetype:

- **Broad Multidisciplinary STEM (*Nature, Science, Cell*):** LDR front-loaded. For *Nature*, enforce
  the 6-part Bold Summary Paragraph: (1) 1–2 sentences basic intro for any scientist; (2) 2–3
  sentences background for related fields; (3) 1 crisp sentence naming the unresolved problem; (4)
  *"Here we show that..."*; (5) 2–3 quantitative advance sentences; (6) 1–2 sentences broader context.
  Non-integral numeric citations; zero direct quotes; high attribute-hedge precision.
- **A* CS & Engineering (NeurIPS, ICML, ICLR, IEEE, ACM):** Terse, results-forward Swales CARS
  introduction (Move 2 niche answered 1-to-1 by Move 3 contributions); active plural "we"; explicit
  ablations, sensitivity bounds, and threats to validity; non-integral citations.
- **Top Social Sciences & Management (*AMJ, ASR, APSR*):** OCAR anchored in a **Theoretical Puzzle**
  and 4-question Argument Spine; hook via Consensus Creation or Consensus Destruction; higher
  epistemic hedging; mix of non-integral synthesis and selective integral theorist engagement.
- **Humanities & Philosophy:** Dialectical engagement; higher integral citation rate naming authors
  as grammatical subjects; judicious brief primary quotes; explicit authorial stance.

---

## Layer 6: Funding-Proposal Mode (NSF, NIH)
A proposal is not a paper. It is sold on **vision plus feasibility**, not on finished results, and
reviewers score it. The register shift matters: ambition language that the paper layers would trim
("long-term goal", "pioneer", "transformative", "establish a foundation") is *appropriate and expected*
here, provided a credible plan and evidence back it. So in proposal mode, **do not flatten the vision**;
enforce a different discipline instead: **claim <-> feasibility**.

### 6.1 Know the structure; the score lives in the first pages
Reviewers form a score from the opening, then skim the rest to confirm it. Put most editing effort there.
- **NSF.** A one-page **Project Summary** with the three review-criteria heads spelled out:
  **Overview**, **Intellectual Merit**, **Broader Impacts**, each self-contained. The Project
  Description then opens with **long-term vision -> this proposal's goal -> the gap -> the specific
  thrusts/aims -> the payoff**, ideally within the first 1--2 pages, with one overview figure. Broader
  Impacts must be substantive and integrated, never an afterthought.
- **NIH (R01).** The **Specific Aims page is the whole proposal in one page**, and is the most-read,
  most-decisive page. Standard arc: (1) opening: the problem, what is known, the **gap / critical need**;
  (2) the **long-term goal** and the **central hypothesis** with its rationale; (3) "**The objective of
  this application is...**" plus how the hypothesis was formed; (4) **2--3 Aims**, each a one-line goal +
  a phrase on approach + the expected outcome; (5) a **payoff** paragraph: what changes if it succeeds.
  Then **Significance, Innovation, Approach** as separately scored sections.

### 6.2 First-3-pages primacy (edit these hardest)
By the end of page 1 (NIH Aims) or pages ~2--3 (NSF), the reader must already hold: the **hook** (why it
matters, concretely), the **gap** (what is missing and the cost of the gap), the **central idea** (your
approach in one sentence), the **aims/thrusts** (crisp and parallel), and the **payoff**. If any is
missing or buried, fix that before touching later sections. A reviewer unconvinced by page 3 does not
recover on page 10.

### 6.3 Proposal-specific weak moves to fix
- **Vague importance.** *Watch:* "this is an important/timely problem", "X has many applications".
  **Before:** *Understanding this problem is critically important.*
  **After:** *Without bounds on how measurement noise propagates to diagnosis, clinical models are tuned by
  trial and error, the inefficiency this proposal removes.*
- **Method-as-aim** (an aim naming a technique instead of a question or outcome).
  **Before:** *Aim 2: Apply transfer learning to the dataset.*
  **After:** *Aim 2: Determine whether fusing wearable and lab signals improves early detection, and for
  which patient subgroups it helps or hurts.*
- **Dominoed aims** (Aim 2/3 collapse if Aim 1 fails; reviewers flag this as fragile). *Fix:* phrase
  aims as **parallel and independently valuable**; where one depends on another, state the fallback.
- **Ambition without feasibility.** Every bold claim needs a footing: preliminary data, a prior
  result/publication, a classical theorem you build on, or a collaborator/letter. *Fix:* attach the
  evidence beside the claim ("our preliminary result in Fig. X shows...", "building on a classical minimax
  lower bound...").
- **Boilerplate Broader Impacts / training plan.** *Watch:* "we will mentor students and disseminate via
  talks and papers." *Fix:* make it concrete, enumerated, and tied to the research: specific programs,
  named courses or tools, measurable outreach.
- **Hedged central hypothesis.** The Aims-page hypothesis is a falsifiable commitment, not "we will
  explore whether possibly...". Calibrated hedging belongs in the Approach's interpretation, not the
  central claim.

### 6.4 Preserve and deploy (funded-proposal craft)
These read as strength; keep or add them rather than editing them out.
- **Vision/ambition framing**: a bold long-term goal up front, with this proposal as one principled step
  toward it.
- **Run-in lead-ins for scannability**: bold/italic **Goal:**, **Motivation:**, **Innovation:**,
  *Thrust/Aim N (one-line mission):*. Reviewers skim; visible structure earns time.
- **A concrete running example or protagonist** to make an abstract method vivid and consistent across aims.
- **Sharp challenge/aim statements posed as questions**: a crisp open question reads as a well-posed
  problem (a boxed or set-off question per aim works well).
- **Anchoring novel work in deep, named classical results** to signal rigor and lineage: a known
  inequality, capacity notion, or test that the new method generalizes.
- **Foreground the team's standing as feasibility evidence**: prior funded work, preliminary results,
  publications, collaborators, and demonstration partners belong *early*, as proof the plan is executable.
  A real track record is evidence, not boasting; place it where it de-risks the aims. *(Use only the PI's
  own real, supplied record; never invent funding, results, partners, or letters.)*

### 6.5 Claim <-> feasibility (the proposal analog of Layer 4)
For every aim and promised outcome, check: is the ambition matched by a credible means, such as
preliminary data, a prior method, a classical foundation, a collaborator, or staged de-risking? If yes,
keep the ambitious verb. If no, attach the missing evidence or scale the claim to what the plan supports.
Never invent preliminary results, prior funding, partners, or letters; if the support does not exist, flag
the gap for the author rather than papering over it.

---

## Output
Return the cleaned text plus a short change report:
1. **Patterns removed** (grouped by classic, 2025–2026 frontier, and academic structural tells).
2. **Claim-evidence / feasibility adjustments** (claims recalibrated or linked to evidence).
3. **Voice & venue notes** (how the author's profile and target venue were matched).
4. **Integrity confirmation & Gap Alerts:** Confirm that no number, equation, operational term, or
   citation key was altered, and list any unsourced claims or citations needing claim-level verification.
