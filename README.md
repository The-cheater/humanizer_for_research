<div align="center">

# Academic Humanizer for Research

**State-of-the-art scholarly editing & AI-tell removal for research papers, A\* manuscripts, theses, reviewer rebuttals, and NSF/NIH grant proposals.**

[![License: MIT](https://img.shields.io/badge/license-MIT-2f8f57?style=flat-square)](LICENSE)
&nbsp;![Skill Version](https://img.shields.io/badge/academic--humanizer-v0.4.0-1c1a15?style=flat-square)
&nbsp;![Claude .skill](https://img.shields.io/badge/humanizer.skill-v5.1.0-555?style=flat-square)
&nbsp;![Agents](https://img.shields.io/badge/works_with-Claude_Code_|_Codex_|_Cursor_|_Windsurf_|_OpenCode_|_Antigravity-2f8f57?style=flat-square)

</div>

---

## Why This Is Better Than Generic Paraphrasers (QuillBot, SpinBot, & "AI Humanizers")

Generic paraphrasers like **QuillBot** and consumer "AI humanizers" are built for blogs, essays, and surface-level word-swapping. When you run a research manuscript or grant proposal through them, they break the exact things peer reviewers and program officers look for.

| Capability | Generic Paraphrasers (QuillBot, etc.) | **Academic Humanizer for Research** |
| :--- | :--- | :--- |
| **Operational & Technical Terms** | Swaps domain terms for awkward synonyms (*"statistically significant"* → *"noteworthy"*) | **Zero Hallucinatory Synonymy (Layer 3):** Preserves all operational terms, symbols, and definitions verbatim |
| **Numbers, Equations & LaTeX** | Often corrupts math, drops p-values, or alters `\cite{}` keys | **Exact Data & Citation Lock:** Never invents, drops, merges, or alters any number, equation, LaTeX macro, or cite key |
| **Scientific Hedging** | Strips calibrated hedges (*suggests*, *appears to*) into unscientific absolutes | **Hyland's Modal Harmony:** Preserves ~3:1 hedge-to-booster balance and STEM attribute hedges (*approximately*, *within this regime*) |
| **Claim-to-Evidence Rigor** | Leaves over-claims (*"proves universally"*) untouched or exaggerates them | **Claim-Evidence Discipline (Layer 4):** Downgrades verbs stronger than the data and flags unsourced claims with a **Gap Alert** |
| **2025–2026 Frontier AI Tells** | Only shuffles vocabulary; keeps RLHF patterns intact | **6-Layer SCFL Pipeline:** Eliminates pairwise-RLHF negation pivots (*"not just X, but Y"*), staccato fragments, `-ing` tails, false agency, and formatting drift |
| **Author Voice & Venue Fit** | One-size-fits-all robotic thesaurus output | **6-Axis Voice Distillation & Layer 5:** Matches your own prior papers and calibrates to *Nature/Science*, NeurIPS/ICML/ICLR, IEEE/ACM, or AMJ/ASR |
| **Grant Proposals (NSF, NIH)** | Destroys vision framing or leaves weak method-as-aims | **Layer 6 Proposal Mode:** Enforces first-3-pages primacy, parallel outcome-framed aims, and **Claim ↔ Feasibility** discipline |

> **Bottom line:** QuillBot paraphrases words; **Academic Humanizer** re-derives scholarly prose structurally in **Structure → Clarity → Flow → Language (SCFL)** order while protecting every scientific claim, equation, and citation.

---

## What Is Included in This Repository

1. **`/academic-humanizer-for-research` Skill ([`skills/academic-humanizer-for-research/SKILL.md`](skills/academic-humanizer-for-research/SKILL.md))** — The full 6-layer research paper and grant-proposal editing skill (`v0.4.0`), plus real before/after examples in [`examples/before-after.md`](skills/academic-humanizer-for-research/examples/before-after.md).
2. **Claude `.skill` Archive ([`humanizer.skill`](humanizer.skill))** — A ready-to-import `.skill` bundle (`v5.1.0`) containing `SKILL.md` and `references/academic.md` for Claude Desktop, Claude Code, and `.skill`-compatible tools.
3. **Claude Code Plugin Manifest ([`.claude-plugin/plugin.json`](.claude-plugin/plugin.json))** — Native Claude Code plugin configuration.
4. **Universal npm CLI Installer ([`package.json`](package.json), [`bin/cli.js`](bin/cli.js))** — Zero-dependency Node.js installer to deploy the skill into any coding agent IDE in one command.

---

## Installation

### 1. Install via npm / npx (Any Coding Agent IDE)

Run directly with `npx` (requires Node.js `>= 18`):

```bash
# Default: installs to Claude Code (~/.claude/skills) and universal ~/.agents/skills
npx academic-humanizer-for-research

# Install to ALL supported coding agent IDEs at once
npx academic-humanizer-for-research install --all

# Install to specific coding agent IDEs
npx academic-humanizer-for-research install --target claude,cursor,codex,windsurf,opencode,antigravity

# Install locally inside your current research/paper repository (.claude/skills, .cursor/skills, etc.)
npx academic-humanizer-for-research install --project --target claude,cursor
```

Or install globally from this repository or npm:

```bash
npm install -g academic-humanizer-for-research
academic-humanizer install --all
```

Other useful CLI commands:

```bash
academic-humanizer list      # Check which coding agent IDEs have the skill installed
academic-humanizer path      # Print paths to SKILL.md, humanizer.skill, and plugin.json
academic-humanizer uninstall # Remove the skill from selected targets
```

---

### 2. Install as a Claude Plugin or `.skill` Bundle

#### Option A: Claude Code Plugin (from local repo or GitHub)
```bash
# Load directly from this cloned repo
claude --plugin-dir /path/to/humanizer

# Or copy the skill directly into Claude Code's skills directory
mkdir -p ~/.claude/skills/academic-humanizer-for-research
cp -r skills/academic-humanizer-for-research/* ~/.claude/skills/academic-humanizer-for-research/
```

#### Option B: Import `humanizer.skill` in Claude
This repo includes [`humanizer.skill`](humanizer.skill) at the root. You can upload/import `humanizer.skill` directly in **Claude** (Skills / Plugins settings) or extract it into your skills directory:

```bash
unzip humanizer.skill -d ~/.claude/skills/
```

---

### 3. Manual Install for Any Coding Agent IDE

Because `academic-humanizer-for-research` follows the open `SKILL.md` standard, you can copy [`skills/academic-humanizer-for-research/`](skills/academic-humanizer-for-research/) into your IDE's skill directory or point your agent's system prompt at `SKILL.md`:

| Coding Agent / IDE | Global Skill Path | Project-Local Path |
| :--- | :--- | :--- |
| **Claude Code** | `~/.claude/skills/academic-humanizer-for-research/` | `.claude/skills/academic-humanizer-for-research/` |
| **OpenAI Codex CLI** | `~/.codex/skills/academic-humanizer-for-research/` | `.codex/skills/academic-humanizer-for-research/` |
| **Cursor** | `~/.cursor/skills/academic-humanizer-for-research/` | `.cursor/skills/academic-humanizer-for-research/` |
| **Windsurf** | `~/.codeium/windsurf/skills/academic-humanizer-for-research/` | `.windsurf/skills/academic-humanizer-for-research/` |
| **OpenCode** | `~/.config/opencode/skills/academic-humanizer-for-research/` | `.opencode/skills/academic-humanizer-for-research/` |
| **Antigravity / Gemini CLI** | `~/.gemini/config/skills/academic-humanizer-for-research/` | `.gemini/skills/academic-humanizer-for-research/` |
| **Universal (Multi-IDE)** | `~/.agents/skills/academic-humanizer-for-research/` | `.agents/skills/academic-humanizer-for-research/` |
| **MorphMind / Custom** | Point agent system prompt at `skills/academic-humanizer-for-research/SKILL.md` | Same |

---

## Usage

Invoke the slash command in your coding agent IDE and pass a manuscript section, LaTeX file, rebuttal, or grant proposal:

```text
/academic-humanizer-for-research
[paste a section, or point at main.tex / sections/introduction.tex]
```

### Advanced Prompts

- **Match your own writing voice + target venue:**
  ```text
  /academic-humanizer-for-research
  Edit sections/method.tex. Match my voice from prior_paper.pdf. Target venue: NeurIPS.
  ```
- **Audit-only mode (no edits yet, full diagnostic report):**
  ```text
  /academic-humanizer-for-research
  Mode: Audit-only. Inspect sections/discussion.tex for AI tells and unbacked claims.
  ```
- **Grant proposal mode (NSF / NIH):**
  ```text
  /academic-humanizer-for-research
  Document type: NIH R01 Specific Aims. Review specific_aims.md using Layer 6.
  ```
- **Reviewer rebuttal:**
  ```text
  /academic-humanizer-for-research
  Edit rebuttal.md. Keep all reviewer quotes, table numbers, and statistical tests exact.
  ```

---

## See It Work

### Research Paper Abstract / Introduction

> **Before (AI tells + over-claim):**
> In recent years, graph representation learning has attracted increasing attention. In this paper, we propose a novel method and demonstrate through extensive experiments that it significantly outperforms existing approaches, paving the way for a new paradigm. To the best of our knowledge, this is the first work to delve into this crucial problem.

> **After (Academic Humanizer):**
> Existing graph methods for imbalanced node classification reweight the loss but ignore label noise. We add a noise-aware reweighting term and evaluate it on three citation benchmarks, where it improves minority-class F1 by 3-6 points over focal loss while leaving majority-class accuracy within 1 point.

**What changed:** Removed the formulaic opener, `"novel"`, `"extensive"`, unquantified `"significantly"`, `"paving the way"`, and `"to the best of our knowledge"`; downgraded `"demonstrate"` to `"evaluate"`; attached a concrete range and comparator; preserved every factual claim.

See [`skills/academic-humanizer-for-research/examples/before-after.md`](skills/academic-humanizer-for-research/examples/before-after.md) for full **NIH Specific Aims** and **NSF CAREER Project Summary** transformations.

---

## How It Works (6-Layer SCFL Architecture)

Every edit runs top-down in **Structure → Clarity → Flow → Language** order:

1. **Layer 1 — General & 2025–2026 Frontier AI-Tell Catalog:** Eliminates classic tells (*delve, underscore, tapestry*, `-ing` tails, em-dashes, rule-of-three padding) and 2025–2026 RLHF tells (strawman negation pivots like *"not just X, but Y"*, staccato fragments, false agency, formatting drift).
2. **Layer 2 — Academic AI Tells & A\* Desk-Rejection Triggers:** Fixes over-claiming verbs, significance hype, empty intensifiers, novelty padding, formulaic openers, connective overuse, citation dumping, and annotated-bibliography Related Work.
3. **Layer 3 — Disciplinary Shield:** Protects legitimate scholarly prose—Hyland's ~3:1 hedge-to-booster balance, verbatim operational terminology, Williams's legitimate passive voice and nominalizations, plural `"we"`, and exact numbers/equations/LaTeX/citations.
4. **Layer 4 — Positive Craft Routing & Claim-Evidence Discipline:** Applies OCAR/LDR/LD macro-structures, the 75/25 paragraph rule, Gopen & Swan's Topic-to-Stress relays, and verifies every empirical claim against its data.
5. **Layer 5 — Voice & A\* Venue Calibration:** Distills a 6-axis writer profile from supplied prior papers and calibrates to *Nature/Science/Cell*, NeurIPS/ICML/ICLR/IEEE/ACM, AMJ/ASR/APSR, or Humanities venues.
6. **Layer 6 — Funding-Proposal Mode (NSF, NIH):** Preserves vision and ambition while enforcing first-3-pages primacy, parallel outcome-framed aims, and **Claim ↔ Feasibility** backing.

Before returning output, a mandatory **Final Integrity Gate** checks for zero residual AI templates, zero claim mutation, and zero invented numbers/DOIs (emitting a **Gap Alert** if any claim lacks an anchor).

---

## Ethics & Disclosure

This tool is an editing aid for clarity, structure, and scholarly voice. It does **not** generate findings, invent data, or alter citations, and it is **not** designed to evade AI-use detection. Using it does not remove your obligation to disclose AI assistance—always comply with the disclosure policies of **ICMJE**, **Springer Nature**, **Elsevier**, **IEEE**, **COPE**, and your target venue.

---

## Acknowledgments & License

- Built on [blader/humanizer](https://github.com/blader/humanizer) (MIT) and informed by [koaeraser/ARMS](https://github.com/koaeraser/ARMS).
- Licensed under the [MIT License](LICENSE).
