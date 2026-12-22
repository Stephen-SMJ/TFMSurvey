# Contributing to TFMSurvey

Thank you for helping keep **TFMSurvey** accurate, up to date, and comprehensive!

## What You Can Contribute

- **New papers** on Tabular Foundation Models (pretraining, architectures, inference/adaptation, mechanistic interpretability, temporal/relational extensions, benchmarks, or reliability audits).
- **Updated venues** (e.g., an arXiv preprint accepted at ICML, NeurIPS, ICLR, KDD, JMLR, TMLR, or Nature).
- **Verified resource links**: official GitHub repositories, HuggingFace checkpoints/datasets/Spaces, or benchmark leaderboards.
- **Corrections**: typos, misclassified papers, author names, or broken links.

## Entry Format

Please follow the existing numbered list format in `README.md`:

```markdown
N. **ShortName**: **"Exact Paper Title"**. *First Author et al.* **Venue Year**. [[Paper](https://...)] [[GitHub](https://...)] [[HF](https://...)]
```

When adding a new entry:

1. Place it under the most appropriate section and subsection (ordered roughly chronologically within each subsection).
2. Verify that every URL resolves cleanly and points to the **official** paper, repository, or model hub card (do not link unofficial mirrors or repos from merely cited baselines).
3. If adding a **flagship model** to the summary table, also update the corresponding row in `## 🏆 List of Tabular Foundation Models`.
4. Optionally add the BibTeX entry to `bibtex/references.bib`.

## Pull Request Checklist

- [ ] Paper title, first author, venue, and year match the official publication or arXiv record.
- [ ] All newly added links (`Paper`, `GitHub`, `HF`, `Leaderboard`) have been checked and work.
- [ ] Formatting matches existing entries in `README.md`.
- [ ] One concise summary line is added under `## 📅 Update Log` (for substantive additions).
