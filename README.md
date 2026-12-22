<h1 align="center">Tabular Foundation Models: A Survey</h1>

<p align="center">
  <a href="https://stephen-smj.github.io/TFMSurvey/"><img src="https://img.shields.io/badge/Website-Interactive_Hub-A51C30?style=flat-square" alt="Website"/></a>
  <a href="https://awesome.re"><img src="https://img.shields.io/badge/Awesome-TFM_Survey-A51C30?style=flat-square" alt="Awesome"/></a>
  <img src="https://img.shields.io/badge/PolyU-Survey_2026-A51C30?style=flat-square" alt="PolyU Survey"/>
  <img src="https://img.shields.io/badge/Papers-184%2B-1E5AA8?style=flat-square" alt="Papers"/>
  <img src="https://img.shields.io/badge/Flagship_Models-37-2E7D32?style=flat-square" alt="Models"/>
  <img src="https://img.shields.io/badge/License-MIT-blue?style=flat-square" alt="License"/>
  <a href="CONTRIBUTING.md"><img src="https://img.shields.io/badge/PRs-Welcome-brightgreen?style=flat-square" alt="PRs Welcome"/></a>
</p>

<p align="center">
  <img src="assets/fig1_evolution_tree.png" alt="Evolution of Tabular Foundation Models (2022–2026)" width="96%"/>
</p>
<p align="center"><em><b>Figure 1:</b> Four research streams in Tabular Foundation Models (2022–2026): Semantic &amp; LLM, Real-Table &amp; Hybrid, Synthetic Prior ICL, and Joint / Generative &amp; Hypernet.</em></p>

> A curated collection of papers, open-source repositories, model checkpoints, benchmarks, and resources for **Tabular Foundation Models (TFMs)**.
>
> The taxonomy and paper organization follow our survey **"Tabular Foundation Models: A Survey"** (The Hong Kong Polytechnic University, December 2026) — [[Website](https://stephen-smj.github.io/TFMSurvey/)] [[Paper / arXiv (Coming Soon)](#)] [[BibTeX](bibtex/references.bib)].
>
> Spot a missing paper, broken link, or new checkpoint? Please open an issue or submit a pull request following [CONTRIBUTING.md](CONTRIBUTING.md)!

## 🚀 News

- **[2026-12]** Launched the interactive **Project Website** (`index.html` / GitHub Pages) featuring a 6-figure zoomable visual gallery, 37-model explorer, benchmarks & research-gap hub, and searchable 184-paper bibliography with one-click BibTeX copy.
- **[2026-12]** Initial public release of the **TFMSurvey** repository accompanying *Tabular Foundation Models: A Survey* (**184** cited papers, **37** flagship models across four streams, **76** papers with verified GitHub repos, **23** with HuggingFace checkpoints/spaces/leaderboards).
- **[2026-12]** Completed primary-PDF verification across **52** core anchor papers (30 formally published, 20 arXiv technical reports, 1 NeurIPS 2026 camera-ready, 1 Just Accepted) and curated traceable BibTeX in [`bibtex/references.bib`](bibtex/references.bib).

## 📝 Citation

If you find this survey or curated resource list useful for your research, please consider citing:

```bibtex
@article{tfmsurvey2026,
  title   = {Tabular Foundation Models: A Survey},
  author  = {The Hong Kong Polytechnic University TFM Survey Team},
  journal = {Survey Draft},
  year    = {2026}
}
```

## Table of Contents

- [News](#news)
- [Citation](#citation)
- [Taxonomy Overview](#taxonomy-overview)
- [List of Tabular Foundation Models](#list-of-tabular-foundation-models)
- [Benchmarks, Leaderboards & Open-Source Ecosystem](#benchmarks-leaderboards--open-source-ecosystem)
  - [Major Benchmarks & Evaluation Suites](#major-benchmarks--evaluation-suites)
  - [Open-Source Libraries & Toolkits](#open-source-libraries--toolkits)
- [Paper List](#paper-list)
  - [1. Theoretical Foundations & In-Context Learning](#1-theoretical-foundations--in-context-learning)
  - [2. Pretraining Paradigms & Inductive Bias](#2-pretraining-paradigms--inductive-bias)
    - [2.1 Synthetic Task Priors & Observation Realism](#21-synthetic-task-priors--observation-realism)
    - [2.2 Real-Table Self-Supervision, Masked Modeling & Cross-Table Transfer](#22-real-table-self-supervision-masked-modeling--cross-table-transfer)
    - [2.3 Training Curricula, Continuation & Attribution Diagnostics](#23-training-curricula-continuation--attribution-diagnostics)
  - [3. Model Architectures & Mechanistic Interpretability](#3-model-architectures--mechanistic-interpretability)
    - [3.1 Frontier TFM Backbones (Row-Token, Cell-Axial & Row-Compression)](#31-frontier-tfm-backbones-row-token-cell-axial--row-compression)
    - [3.2 Sub-Quadratic, Equivariant & Compact Architectures](#32-sub-quadratic-equivariant--compact-architectures)
    - [3.3 Semantic, Text-Rich & Multimodal Tabular Models](#33-semantic-text-rich--multimodal-tabular-models)
    - [3.4 Mechanistic Interpretability & Emergent Algorithms](#34-mechanistic-interpretability--emergent-algorithms)
  - [4. Inference, Adaptation & Test-Time Compute](#4-inference-adaptation--test-time-compute)
    - [4.1 Context Selection, Retrieval Localization & Compression](#41-context-selection-retrieval-localization--compression)
    - [4.2 Hypernetwork Weight Generation & Distillation](#42-hypernetwork-weight-generation--distillation)
    - [4.3 Gradient Fine-Tuning & Alignment](#43-gradient-fine-tuning--alignment)
    - [4.4 Test-Time Compute Scaling & Serving Efficiency](#44-test-time-compute-scaling--serving-efficiency)
  - [5. Task Extensions, Structured Modalities & Applications](#5-task-extensions-structured-modalities--applications)
    - [5.1 Distributional, Many-Class, Imputation, Causal & Generative Modeling](#51-distributional-many-class-imputation-causal--generative-modeling)
    - [5.2 Temporal Forecasting, Concept Drift & Streams](#52-temporal-forecasting-concept-drift--streams)
    - [5.3 Relational Databases & Graph-Structured Tables](#53-relational-databases--graph-structured-tables)
    - [5.4 Domain Applications (Healthcare, Science, Finance & Industry)](#54-domain-applications-healthcare-science-finance--industry)
  - [6. Evaluation, Benchmarks & Probabilistic Reliability](#6-evaluation-benchmarks--probabilistic-reliability)
    - [6.1 Benchmarks & Living Leaderboards](#61-benchmarks--living-leaderboards)
    - [6.2 Empirical Analyses, Scaling & Contamination Audits](#62-empirical-analyses-scaling--contamination-audits)
    - [6.3 Calibration, Uncertainty & Conformal Prediction](#63-calibration-uncertainty--conformal-prediction)
  - [7. Related Surveys & Classic Tabular Baselines](#7-related-surveys--classic-tabular-baselines)
    - [7.1 Related Surveys & Methodology](#71-related-surveys--methodology)
    - [7.2 Classic Tabular Learners & Baselines](#72-classic-tabular-learners--baselines)
- [Contributing](#contributing)
- [Acknowledgments](#acknowledgments)
- [Update Log](#update-log)

## 🧭 Taxonomy Overview

To compare heterogeneous tabular foundation models on a common footing without conflating prior design, architectural inductive bias, and inference-time compute, our survey organizes the field along **four design axes** and **six auditable system components**:

1. **Axis I — Inductive Bias:** *(1) Data source* (synthetic priors, real tables, hybrid) and *(2) Task & objective* (fixed target, random-column SSL, masked joint modeling).
2. **Axis II — Architecture:** *(3) Input encoding* (row tokens, cell tokens, semantic/LM encoders) and *(4) Interaction topology* (row attention, 2D cell-axial, hierarchical row compression / ISAB).
3. **Axis III — Inference:** *(5) Adaptation & compute allocation* (frozen ICL, retrieval localization, weight generation, fine-tuning, test-time compute).
4. **Axis IV — Tasks & Reliability:** *(6) Output & calibration* (point prediction, predictive densities, post-hoc calibration, subgroup coverage).

<p align="center">
  <img src="assets/fig3_taxonomy.png" alt="Four design axes and six auditable system components of Tabular Foundation Models" width="96%"/>
</p>
<p align="center"><em><b>Figure 2:</b> Four design axes and six auditable system components unifying TFM research.</em></p>

## 🏆 List of Tabular Foundation Models

Overview of **37** representative models across the four research streams in the evolution tree above. *Link abbreviations:* `Paper` = publication/preprint · `GH` = GitHub repo · `HF` / `HF-C` / `HF-R` / `HF-M` = HuggingFace weights (classifier / regressor / mini) · `Ext` / `Nano` / `Client` / `Train` = companion repo · `Demo` = HuggingFace Space.

<table>
<thead>
  <tr>
    <th align="center">Stream</th>
    <th align="center">Model</th>
    <th align="center">Venue / Year</th>
    <th align="center">Params / Scale</th>
    <th align="center">Pretraining Source</th>
    <th align="center">Architecture</th>
    <th align="center">Access</th>
    <th align="center">Links</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td align="center" rowspan="16"><b>Synthetic Prior ICL</b></td>
    <td align="left"><b>PFN</b></td>
    <td align="center">ICLR 2022</td>
    <td align="center">Small</td>
    <td align="center">Synth (GP/BNN)</td>
    <td align="center">Row-token TF</td>
    <td align="center">Open</td>
    <td align="center"><a href="https://openreview.net/forum?id=KSugKcbNf9">Paper</a> · <a href="https://github.com/automl/TransformersCanDoBayesianInference">GH</a> · <a href="https://huggingface.co/spaces/samuelinferences/transformers-can-do-bayesian-inference">Demo</a></td>
  </tr>
  <tr>
    <td align="left"><b>TabPFN v1</b></td>
    <td align="center">ICLR 2023</td>
    <td align="center">26M · ≤1K×100</td>
    <td align="center">Synth (SCM+BNN)</td>
    <td align="center">Row-token TF</td>
    <td align="center">Open</td>
    <td align="center"><a href="https://openreview.net/forum?id=cp5PvcI6w8_">Paper</a> · <a href="https://github.com/automl/TabPFN">GH</a> · <a href="https://huggingface.co/spaces/TabPFN/TabPFNPrediction">Demo</a></td>
  </tr>
  <tr>
    <td align="left"><b>Drift-Resilient TabPFN</b></td>
    <td align="center">NeurIPS 2024</td>
    <td align="center">Small · Temporal</td>
    <td align="center">Synth (drift SCM)</td>
    <td align="center">Row-token TF</td>
    <td align="center">Open</td>
    <td align="center"><a href="https://proceedings.neurips.cc/paper_files/paper/2024/hash/b2e2774c8e76afe191b5bf518f5cb727-Abstract-Conference.html">Paper</a> · <a href="https://github.com/automl/Drift-Resilient_TabPFN">GH</a></td>
  </tr>
  <tr>
    <td align="left"><b>TabPFN v2</b></td>
    <td align="center">Nature 2025</td>
    <td align="center">7M / 11M · ≤10K×500</td>
    <td align="center">Synth (100M SCM)</td>
    <td align="center">2D cell-axial</td>
    <td align="center">Open</td>
    <td align="center"><a href="https://www.nature.com/articles/s41586-024-08328-6">Paper</a> · <a href="https://github.com/PriorLabs/TabPFN">GH</a> · <a href="https://huggingface.co/Prior-Labs/TabPFN-v2-clf">HF-C</a> · <a href="https://huggingface.co/Prior-Labs/TabPFN-v2-reg">HF-R</a></td>
  </tr>
  <tr>
    <td align="left"><b>TabICL</b></td>
    <td align="center">ICML 2025</td>
    <td align="center">~27M · 500K rows</td>
    <td align="center">Synth (SCM, 60K)</td>
    <td align="center">Col ISAB → Row → ICL</td>
    <td align="center">Open</td>
    <td align="center"><a href="https://proceedings.mlr.press/v267/qu25d.html">Paper</a> · <a href="https://github.com/soda-inria/tabicl">GH</a> · <a href="https://huggingface.co/jingang/TabICL">HF</a></td>
  </tr>
  <tr>
    <td align="left"><b>TabPFN-2.5</b></td>
    <td align="center">arXiv 2025</td>
    <td align="center">11M / 10M · 100K×2K</td>
    <td align="center">Synth (+Real FT)</td>
    <td align="center">Enhanced 2D cell-axial</td>
    <td align="center">NC / Open</td>
    <td align="center"><a href="https://arxiv.org/abs/2511.08667">Paper</a> · <a href="https://github.com/PriorLabs/TabPFN">GH</a> · <a href="https://github.com/PriorLabs/tabpfn-extensions">Ext</a> · <a href="https://huggingface.co/Prior-Labs/tabpfn_2_5">HF</a></td>
  </tr>
  <tr>
    <td align="left"><b>Mitra</b></td>
    <td align="center">NeurIPS 2025</td>
    <td align="center">72M · Med</td>
    <td align="center">Synth (SCM+Trees)</td>
    <td align="center">2D cell-axial</td>
    <td align="center">Open wts</td>
    <td align="center"><a href="https://proceedings.neurips.cc/paper_files/paper/2025/hash/177d68f4adef163b7b123b5c5adb3c60-Abstract-Conference.html">Paper</a> · <a href="https://github.com/autogluon/autogluon">GH</a> · <a href="https://huggingface.co/autogluon/mitra-classifier">HF-C</a> · <a href="https://huggingface.co/autogluon/mitra-regressor">HF-R</a></td>
  </tr>
  <tr>
    <td align="left"><b>O'Prior</b></td>
    <td align="center">arXiv 2026</td>
    <td align="center">Small · Shift-aware</td>
    <td align="center">Synth (shift SCM)</td>
    <td align="center">2D cell-axial</td>
    <td align="center">Open</td>
    <td align="center"><a href="https://arxiv.org/abs/2605.18971">Paper</a> · <a href="https://github.com/automl/TFM-Playground">GH</a></td>
  </tr>
  <tr>
    <td align="left"><b>TabPFN-3</b></td>
    <td align="center">arXiv 2026</td>
    <td align="center">53M / 58M · 1M×200</td>
    <td align="center">Synth (extended)</td>
    <td align="center">Row-comp + 1-KV MQA</td>
    <td align="center">API / NC</td>
    <td align="center"><a href="https://arxiv.org/abs/2605.13986">Paper</a> · <a href="https://github.com/PriorLabs/TabPFN">GH</a> · <a href="https://github.com/PriorLabs/tabpfn-client">Client</a> · <a href="https://huggingface.co/Prior-Labs/tabpfn_3">HF</a></td>
  </tr>
  <tr>
    <td align="left"><b>TabICLv2</b></td>
    <td align="center">ICML 2026</td>
    <td align="center">~28M · 1M rows</td>
    <td align="center">Synth (Muon)</td>
    <td align="center">Early-y + QASSMax</td>
    <td align="center">Open</td>
    <td align="center"><a href="https://proceedings.mlr.press/v306/qu26a.html">Paper</a> · <a href="https://github.com/soda-inria/tabicl">GH</a> · <a href="https://github.com/soda-inria/nanotabicl">Nano</a></td>
  </tr>
  <tr>
    <td align="left"><b>Mitra-v2</b></td>
    <td align="center">arXiv 2026</td>
    <td align="center">Scaled</td>
    <td align="center">Synth (refined)</td>
    <td align="center">Row-comp / 2D</td>
    <td align="center">Open wts</td>
    <td align="center"><a href="https://arxiv.org/abs/2609.04540">Paper</a> · <a href="https://github.com/autogluon/autogluon">GH</a> · <a href="https://huggingface.co/autogluon/mitra-classifier-2">HF-C</a> · <a href="https://huggingface.co/autogluon/mitra-regressor-2">HF-R</a></td>
  </tr>
  <tr>
    <td align="left"><b>TabPFN-3.5</b></td>
    <td align="center">arXiv 2026</td>
    <td align="center">220M / 84M · 1M×6K</td>
    <td align="center">Synth (non-IID)</td>
    <td align="center">Gen-3 + Fast/Plus</td>
    <td align="center">API / NC</td>
    <td align="center"><a href="https://arxiv.org/abs/2609.17895">Paper</a> · <a href="https://github.com/PriorLabs/TabPFN">GH</a> · <a href="https://huggingface.co/Prior-Labs/tabpfn_3_5">HF</a></td>
  </tr>
  <tr>
    <td align="left"><b>TabAbax</b></td>
    <td align="center">arXiv 2026</td>
    <td align="center">29M / 30M · Large</td>
    <td align="center">Synth (Dirichlet)</td>
    <td align="center">Fourier + 2-pass Col–Row</td>
    <td align="center">Open</td>
    <td align="center"><a href="https://arxiv.org/abs/2611.00562">Paper</a> · <a href="https://github.com/tababax-research/TabAbax">GH</a> · <a href="https://huggingface.co/tababax-ai/TabAbax">HF</a></td>
  </tr>
  <tr>
    <td align="left"><b>TabFM</b></td>
    <td align="center">arXiv 2026</td>
    <td align="center">400M · Large</td>
    <td align="center">Synth (SCM)</td>
    <td align="center">2-stg ISAB + RoPE + CLS</td>
    <td align="center">Open wts</td>
    <td align="center"><a href="https://arxiv.org/abs/2609.37959">Paper</a> · <a href="https://github.com/google-research/tabfm">GH</a> · <a href="https://huggingface.co/google/tabfm-1.1.0-pytorch">HF</a></td>
  </tr>
  <tr>
    <td align="left"><b>Kumo Tabular</b></td>
    <td align="center">arXiv 2026</td>
    <td align="center">27–214M · 150M cells</td>
    <td align="center">Synth (3-stage)</td>
    <td align="center">Interleaved Col–Row + GQA</td>
    <td align="center">Open</td>
    <td align="center"><a href="https://arxiv.org/abs/2611.23001v1">Paper</a> · <a href="https://github.com/NVIDIA/structured-data-models">GH</a> · <a href="https://huggingface.co/nvidia/Kumo-Tabular">HF</a></td>
  </tr>
  <tr>
    <td align="left"><b>Seldon</b></td>
    <td align="center">arXiv 2026</td>
    <td align="center">27M / 213M</td>
    <td align="center">Synth (private)</td>
    <td align="center">Interleaved Col–Row ISAB</td>
    <td align="center">Open / API</td>
    <td align="center"><a href="https://arxiv.org/abs/2611.32257v1">Paper</a> · <a href="https://huggingface.co/Neuralk-AI/seldon">HF</a> · <a href="https://huggingface.co/Neuralk-AI/seldon-mini">HF-M</a></td>
  </tr>
  <tr>
    <td align="center" rowspan="7"><b>Real-Table & Hybrid</b></td>
    <td align="left"><b>TransTab</b></td>
    <td align="center">NeurIPS 2022</td>
    <td align="center">Cross-table</td>
    <td align="center">Real tables</td>
    <td align="center">Modular col encoder</td>
    <td align="center">Open</td>
    <td align="center"><a href="https://proceedings.neurips.cc/paper_files/paper/2022/hash/1377f76686d56439a2bd7a91859972f5-Abstract-Conference.html">Paper</a> · <a href="https://github.com/RyanWangZf/transtab">GH</a></td>
  </tr>
  <tr>
    <td align="left"><b>STUNT</b></td>
    <td align="center">ICLR 2023</td>
    <td align="center">Few-shot</td>
    <td align="center">Self-gen real</td>
    <td align="center">Proto / masked SSL</td>
    <td align="center">Open</td>
    <td align="center"><a href="https://openreview.net/forum?id=_xlsjehDvlY">Paper</a> · <a href="https://github.com/jaehyun513/STUNT">GH</a></td>
  </tr>
  <tr>
    <td align="left"><b>XTab</b></td>
    <td align="center">ICML 2023</td>
    <td align="center">Cross-table</td>
    <td align="center">Real (AutoML)</td>
    <td align="center">Shared backbone + featurizer</td>
    <td align="center">Open</td>
    <td align="center"><a href="https://proceedings.mlr.press/v202/zhu23k.html">Paper</a> · <a href="https://github.com/BingzhaoZhu/XTab">GH</a></td>
  </tr>
  <tr>
    <td align="left"><b>UniTabE</b></td>
    <td align="center">ICLR 2024</td>
    <td align="center">Cross-table</td>
    <td align="center">Real (universal)</td>
    <td align="center">Universal tab encoder</td>
    <td align="center">Open</td>
    <td align="center"><a href="https://openreview.net/forum?id=6LLho5X6xV">Paper</a> · <a href="https://github.com/OldBirdAZ/UniTabE">GH</a></td>
  </tr>
  <tr>
    <td align="left"><b>Real-TabPFN</b></td>
    <td align="center">arXiv 2025</td>
    <td align="center">7–11M</td>
    <td align="center">Synth → Real FT</td>
    <td align="center">TabPFN v2 backbone</td>
    <td align="center">Open</td>
    <td align="center"><a href="https://arxiv.org/abs/2507.03971">Paper</a> · <a href="https://github.com/PriorLabs/TabPFN">GH</a> · <a href="https://huggingface.co/Prior-Labs/TabPFN-v2-clf">HF</a></td>
  </tr>
  <tr>
    <td align="left"><b>TabDPT</b></td>
    <td align="center">NeurIPS 2025</td>
    <td align="center">78M · Scalable</td>
    <td align="center">Real (123T, 2B cells)</td>
    <td align="center">Row-token TF + k-NN</td>
    <td align="center">Open</td>
    <td align="center"><a href="https://proceedings.neurips.cc/paper_files/paper/2025/hash/fc0e3f908a2116ba529ad0a1530a3675-Abstract-Conference.html">Paper</a> · <a href="https://github.com/layer6ai-labs/TabDPT-inference">GH</a> · <a href="https://github.com/layer6ai-labs/TabDPT-training">Train</a> · <a href="https://huggingface.co/Layer6/TabDPT">HF</a></td>
  </tr>
  <tr>
    <td align="left"><b>TabDPT-Turbo</b></td>
    <td align="center">arXiv 2026</td>
    <td align="center">78M · Long ctx</td>
    <td align="center">Real (scaled)</td>
    <td align="center">Fast row-token ICL</td>
    <td align="center">Open</td>
    <td align="center"><a href="https://arxiv.org/abs/2608.01400">Paper</a> · <a href="https://github.com/layer6ai-labs/TabDPT-inference">GH</a></td>
  </tr>
  <tr>
    <td align="center" rowspan="9"><b>Semantic & LLM</b></td>
    <td align="left"><b>LIFT</b></td>
    <td align="center">NeurIPS 2022</td>
    <td align="center">LLM-based</td>
    <td align="center">Real (text-prompt)</td>
    <td align="center">LM fine-tuning</td>
    <td align="center">Open</td>
    <td align="center"><a href="https://proceedings.neurips.cc/paper_files/paper/2022/hash/4ce7fe1d2730f53cb3857032952cd1b8-Abstract-Conference.html">Paper</a> · <a href="https://github.com/UW-Madison-Lee-Lab/LanguageInterfacedFineTuning">GH</a></td>
  </tr>
  <tr>
    <td align="left"><b>TabLLM</b></td>
    <td align="center">AISTATS 2023</td>
    <td align="center">Few-shot LLM</td>
    <td align="center">Real (serialized)</td>
    <td align="center">Prompted LLM</td>
    <td align="center">Open</td>
    <td align="center"><a href="https://proceedings.mlr.press/v206/hegselmann23a.html">Paper</a> · <a href="https://github.com/clinicalml/TabLLM">GH</a></td>
  </tr>
  <tr>
    <td align="left"><b>CARTE</b></td>
    <td align="center">ICML 2024</td>
    <td align="center">Graph + LM</td>
    <td align="center">Real (KB + text)</td>
    <td align="center">Star-graph attention</td>
    <td align="center">Open</td>
    <td align="center"><a href="https://proceedings.mlr.press/v235/kim24d.html">Paper</a> · <a href="https://github.com/soda-inria/carte">GH</a></td>
  </tr>
  <tr>
    <td align="left"><b>GTL</b></td>
    <td align="center">KDD 2024</td>
    <td align="center">LLM-based</td>
    <td align="center">Real (instruction)</td>
    <td align="center">Generative LLM</td>
    <td align="center">Open</td>
    <td align="center"><a href="https://doi.org/10.1145/3637528.3671975">Paper</a> · <a href="https://github.com/microsoft/Industrial-Foundation-Models">GH</a></td>
  </tr>
  <tr>
    <td align="left"><b>TabuLa-8B</b></td>
    <td align="center">NeurIPS 2024</td>
    <td align="center">8B (Llama-3)</td>
    <td align="center">Real (T4 / 1.6M T)</td>
    <td align="center">Packed-row LLM</td>
    <td align="center">Open</td>
    <td align="center"><a href="https://proceedings.neurips.cc/paper_files/paper/2024/hash/4fd5cfd2e31bebbccfa5ffa354c04bdc-Abstract-Conference.html">Paper</a> · <a href="https://github.com/mlfoundations/rtfm">GH</a> · <a href="https://huggingface.co/mlfoundations/tabula-8b">HF</a></td>
  </tr>
  <tr>
    <td align="left"><b>MachineLearningLM</b></td>
    <td align="center">arXiv 2025</td>
    <td align="center">LLM · Many-shot</td>
    <td align="center">Synth SCM + warm-start</td>
    <td align="center">Serialized many-shot LLM</td>
    <td align="center">Open</td>
    <td align="center"><a href="https://arxiv.org/abs/2509.06806">Paper</a> · <a href="https://github.com/HaoAreYuDong/MachineLearningLM">GH</a> · <a href="https://huggingface.co/MachineLearningLM">HF</a></td>
  </tr>
  <tr>
    <td align="left"><b>TabSTAR</b></td>
    <td align="center">NeurIPS 2025</td>
    <td align="center">47M · Text-rich</td>
    <td align="center">Real (text+num)</td>
    <td align="center">Unfrozen E5 + target tok</td>
    <td align="center">Open</td>
    <td align="center"><a href="https://proceedings.neurips.cc/paper_files/paper/2025/hash/faf6e23e198314c7728eaa6ac44ae079-Abstract-Conference.html">Paper</a> · <a href="https://github.com/alanarazi7/TabSTAR">GH</a> · <a href="https://huggingface.co/alana89/TabSTAR">HF</a></td>
  </tr>
  <tr>
    <td align="left"><b>ConTextTab</b></td>
    <td align="center">NeurIPS 2025</td>
    <td align="center">172M / 16M</td>
    <td align="center">Real (T4, 3M T)</td>
    <td align="center">Modality emb + 2D H/V</td>
    <td align="center">Open</td>
    <td align="center"><a href="https://proceedings.neurips.cc/paper_files/paper/2025/hash/d807e7678ba3afd3a904f4af52819e77-Abstract-Conference.html">Paper</a> · <a href="https://github.com/SAP-samples/contexttab">GH</a> · <a href="https://huggingface.co/SAP/sap-rpt-1-oss">HF</a></td>
  </tr>
  <tr>
    <td align="left"><b>MultiModalPFN</b></td>
    <td align="center">arXiv 2026</td>
    <td align="center">Multimodal</td>
    <td align="center">Synth + MM</td>
    <td align="center">PFN + MM encoders</td>
    <td align="center">Open</td>
    <td align="center"><a href="https://openaccess.thecvf.com/content/CVPR2026/html/Kim_MultiModalPFN_Extending_Prior-Data_Fitted_Networks_for_Multimodal_Tabular_Learning_CVPR_2026_paper.html">Paper</a> · <a href="https://github.com/too-z/MultiModalPFN">GH</a></td>
  </tr>
  <tr>
    <td align="center" rowspan="5"><b>Joint / Gen. & Hypernet</b></td>
    <td align="left"><b>HyperFast</b></td>
    <td align="center">AAAI 2024</td>
    <td align="center">Hypernet</td>
    <td align="center">Real (meta-trained)</td>
    <td align="center">Support → target MLP</td>
    <td align="center">Open</td>
    <td align="center"><a href="https://doi.org/10.1609/aaai.v38i10.28988">Paper</a> · <a href="https://github.com/AI-sandbox/HyperFast">GH</a></td>
  </tr>
  <tr>
    <td align="left"><b>MotherNet</b></td>
    <td align="center">ICLR 2025</td>
    <td align="center">89M · ≤5K</td>
    <td align="center">Synth (SCM+BNN)</td>
    <td align="center">Support TF → child MLP</td>
    <td align="center">Open</td>
    <td align="center"><a href="https://openreview.net/forum?id=6H4jRWKFc3">Paper</a> · <a href="https://github.com/microsoft/ticl">GH</a></td>
  </tr>
  <tr>
    <td align="left"><b>LimiX</b></td>
    <td align="center">arXiv 2025</td>
    <td align="center">16M · Broad</td>
    <td align="center">Synth SCMs</td>
    <td align="center">Dual-axis + mask tokens</td>
    <td align="center">Apache</td>
    <td align="center"><a href="https://arxiv.org/abs/2509.03505">Paper</a> · <a href="https://github.com/limix-ldm/LimiX">GH</a> · <a href="https://huggingface.co/stableai-org">HF</a></td>
  </tr>
  <tr>
    <td align="left"><b>LimiX-2</b></td>
    <td align="center">ICML 2026</td>
    <td align="center">13–406M · Joint</td>
    <td align="center">Synth SCMs (CCMM)</td>
    <td align="center">Contextual mech. net</td>
    <td align="center">Apache</td>
    <td align="center"><a href="https://arxiv.org/abs/2609.17488">Paper</a> · <a href="https://github.com/limix-ldm/LimiX">GH</a> · <a href="https://huggingface.co/stableai-org">HF</a></td>
  </tr>
  <tr>
    <td align="left"><b>TabFORGE</b></td>
    <td align="center">NeurIPS 2026</td>
    <td align="center">Generative</td>
    <td align="center">Synth + masked</td>
    <td align="center">Generative 2D TFM</td>
    <td align="center">Open</td>
    <td align="center"><a href="https://neurips.cc/virtual/2026/poster/149211">Paper</a> · <a href="https://github.com/SilenceX12138/TabFORGE">GH</a></td>
  </tr>
</tbody>
</table>

## 📊 Benchmarks, Leaderboards & Open-Source Ecosystem

### Major Benchmarks & Evaluation Suites

| Benchmark | Venue / Year | Scale | Regime / Split | Key Metrics | Links |
| :--- | :---: | :--- | :--- | :--- | :---: |
| **TabArena** | NeurIPS D&B 2025 | 51 tasks (≤100K) | Living IID; Def/Tun/Ens | Elo, AUC, NLL, RMSE | [Paper](https://proceedings.neurips.cc/paper_files/paper/2025/hash/1697e3fb412da11dc9488249f9e7bbc9-Abstract-Datasets_and_Benchmarks_Track.html) · [GitHub](https://github.com/autogluon/tabarena) · [Leaderboard](https://huggingface.co/spaces/TabArena/leaderboard) |
| **BeyondArena** | NeurIPS D&B 2026 | 142 tasks (≤1M+) | IID, Temporal, Grouped | Stratified Elo, win rate | [Paper](https://neurips.cc/virtual/2026/poster/139490) · [GitHub](https://github.com/TabArena/data-foundry) · [HF Dataset](https://huggingface.co/datasets/TabArena/BeyondArena) |
| **TALENT** | JMLR 2025 | 300+ (53 >10K) | Standardized IID | Acc, AUC, RMSE, time | [Paper](https://www.jmlr.org/papers/v26/25-0512.html) · [GitHub](https://github.com/LAMDA-Tabular/TALENT) |
| **TabReD** | ICLR 2025 | 8 industrial tables | Temporal vs. random | Rel. % vs. MLP | [Paper](https://proceedings.iclr.cc/paper_files/paper/2025/hash/571799482291411607c54984153190b0-Abstract-Conference.html) · [GitHub](https://github.com/yandex-research/tabred) |
| **ScoringBench** | arXiv 2026 | 101 reg tasks | Proper scoring suite | CRPS, energy, interval | [Paper](https://arxiv.org/abs/2603.29928) · [GitHub](https://github.com/jonaslandsgesell/ScoringBench) |
| **TabReliBench** | arXiv 2026 | 160 cls + 81 reg | Reliability meta-analysis | Brier, CRPS, subgrp cov. | [Paper](https://arxiv.org/abs/2610.13654) · [GitHub](https://github.com/Tianqi-Zhao/TabReliBench) |
| **Clinical Cal. Audit** | arXiv 2026 | 58 scen. + 4 cohorts | Known true risk (3–30%) | Calib. slope, ICI | [Paper](https://arxiv.org/abs/2610.39065) · [GitHub](https://github.com/ebrahimkhaled/tfm-calibration-reproducibility) |
| **RelBench** | NeurIPS D&B 2024 | 7 DBs (30 tasks) | Temporal entity splits | AUROC, MAE, MAP | [Paper](https://doi.org/10.52202/079017-0672) · [GitHub](https://github.com/snap-stanford/relbench) |
| **RelArena** | arXiv 2026 | Relational DBs | Open relational benchmark | AUROC, MAE + TabPFN-Rel | [Paper](https://arxiv.org/abs/2608.16319) · [GitHub](https://github.com/PriorLabs/relarena) · [TabPFN-Rel](https://github.com/PriorLabs/tabpfn-rel) |
| **GIFT-Eval** | arXiv 2024 | Multi-freq. TS | Rolling origin + cov. | CRPS, MASE, WQL | [Paper](https://arxiv.org/abs/2410.10393) · [GitHub](https://github.com/SalesforceAIResearch/gift-eval) |
| **fev-bench** | NeurIPS 2025/26 | Realistic TS suite | Covariates & multi-freq. | SQL, MASE, WQL | [Paper](https://neurips.cc/virtual/2026/poster/139547) · [GitHub](https://github.com/autogluon/fev) |

### Open-Source Libraries & Toolkits

| Library / Toolkit | Focus | Primary Maintainer | Links |
| :--- | :--- | :--- | :---: |
| **TabPFN** & Extensions | Official TabPFN v2/2.5/3/3.5 inference, extensions & client | Prior Labs | [TabPFN](https://github.com/PriorLabs/TabPFN) · [Extensions](https://github.com/PriorLabs/tabpfn-extensions) · [Client](https://github.com/PriorLabs/tabpfn-client) · [HF Org](https://huggingface.co/Prior-Labs) |
| **TabPFN-Time-Series** | Zero-shot univariate & covariate forecasting with TabPFN | Prior Labs | [GitHub](https://github.com/PriorLabs/tabpfn-time-series) |
| **TabICL** & **nanoTabICL** | Scalable open TabICL / TabICLv2 training & inference | Inria SODA | [TabICL](https://github.com/soda-inria/tabicl) · [nanoTabICL](https://github.com/soda-inria/nanotabicl) · [HF](https://huggingface.co/jingang/TabICL) |
| **AutoGluon** | Production AutoML integrating Mitra / Mitra-v2 & TFMs | Amazon / AutoGluon | [GitHub](https://github.com/autogluon/autogluon) · [Mitra-v2 Clf](https://huggingface.co/autogluon/mitra-classifier-2) · [Mitra-v2 Reg](https://huggingface.co/autogluon/mitra-regressor-2) |
| **LimiX** | Contextual mechanism networks & masked joint modeling | Stable AI / LimiX | [GitHub](https://github.com/limix-ldm/LimiX) · [HF Org](https://huggingface.co/stableai-org) |
| **NVIDIA Structured Data Models** | Kumo Tabular checkpoints & scalable training stack | NVIDIA | [GitHub](https://github.com/NVIDIA/structured-data-models) · [HF](https://huggingface.co/nvidia/Kumo-Tabular) |
| **TFM-Playground** | Controlled synthetic prior & shift ablations (O'Prior, etc.) | AutoML Freiburg | [GitHub](https://github.com/automl/TFM-Playground) |
| **PyTabKit** | Strong tuned baselines (RealMLP, TabM, TabR, GBDTs) | David Holzmüller et al. | [GitHub](https://github.com/dholzmueller/pytabkit) |
| **skrub** | Table preprocessing & feature preparation for dirty tables | Inria / skrub | [GitHub](https://github.com/skrub-data/skrub) |
| **TICL** (`microsoft/ticl`) | MotherNet, TabFlex & hypernetwork tabular ICL suite | Microsoft Research | [GitHub](https://github.com/microsoft/ticl) |
| **TALENT** | Unified deep tabular & TFM benchmarking toolbox | LAMDA-Tabular | [GitHub](https://github.com/LAMDA-Tabular/TALENT) |

## 📚 Paper List

Complete curated bibliography of all **184** works synthesized in *Tabular Foundation Models: A Survey* (**184** with verified paper links, **76** with official GitHub repositories, **23** with HuggingFace checkpoints/demos/datasets).

### 1. Theoretical Foundations & In-Context Learning

1. **PFN**: **"Transformers Can Do Bayesian Inference"**. *Samuel Müller et al.* **ICLR 2022**. [[Paper](https://openreview.net/forum?id=KSugKcbNf9)] [[GitHub](https://github.com/automl/TransformersCanDoBayesianInference)] [[Demo](https://huggingface.co/spaces/samuelinferences/transformers-can-do-bayesian-inference)]
2. **Statistical PFNs**: **"Statistical Foundations of Prior-Data Fitted Networks"**. *Thomas Nagler* **ICML 2023**. [[Paper](https://proceedings.mlr.press/v202/nagler23a.html)]
3. **In-context kernel regression**: **"Interpretable Tabular Foundation Models via In-Context Kernel Regression"**. *Ratmir Miftachov et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2602.02162)]
4. **TFM Generalization**: **"Understanding the Surprising Generalization Properties of Tabular Foundation Models"**. *Nour Shaheen et al.* **NeurIPS 2026**. [[Paper](https://neurips.cc/virtual/2026/poster/150354)]
5. **Inference Dynamics**: **"Is One Layer Enough? Understanding Inference Dynamics in Tabular Foundation Models"**. *Amir Rezaei Balef et al.* **ICML 2026**. [[Paper](https://proceedings.mlr.press/v306/balef26a.html)]
6. **Joint Predictive Inference**: **"Efficient Autoregressive Inference for Transformer Probabilistic Models"**. *Conor Hassan et al.* **ICLR 2026**. [[Paper](https://proceedings.iclr.cc/paper_files/paper/2026/hash/8c5111676c19e5945473acf20ad7026f-Abstract-Conference.html)]
7. **Transformer**: **"Attention Is All You Need"**. *Ashish Vaswani et al.* **NeurIPS 2017**. [[Paper](https://arxiv.org/abs/1706.03762)]
8. **Set Transformer**: **"Set Transformer: A Framework for Attention-based Permutation-Invariant Neural Networks"**. *Juho Lee et al.* **ICML 2019**. [[Paper](https://proceedings.mlr.press/v97/lee19d.html)]


### 2. Pretraining Paradigms & Inductive Bias

#### 2.1 Synthetic Task Priors & Observation Realism

1. **TabPFN v1**: **"TabPFN: A Transformer That Solves Small Tabular Classification Problems in a Second"**. *Noah Hollmann et al.* **ICLR 2023**. [[Paper](https://openreview.net/forum?id=cp5PvcI6w8_)] [[GitHub](https://github.com/automl/TabPFN)] [[Demo](https://huggingface.co/spaces/TabPFN/TabPFNPrediction)]
2. **TabPFN v2**: **"Accurate predictions on small data with a tabular foundation model"**. *Noah Hollmann et al.* **Nature 2025**. [[Paper](https://www.nature.com/articles/s41586-024-08328-6)] [[GitHub](https://github.com/PriorLabs/TabPFN)] [[HF-Clf](https://huggingface.co/Prior-Labs/TabPFN-v2-clf)] [[HF-Reg](https://huggingface.co/Prior-Labs/TabPFN-v2-reg)]
3. **TabForestPFN**: **"Fine-tuned In-Context Learning Transformers are Excellent Tabular Data Classifiers"**. *Felix den Breejen et al.* **arXiv 2024**. [[Paper](https://arxiv.org/abs/2405.13396)] [[GitHub](https://github.com/FelixdenBreejen/TabForestPFN)]
4. **Mitra**: **"Mitra: Mixed Synthetic Priors for Enhancing Tabular Foundation Models"**. *Xiyuan Zhang et al.* **NeurIPS 2025**. [[Paper](https://proceedings.neurips.cc/paper_files/paper/2025/hash/177d68f4adef163b7b123b5c5adb3c60-Abstract-Conference.html)] [[GitHub](https://github.com/autogluon/autogluon)] [[HF-Clf](https://huggingface.co/autogluon/mitra-classifier)] [[HF-Reg](https://huggingface.co/autogluon/mitra-regressor)]
5. **Mitra-v2**: **"Mitra-v2 Technical Report"**. *Yefan Tao et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2609.04540)] [[GitHub](https://github.com/autogluon/autogluon)] [[HF-Clf](https://huggingface.co/autogluon/mitra-classifier-2)] [[HF-Reg](https://huggingface.co/autogluon/mitra-regressor-2)]
6. **APT**: **"Zero-shot Meta-learning for Tabular Prediction Tasks with Adversarially Pre-trained Transformer"**. *Yulun Wu et al.* **ICML 2025**. [[Paper](https://proceedings.mlr.press/v267/wu25c.html)]
7. **RAD-TFM**: **"RAD-TFM: Robust and Domain-Adapted Tabular Foundation Models"**. *Matthew Peroni et al.* **NeurIPS 2026**. [[Paper](https://neurips.cc/virtual/2026/poster/155295)]
8. **Shaping the Prior**: **"Shaping the Prior: How Synthetic Task Distributions Determine Tabular Foundation Model Quality"**. *Mohamed Bouadi et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2605.18971)] [[GitHub](https://github.com/automl/TFM-Playground)]
9. **TabAbax**: **"TabAbax: A Tabular Foundation Model Technical Report"**. *Zhixiong Cheng et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2611.00562)] [[GitHub](https://github.com/tababax-research/TabAbax)] [[HF](https://huggingface.co/tababax-ai/TabAbax)]
10. **TabFM**: **"TabFM: A Zero-Shot Foundation Model for Tabular Data"**. *Weihao Kong et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2609.37959)] [[GitHub](https://github.com/google-research/tabfm)] [[HF](https://huggingface.co/google/tabfm-1.1.0-pytorch)]
11. **Two Is Enough**: **"Two Is Enough: Binary Classification Priors Suffice for Multi-Class In-Context Tabular Prediction"**. *Zhixiong Cheng et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2610.27569)]

#### 2.2 Real-Table Self-Supervision, Masked Modeling & Cross-Table Transfer

1. **TransTab**: **"TransTab: Learning Transferable Tabular Transformers Across Tables"**. *Zifeng Wang et al.* **NeurIPS 2022**. [[Paper](https://proceedings.neurips.cc/paper_files/paper/2022/hash/1377f76686d56439a2bd7a91859972f5-Abstract-Conference.html)] [[GitHub](https://github.com/RyanWangZf/transtab)]
2. **STUNT**: **"STUNT: Few-shot Tabular Learning with Self-generated Tasks from Unlabeled Tables"**. *Jaehyun Nam et al.* **ICLR 2023**. [[Paper](https://openreview.net/forum?id=_xlsjehDvlY)] [[GitHub](https://github.com/jaehyun513/STUNT)]
3. **XTab**: **"XTab: Cross-table Pretraining for Tabular Transformers"**. *Bingzhao Zhu et al.* **ICML 2023**. [[Paper](https://proceedings.mlr.press/v202/zhu23k.html)] [[GitHub](https://github.com/BingzhaoZhu/XTab)]
4. **Deep Tabular Transfer**: **"Transfer Learning with Deep Tabular Models"**. *Roman Levin et al.* **ICLR 2023**. [[Paper](https://openreview.net/forum?id=b0RuGUYo8pA)]
5. **TabPTM**: **"Rethinking Pre-Training in Tabular Data: A Neighborhood Embedding Perspective"**. *Han-Jia Ye et al.* **arXiv 2023**. [[Paper](https://arxiv.org/abs/2311.00055)]
6. **UniTabE**: **"UniTabE: A Universal Pretraining Protocol for Tabular Foundation Model in Data Science"**. *Yazheng Yang et al.* **ICLR 2024**. [[Paper](https://openreview.net/forum?id=6LLho5X6xV)] [[GitHub](https://github.com/OldBirdAZ/UniTabE)]
7. **CM2**: **"Towards Cross-Table Masked Pretraining for Web Data Mining"**. *Chao Ye et al.* **WWW 2024**. [[Paper](https://doi.org/10.1145/3589334.3645707)] [[GitHub](https://github.com/Chao-Ye/CM2)]
8. **XTFormer**: **"Cross-Table Pretraining towards a Universal Function Space for Heterogeneous Tabular Data"**. *Jintai Chen et al.* **arXiv 2024**. [[Paper](https://arxiv.org/abs/2406.00281)]
9. **PORTAL**: **"PORTAL: Scalable Tabular Foundation Models via Content-Specific Tokenization"**. *Marco Spinaci et al.* **NeurIPS 2024**. [[Paper](https://arxiv.org/abs/2410.13516)] [[GitHub](https://github.com/SAP-samples/portal)]
10. **TabDPT**: **"TabDPT: Scaling Tabular Foundation Models on Real Data"**. *Junwei Ma et al.* **NeurIPS 2025**. [[Paper](https://proceedings.neurips.cc/paper_files/paper/2025/hash/fc0e3f908a2116ba529ad0a1530a3675-Abstract-Conference.html)] [[GitHub](https://github.com/layer6ai-labs/TabDPT-inference)] [[Train](https://github.com/layer6ai-labs/TabDPT-training)] [[HF](https://huggingface.co/Layer6/TabDPT)]
11. **TabDPT-Turbo**: **"TabDPT-Turbo: Efficient In-Context Learning for Tabular Prediction"**. *Rasa Hosseinzadeh et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2608.01400)] [[GitHub](https://github.com/layer6ai-labs/TabDPT-inference)]
12. **Single-Table TFM**: **"Generalization Can Emerge in Tabular Foundation Models From a Single Table"**. *Junwei Ma et al.* **arXiv 2025**. [[Paper](https://arxiv.org/abs/2511.09665)] [[GitHub](https://github.com/layer6ai-labs/TabDPT-inference)]
13. **Tabular JEPA**: **"A JEPA Recipe for Tabular Foundation Models"**. *Mingyu Jeon et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2609.25541)]
14. **TapTap**: **"Generative Table Pre-training Empowers Models for Tabular Prediction"**. *Tianping Zhang et al.* **EMNLP 2023**. [[Paper](https://aclanthology.org/2023.emnlp-main.917/)]

#### 2.3 Training Curricula, Continuation & Attribution Diagnostics

1. **Real-TabPFN**: **"Real-TabPFN: Improving Tabular Foundation Models via Continued Pre-training With Real-World Data"**. *Anurag Garg et al.* **arXiv 2025**. [[Paper](https://arxiv.org/abs/2507.03971)] [[GitHub](https://github.com/PriorLabs/TabPFN)] [[HF](https://huggingface.co/Prior-Labs/TabPFN-v2-clf)]
2. **Evaluating Data Priors**: **"Towards Evaluating Data Priors for Tabular Foundation Models"**. *Zeynep Türkmen et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2606.29241)] [[GitHub](https://github.com/automl/TFM-Playground)]
3. **Structural Coverage**: **"From Synthetic Priors to Model Behavior: Structural Coverage in Tabular Foundation Models"**. *He Zhao et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2609.06912)] [[GitHub](https://github.com/hezgit/TFM_structural_coverage)]
4. **Mind the Gap**: **"Mind the Gap? A Distributional Comparison of Real and Synthetic Priors for Tabular Foundation Models"**. *Alex O. Davies et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2605.06343)]


### 3. Model Architectures & Mechanistic Interpretability

#### 3.1 Frontier TFM Backbones (Row-Token, Cell-Axial & Row-Compression)

1. **TabICL**: **"TabICL: A Tabular Foundation Model for In-Context Learning on Large Data"**. *Jingang Qu et al.* **ICML 2025**. [[Paper](https://proceedings.mlr.press/v267/qu25d.html)] [[GitHub](https://github.com/soda-inria/tabicl)] [[HF](https://huggingface.co/jingang/TabICL)]
2. **TabICLv2**: **"TabICLv2: A better, faster, scalable, and open tabular foundation model"**. *Jingang Qu et al.* **ICML 2026**. [[Paper](https://proceedings.mlr.press/v306/qu26a.html)] [[GitHub](https://github.com/soda-inria/tabicl)] [[Nano](https://github.com/soda-inria/nanotabicl)]
3. **TabPFN-2.5**: **"TabPFN-2.5: Advancing the State of the Art in Tabular Foundation Models"**. *Léo Grinsztajn et al.* **arXiv 2025**. [[Paper](https://arxiv.org/abs/2511.08667)] [[GitHub](https://github.com/PriorLabs/TabPFN)] [[Ext](https://github.com/PriorLabs/tabpfn-extensions)] [[HF](https://huggingface.co/Prior-Labs/tabpfn_2_5)]
4. **TabPFN-3**: **"TabPFN-3: Technical Report"**. *Léo Grinsztajn et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2605.13986)] [[GitHub](https://github.com/PriorLabs/TabPFN)] [[Client](https://github.com/PriorLabs/tabpfn-client)] [[HF](https://huggingface.co/Prior-Labs/tabpfn_3)]
5. **TabPFN-3.5**: **"TabPFN-3.5: Technical Report"**. *Benjamin Jäger et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2609.17895)] [[GitHub](https://github.com/PriorLabs/TabPFN)] [[HF](https://huggingface.co/Prior-Labs/tabpfn_3_5)]
6. **NVIDIA Kumo Tabular**: **"NVIDIA Kumo Tabular: Pushing the Accuracy-Efficiency Frontier for Tabular Prediction"**. *Jingang Qu et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2611.23001v1)] [[GitHub](https://github.com/NVIDIA/structured-data-models)] [[HF](https://huggingface.co/nvidia/Kumo-Tabular)]
7. **Seldon**: **"Seldon TFM family: Seldon-Mini, Seldon and Seldon+"**. *Stanislas Angebault et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2611.32257v1)] [[HF](https://huggingface.co/Neuralk-AI/seldon)] [[HF-Mini](https://huggingface.co/Neuralk-AI/seldon-mini)]
8. **LimiX**: **"LimiX: Unleashing Structured-Data Modeling Capability for Generalist Intelligence"**. *Xingxuan Zhang et al.* **arXiv 2025**. [[Paper](https://arxiv.org/abs/2509.03505)] [[GitHub](https://github.com/limix-ldm/LimiX)] [[HF](https://huggingface.co/stableai-org)]
9. **LimiX-2**: **"LimiX-2: A Contextual Mechanism Network Towards General Structured-Data Intelligence"**. *Xingxuan Zhang et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2609.17488)] [[GitHub](https://github.com/limix-ldm/LimiX)] [[HF](https://huggingface.co/stableai-org)]
10. **TabH2O**: **"TabH2O: A Unified Foundation Model for Tabular Prediction"**. *Pascal Pfeiffer et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2605.18383)]
11. **Causilo**: **"Causilo Technical Report"**. *Causilo Team* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2609.22866)]

#### 3.2 Sub-Quadratic, Equivariant & Compact Architectures

1. **TabFlex**: **"TabFlex: Scaling Tabular Learning to Millions with Linear Attention"**. *Yuchen Zeng et al.* **ICML 2025**. [[Paper](https://proceedings.mlr.press/v267/zeng25b.html)] [[GitHub](https://github.com/microsoft/ticl)]
2. **Hydra**: **"State-Space Models for Tabular Prior-Data Fitted Networks"**. *Felix Koch et al.* **ICML 2025**. [[Paper](https://arxiv.org/abs/2510.14573)]
3. **Orion-MSP**: **"Orion-MSP: Multi-Scale Sparse Attention for Tabular In-Context Learning"**. *Mohamed Bouadi et al.* **arXiv 2025**. [[Paper](https://arxiv.org/abs/2511.02818)] [[GitHub](https://github.com/Lexsi-Labs/Orion-MSP)]
4. **Orion-Bix**: **"Orion-Bix: Bi-Axial Attention for Tabular In-Context Learning"**. *Mohamed Bouadi et al.* **WWW 2026**. [[Paper](https://doi.org/10.1145/3774904.3792937)]
5. **EquiTabPFN**: **"EquiTabPFN: A Target-Permutation Equivariant Prior Fitted Network"**. *Michael Arbel et al.* **NeurIPS 2025**. [[Paper](https://doi.org/10.52202/085713-2097)] [[GitHub](https://github.com/MichaelArbel/EquiTabPFN)]
6. **TabSwift**: **"TabSwift: An Efficient Tabular Foundation Model with Row-Wise Attention"**. *Si-Yang Liu et al.* **ICML 2026**. [[Paper](https://proceedings.mlr.press/v306/liu26fm.html)] [[GitHub](https://github.com/LAMDA-Tabular/TabSwift)]
7. **LimiX-2M**: **"LimiX-2M: Mitigating Low-Rank Collapse and Attention Bottlenecks in Tabular Foundation Models"**. *Yuanrui Wang et al.* **ICML 2026**. [[Paper](https://proceedings.mlr.press/v306/wang26kw.html)]
8. **FTFM**: **"FTFM: Factorized Tabular Foundation Models"**. *Josif Grabocka* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2610.25558)] [[GitHub](https://github.com/machinelearningnuremberg/ftfm-official)]
9. **Recurrent ICL**: **"Recurrent In-Context Learning for Tabular Foundation Models"**. *Tejas Vaidhya et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2610.14998)]
10. **GOTabPFN**: **"GOTabPFN: From Feature Ordering to Compact Tokenization for Tabular Foundation Models on High-Dimensional Data"**. *Al Zadid Sultan Bin Habib et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2606.05441)]
11. **TAFFY**: **"TAFFY: A Task-Adaptive Tabular Foundation Model with In-Context Diversity"**. *Zijian Li et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2610.07559)]
12. **iLTM**: **"iLTM: Integrated Large Tabular Model"**. *David Bonet et al.* **KDD 2026**. [[Paper](https://doi.org/10.1145/3770855.3817810)] [[GitHub](https://github.com/AI-sandbox/iLTM)]

#### 3.3 Semantic, Text-Rich & Multimodal Tabular Models

1. **LIFT**: **"LIFT: Language-Interfaced Fine-Tuning for Non-Language Machine Learning Tasks"**. *Tuan Dinh et al.* **NeurIPS 2022**. [[Paper](https://proceedings.neurips.cc/paper_files/paper/2022/hash/4ce7fe1d2730f53cb3857032952cd1b8-Abstract-Conference.html)] [[GitHub](https://github.com/UW-Madison-Lee-Lab/LanguageInterfacedFineTuning)]
2. **TabLLM**: **"TabLLM: Few-shot Classification of Tabular Data with Large Language Models"**. *Stefan Hegselmann et al.* **AISTATS 2023**. [[Paper](https://proceedings.mlr.press/v206/hegselmann23a.html)] [[GitHub](https://github.com/clinicalml/TabLLM)]
3. **TP-BERTa**: **"Making Pre-trained Language Models Great on Tabular Prediction"**. *Jiahuan Yan et al.* **ICLR 2024**. [[Paper](https://openreview.net/forum?id=anzIzGZuLi)] [[GitHub](https://github.com/jyansir/tp-berta)]
4. **CARTE**: **"CARTE: Pretraining and Transfer for Tabular Learning"**. *Myung Jun Kim et al.* **ICML 2024**. [[Paper](https://proceedings.mlr.press/v235/kim24d.html)] [[GitHub](https://github.com/soda-inria/carte)]
5. **TARTE**: **"Table Foundation Models: on knowledge pre-training for tabular learning"**. *Myung Jun Kim et al.* **TMLR 2025**. [[Paper](https://openreview.net/forum?id=QV4P8Csw17)] [[GitHub](https://github.com/soda-inria/tarte-ai)]
6. **GTL**: **"From Supervised to Generative: A Novel Paradigm for Tabular Deep Learning with Large Language Models"**. *Xumeng Wen et al.* **KDD 2024**. [[Paper](https://doi.org/10.1145/3637528.3671975)] [[GitHub](https://github.com/microsoft/Industrial-Foundation-Models)]
7. **TabuLa-8B**: **"Large Scale Transfer Learning for Tabular Data via Language Modeling"**. *Josh Gardner et al.* **NeurIPS 2024**. [[Paper](https://proceedings.neurips.cc/paper_files/paper/2024/hash/4fd5cfd2e31bebbccfa5ffa354c04bdc-Abstract-Conference.html)] [[GitHub](https://github.com/mlfoundations/rtfm)] [[HF](https://huggingface.co/mlfoundations/tabula-8b)]
8. **MachineLearningLM**: **"MachineLearningLM: Scaling Many-shot In-context Learning via Continued Pretraining"**. *Haoyu Dong et al.* **arXiv 2025**. [[Paper](https://arxiv.org/abs/2509.06806)] [[GitHub](https://github.com/HaoAreYuDong/MachineLearningLM)] [[HF](https://huggingface.co/MachineLearningLM)]
9. **TabSTAR**: **"TabSTAR: A Tabular Foundation Model for Tabular Data with Text Fields"**. *Alan Arazi et al.* **NeurIPS 2025**. [[Paper](https://proceedings.neurips.cc/paper_files/paper/2025/hash/faf6e23e198314c7728eaa6ac44ae079-Abstract-Conference.html)] [[GitHub](https://github.com/alanarazi7/TabSTAR)] [[HF](https://huggingface.co/alana89/TabSTAR)]
10. **ConTextTab**: **"ConTextTab: A Semantics-Aware Tabular In-Context Learner"**. *Marco Spinaci et al.* **NeurIPS 2025**. [[Paper](https://proceedings.neurips.cc/paper_files/paper/2025/hash/d807e7678ba3afd3a904f4af52819e77-Abstract-Conference.html)] [[GitHub](https://github.com/SAP-samples/contexttab)] [[HF](https://huggingface.co/SAP/sap-rpt-1-oss)]
11. **MultiModalPFN**: **"MultiModalPFN: Extending Prior-Data Fitted Networks for Multimodal Tabular Learning"**. *Wall Kim et al.* **CVPR 2026**. [[Paper](https://openaccess.thecvf.com/content/CVPR2026/html/Kim_MultiModalPFN_Extending_Prior-Data_Fitted_Networks_for_Multimodal_Tabular_Learning_CVPR_2026_paper.html)] [[GitHub](https://github.com/too-z/MultiModalPFN)]
12. **Text Encoders for TabPFN**: **"Towards Pretraining Text Encoders for TabPFN"**. *Mustafa Tajjar et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2606.04876)]
13. **Geometry of Frozen LLM Text**: **"Reading the Geometry: A Mechanism for When Frozen LLM Text Helps Tabular Foundation Models"**. *Zou Qingyun et al.* **Findings of the Associat. 2026**. [[Paper](https://doi.org/10.18653/2026.findings-emnlp.2028)]
14. **Cross-Modality Transfer**: **"When Tabular Foundation Models Transfer Across Modalities: A Systematic Evaluation Across 95 Datasets, 7 Modalities, and Two Regimes"**. *Julien Lafrance* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2606.02106)]

#### 3.4 Mechanistic Interpretability & Emergent Algorithms

1. **Closer Look at TabPFN v2**: **"A Closer Look at TabPFN v2: Understanding Its Strengths and Extending Its Capabilities"**. *Han-Jia Ye et al.* **NeurIPS 2025**. [[Paper](https://neurips.cc/virtual/2025/poster/116283)]
2. **Mechanistic Study of TFMs**: **"A Mechanistic Study of Tabular Foundation Models"**. *Marin Biloš et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2605.21288)]
3. **Causal Structures in TabPFN**: **"Does TabPFN Understand Causal Structures?"**. *Omar Swelam et al.* **arXiv 2025**. [[Paper](https://arxiv.org/abs/2511.07236)]
4. **Variable Importance Recovery**: **"Variable Importance Recovery in Tabular Foundation Models: A Simulation Study"**. *Vasil Yasenov et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2611.28241)]
5. **Noise Immunity in ICL**: **"Noise Immunity in In-Context Tabular Learning: An Empirical Robustness Analysis of TabPFN's Attention Mechanisms"**. *James Hu et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2604.04868)]


### 4. Inference, Adaptation & Test-Time Compute

#### 4.1 Context Selection, Retrieval Localization & Compression

1. **Sketching for TabPFN**: **"Scaling TabPFN: Sketching and Feature Selection for Tabular Prior-Data Fitted Networks"**. *Benjamin Feuer et al.* **arXiv 2023**. [[Paper](https://arxiv.org/abs/2311.10609)]
2. **LoCalPFN**: **"Retrieval & Fine-Tuning for In-Context Tabular Models"**. *Valentin Thomas et al.* **NeurIPS 2024**. [[Paper](https://proceedings.neurips.cc/paper_files/paper/2024/hash/c40daf14d7a6469e65116507c21faeb7-Abstract-Conference.html)] [[GitHub](https://github.com/layer6ai-labs/LoCalPFN)]
3. **In-Context Data Distillation**: **"In-Context Data Distillation with TabPFN"**. *Junwei Ma et al.* **arXiv 2024**. [[Paper](https://arxiv.org/abs/2402.06971)]
4. **Chunked TabPFN**: **"Chunked TabPFN: Exact Training-Free In-Context Learning for Long-Context Tabular Data"**. *Renat Sergazinov et al.* **arXiv 2025**. [[Paper](https://arxiv.org/abs/2509.00326)]
5. **Context Compression**: **"End-to-End Compression for Tabular Foundation Models"**. *Guri Zabërgja et al.* **ICML 2026**. [[Paper](https://proceedings.mlr.press/v306/zabergja26a.html)]
6. **BAPS**: **"Balanced Adaptive Prototype Selection for Scalable TabPFN Inference on Large-Scale Tabular Data"**. *Mahboobe Jadid et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2608.12989)]
7. **Active ICL**: **"When, Where, How: Active In-Context Learning for Tabular Foundation Models"**. *Christian M. M. Frey* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2611.07886)]
8. **TabPFN Unleashed**: **"TabPFN Unleashed: A Scalable and Effective Solution to Tabular Classification Problems"**. *Si-Yang Liu et al.* **ICML 2025**. [[Paper](https://proceedings.mlr.press/v267/liu25cn.html)] [[GitHub](https://github.com/LAMDA-Tabular/BETA)]

#### 4.2 Hypernetwork Weight Generation & Distillation

1. **HyperFast**: **"HyperFast: Instant Classification for Tabular Data"**. *David Bonet et al.* **AAAI 2024**. [[Paper](https://doi.org/10.1609/aaai.v38i10.28988)] [[GitHub](https://github.com/AI-sandbox/HyperFast)]
2. **MotherNet**: **"MotherNet: Fast Training and Inference via Hyper-Network Transformers"**. *Andreas C. Müller et al.* **ICLR 2025**. [[Paper](https://openreview.net/forum?id=6H4jRWKFc3)] [[GitHub](https://github.com/microsoft/ticl)]
3. **TFM Distillation**: **"Distillation of Tabular Foundation Models into Efficient Predictors"**. *Minho Jeong et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2610.01435)]
4. **Early Stopping ICL**: **"Early Stopping Tabular In-Context Learning"**. *Jaris Küken et al.* **arXiv 2025**. [[Paper](https://arxiv.org/abs/2506.21387)]

#### 4.3 Gradient Fine-Tuning & Alignment

1. **TuneTables**: **"TuneTables: Context Optimization for Scalable Prior-Data Fitted Networks"**. *Benjamin Feuer et al.* **NeurIPS 2024**. [[Paper](https://proceedings.neurips.cc/paper_files/paper/2024/hash/97dc07f1253ab33ee514f395a82fa7cc-Abstract-Conference.html)] [[GitHub](https://github.com/penfever/TuneTables)]
2. **MixturePFN**: **"Mixture of In-Context Prompters for Tabular PFNs"**. *Derek Xu et al.* **ICLR 2025**. [[Paper](https://openreview.net/forum?id=2fojNANZSv)]
3. **TFM Fine-Tuning**: **"On Finetuning Tabular Foundation Models"**. *Ivan Rubachev et al.* **arXiv 2025**. [[Paper](https://arxiv.org/abs/2506.08982)] [[GitHub](https://github.com/yandex-research/tabpfn-finetuning)]
4. **Fine-Tuning Multiplicity**: **"Quantifying Prediction Consistency Under Fine-Tuning Multiplicity in Tabular LLMs"**. *Faisal Hamman et al.* **ICML 2025**. [[Paper](https://proceedings.mlr.press/v267/hamman25a.html)]
5. **TabTune**: **"TabTune: A Unified Library for Inference and Fine-Tuning Tabular Foundation Models"**. *Aditya Tanna et al.* **WWW 2026**. [[Paper](https://doi.org/10.1145/3774905.3793137)]

#### 4.4 Test-Time Compute Scaling & Serving Efficiency

1. **Test-Time Compute for TFMs**: **"Test-Time Compute for Tabular Foundation Models: Mechanisms, Gains, and Limits"**. *Kanghui Ning et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2610.12005)] [[GitHub](https://github.com/kanghui-learning/test-time-compute-for-tabular-foundation-models)]
2. **Retro**: **"Thinking in Depth: Retrospective Inference for Tabular Foundation Models"**. *Hao-Run Cai et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2610.10317)]
3. **TabFM-Auto**: **"TabFM-Auto: Self-Evolving Pipelines for Tabular Foundation Models"**. *Deqing Fu et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2609.37989)]


### 5. Task Extensions, Structured Modalities & Applications

#### 5.1 Distributional, Many-Class, Imputation, Causal & Generative Modeling

1. **MultiTabPFN**: **"MultiTabPFN: Codebook-based extensions of TabPFN for high-class-count tabular classification"**. *Kyungeun Lee* **Neural Networks 2026**. [[Paper](https://doi.org/10.1016/j.neunet.2026.108932)]
2. **Weighted TFMs**: **"Tabular Foundation Models for Weighted Regression and Classification"**. *Junwen Xia et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2611.29789)]
3. **TabImpute**: **"One Pipeline, Many Transformers: Pattern-Specific Imputation Specialists for Tabular Missing Data"**. *Jacob Feitelberg et al.* **arXiv 2025**. [[Paper](https://arxiv.org/abs/2510.02625)]
4. **TabPFGen**: **"TabPFGen – Tabular Data Generation with TabPFN"**. *Junwei Ma et al.* **arXiv 2024**. [[Paper](https://arxiv.org/abs/2406.05216)]
5. **TabFORGE**: **"TabFORGE: A Tabular Foundation Model for Generative Modelling"**. *Xiangjian Jiang et al.* **NeurIPS 2026**. [[Paper](https://neurips.cc/virtual/2026/poster/149211)] [[GitHub](https://github.com/SilenceX12138/TabFORGE)]
6. **CausalFM**: **"Foundation Models for Causal Inference via Prior-Data Fitted Networks"**. *Yuchen Ma et al.* **ICLR 2026**. [[Paper](https://proceedings.iclr.cc/paper_files/paper/2026/hash/7f8cabaf2de70e1a9d3eb187f02bd58c-Abstract-Conference.html)]
7. **FairPFN**: **"FairPFN: A Tabular Foundation Model for Causal Fairness"**. *Jake Robertson et al.* **ICML 2025**. [[Paper](https://proceedings.mlr.press/v267/robertson25a.html)]
8. **Fair Tabular ICL**: **"Towards Fair In-Context Learning with Tabular Foundation Models"**. *Patrik Kenfack et al.* **TMLR 2026**. [[Paper](https://openreview.net/forum?id=AsBhwD0sqo)]
9. **Algorithmic Recourse**: **"Algorithmic Recourse of In-Context Learning for Tabular Data"**. *Wenshuo Dong et al.* **ICML 2026**. [[Paper](https://proceedings.mlr.press/v306/dong26n.html)]
10. **Zero-Shot Outlier Detection**: **"From Zero to Hero: Advancing Zero-Shot Foundation Models for Tabular Outlier Detection"**. *Xueying Ding et al.* **ICML 2026**. [[Paper](https://proceedings.mlr.press/v306/ding26s.html)]
11. **PriTabICL**: **"PriTabICL: Differentially Private Tabular In-Context Learning with Task-Aligned Cluster-Wise Synthesis"**. *Syed Ahzaz Shah et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2611.25073)]
12. **FIRE**: **"FIRE: Multi-fidelity Regression with Distribution-conditioned In-context Learning using Tabular Foundation Models"**. *Rosen Ting-Ying Yu et al.* **ICML 2026**. [[Paper](https://proceedings.mlr.press/v306/yu26au.html)]
13. **TFM Survival Analysis**: **"Tabular Foundation Models Can Do Survival Analysis"**. *Da In Kim et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2601.22259)]
14. **SurvFM**: **"SurvFM enables tabular foundation models for right-censored survival prediction"**. *Yue Lyu et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2607.09577)]
15. **TabMGP**: **"TabMGP: Martingale Posterior with TabPFN"**. *Kenyon Ng et al.* **ICML 2026**. [[Paper](https://proceedings.mlr.press/v306/ng26a.html)]

#### 5.2 Temporal Forecasting, Concept Drift & Streams

1. **Drift-Resilient TabPFN**: **"Drift-Resilient TabPFN: In-Context Learning Temporal Distribution Shifts on Tabular Data"**. *Kai Helli et al.* **NeurIPS 2024**. [[Paper](https://proceedings.neurips.cc/paper_files/paper/2024/hash/b2e2774c8e76afe191b5bf518f5cb727-Abstract-Conference.html)] [[GitHub](https://github.com/automl/Drift-Resilient_TabPFN)]
2. **TabPFN-TS**: **"From Tables to Time: Extending TabPFN-v2 to Time Series Forecasting"**. *Shi Bin Hoo et al.* **TMLR 2026**. [[Paper](https://openreview.net/forum?id=KIkQj8VOUY)] [[GitHub](https://github.com/PriorLabs/tabpfn-time-series)]
3. **TSPFN**: **"TSPFN: A Temporal Tabular Foundation Model for Physiological Time Series Classification"**. *Jérémie Stym-Popper et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2608.31013)]
4. **Evolving Data Streams**: **"In-context Learning of Evolving Data Streams with Tabular Foundational Models"**. *Afonso Lourenço et al.* **KDD 2026**. [[Paper](https://doi.org/10.1145/3770854.3780305)]
5. **Time-Indexed Imputation**: **"Are Time-Indexed Foundation Models the Future of Time Series Imputation?"**. *Etienne Le Naour et al.* **TMLR 2026**. [[Paper](https://openreview.net/forum?id=cTk56KpsP5)]
6. **Label Shift in ICL**: **"Mitigating Label Shift in Tabular In-Context Learning via Test-Time Posterior Adjustment"**. *Seunghan Lee* **ICML 2026**. [[Paper](https://proceedings.mlr.press/v306/lee26aw.html)]
7. **Strategic Tabular Data**: **"When Tabular Foundation Models Meet Strategic Tabular Data: A Prior Alignment Approach"**. *Xinpeng Lv et al.* **ICML 2026**. [[Paper](https://proceedings.mlr.press/v306/lv26g.html)]

#### 5.3 Relational Databases & Graph-Structured Tables

1. **Relational Deep Learning**: **"Relational Deep Learning: Graph Representation Learning on Relational Databases"**. *Matthias Fey et al.* **ICML 2024**. [[Paper](https://proceedings.mlr.press/v235/fey24a.html)]
2. **KumoRFM**: **"KumoRFM: A Foundation Model for In-Context Learning on Relational Data"**. *Matthias Fey et al.* **作者技术报告 2025**. [[Paper](https://docs.nvidia.com/sdgm/research/concepts-models/kumorfm-paper)]
3. **KumoRFM-2**: **"KumoRFM-2: Scaling Foundation Models for Relational Learning"**. *Valter Hudovernik et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2604.12596)]
4. **Griffin**: **"Griffin: Towards a Graph-Centric Relational Database Foundation Model"**. *Yanbo Wang et al.* **ICML 2025**. [[Paper](https://proceedings.mlr.press/v267/wang25da.html)]
5. **G2TFM**: **"Turning Tabular Foundation Models into Graph Foundation Models"**. *Dmitry Eremeev et al.* **NeurIPS 2025**. [[Paper](https://arxiv.org/abs/2508.20906)]
6. **Relational Transformer**: **"Relational Transformer: Toward Zero-Shot Foundation Models for Relational Data"**. *Rishabh Ranjan et al.* **ICLR 2026**. [[Paper](https://proceedings.iclr.cc/paper_files/paper/2026/hash/7107d4d2e837bde2171c6b71b5bde954-Abstract-Conference.html)]
7. **PluRel**: **"PluRel: Synthetic Data unlocks Scaling Laws for Relational Foundation Models"**. *Vignesh Kothapalli et al.* **ICML 2026**. [[Paper](https://proceedings.mlr.press/v306/kothapalli26a.html)]
8. **RelICL**: **"RelICL: Training-free Relational Learning with Tabular Foundation Models"**. *Simon Forbat et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2610.01725)]
9. **TFMs on Relational Data**: **"Why Tabular Foundation Models Excel on Relational Data They Have Never Seen"**. *Linjie Xu et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2611.02936)]
10. **RelArena / TabPFN-R**: **"Advancing Open and Reproducible Relational Learning: RelArena-α, TabPFN-Rel and RPI"**. *Adrian Hayler et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2608.16319)] [[GitHub](https://github.com/PriorLabs/relarena)] [[TabPFN-Rel](https://github.com/PriorLabs/tabpfn-rel)]

#### 5.4 Domain Applications (Healthcare, Science, Finance & Industry)

1. **MediTab**: **"MediTab: Scaling Medical Tabular Data Predictors via Data Consolidation, Enrichment, and Refinement"**. *Zifeng Wang et al.* **IJCAI 2024**. [[Paper](https://doi.org/10.24963/ijcai.2024/670)]
2. **PanMETAI**: **"PanMETAI - a high performance tabular foundation model for accurate pancreatic cancer diagnosis via NMR metabolomics"**. *Dan-Ni Wu et al.* **Nature 2026**. [[Paper](https://doi.org/10.1038/s41467-026-69426-9)]
3. **TabOmics**: **"TabOmics: A Small, Open Tabular Foundation Model for Wide Omics Data"**. *Andrea López-García et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2611.15329)]
4. **Healthcare TFM Benchmark**: **"A Comparative Framework for Evaluating Foundation Models on Tabular Data: A Case Study in Healthcare"**. *Majid Lotfian Delouee et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2609.22154)]
5. **Clinical ML vs. TFMs**: **"Established machine learning matches tabular foundation models in clinical predictions"**. *Lawrence A. Shaktah et al.* **BMC Medical Informatics. 2026**. [[Paper](https://doi.org/10.1186/s12911-026-03654-3)]
6. **Credit Risk TFMs**: **"Tabular Foundation Models for Credit Risk Prediction: A Dedicated Review and Empirical Comparison"**. *Bart Baesens et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2605.18147)]
7. **SAP RPT-1 Enterprise Eval**: **"Evaluating SAP RPT-1 for Enterprise Business Process Prediction: In-Context Learning vs. Traditional Machine Learning on Structured SAP Data"**. *Amit Lal* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2602.19237)]
8. **Telecom Churn TFMs**: **"Tabular Foundation Models vs Tuned Gradient Boosting for Telecom Churn: A Profit- and Calibration-Aware Evaluation"**. *Ismail Hossain Polas* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2611.12942)]
9. **Geotechnical TabPFN**: **"Applying a tabular foundation model to geotechnical site characterization"**. *Taiga Saito et al.* **Geodata and AI. 2025**. [[Paper](https://doi.org/10.1016/j.geoai.2025.100040)]
10. **Soil MIR TabPFN**: **"Zero-shot inference with Tabular Prior-data Fitted Network (TabPFN) for soil MIR spectral analysis"**. *Yin-Chung Huang et al.* **Geoderma 2026**. [[Paper](https://doi.org/10.1016/j.geoderma.2026.117880)]


### 6. Evaluation, Benchmarks & Probabilistic Reliability

#### 6.1 Benchmarks & Living Leaderboards

1. **TabArena**: **"TabArena: A Living Benchmark for Machine Learning on Tabular Data"**. *Nick Erickson et al.* **NeurIPS D&B 2025**. [[Paper](https://proceedings.neurips.cc/paper_files/paper/2025/hash/1697e3fb412da11dc9488249f9e7bbc9-Abstract-Datasets_and_Benchmarks_Track.html)] [[GitHub](https://github.com/autogluon/tabarena)] [[Leaderboard](https://huggingface.co/spaces/TabArena/leaderboard)]
2. **BeyondArena**: **"Beyond IID: How General Are Tabular Foundation Models, Really?"**. *Lennart Purucker et al.* **NeurIPS D&B 2026**. [[Paper](https://neurips.cc/virtual/2026/poster/139490)] [[GitHub](https://github.com/TabArena/data-foundry)] [[HF](https://huggingface.co/datasets/TabArena/BeyondArena)]
3. **TALENT**: **"TALENT: A Tabular Analytics and Learning Toolbox"**. *Si-Yang Liu et al.* **JMLR 2025**. [[Paper](https://www.jmlr.org/papers/v26/25-0512.html)] [[GitHub](https://github.com/LAMDA-Tabular/TALENT)]
4. **TabReD**: **"TabReD: Analyzing Pitfalls and Filling the Gaps in Tabular Deep Learning Benchmarks"**. *Ivan Rubachev et al.* **ICLR 2025**. [[Paper](https://proceedings.iclr.cc/paper_files/paper/2025/hash/571799482291411607c54984153190b0-Abstract-Conference.html)] [[GitHub](https://github.com/yandex-research/tabred)]
5. **ScoringBench**: **"ScoringBench: A Benchmark for Evaluating Tabular Foundation Models with Proper Scoring Rules"**. *Jonas Landsgesell et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2603.29928)] [[GitHub](https://github.com/jonaslandsgesell/ScoringBench)]
6. **TabReliBench**: **"TabReliBench: Evaluating Tabular Foundation Models Beyond Predictive Accuracy"**. *Tianqi Zhao et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2610.13654)] [[GitHub](https://github.com/Tianqi-Zhao/TabReliBench)]
7. **RelBench**: **"RelBench: A Benchmark for Deep Learning on Relational Databases"**. *Joshua Robinson et al.* **NeurIPS D&B 2024**. [[Paper](https://doi.org/10.52202/079017-0672)] [[GitHub](https://github.com/snap-stanford/relbench)]
8. **GIFT-Eval**: **"GIFT-Eval: A Benchmark For General Time Series Forecasting Model Evaluation"**. *Taha Aksu et al.* **arXiv 2024**. [[Paper](https://arxiv.org/abs/2410.10393)] [[GitHub](https://github.com/SalesforceAIResearch/gift-eval)]
9. **fev-bench**: **"fev-bench: A Realistic Benchmark for Time Series Forecasting"**. *Oleksandr Shchur et al.* **NeurIPS 2026**. [[Paper](https://neurips.cc/virtual/2026/poster/139547)] [[GitHub](https://github.com/autogluon/fev)]
10. **Tree vs. DL Benchmark**: **"Why do tree-based models still outperform deep learning on tabular data?"**. *Léo Grinsztajn et al.* **NeurIPS D&B 2022**. [[Paper](https://proceedings.neurips.cc/paper_files/paper/2022/hash/0378c7692da36807bdec87ab043cdadc-Abstract-Datasets_and_Benchmarks.html)]
11. **When Do NNs Outperform GBDTs?**: **"When Do Neural Nets Outperform Boosted Trees on Tabular Data?"**. *Duncan McElfresh et al.* **NeurIPS 2023**. [[Paper](https://doi.org/10.52202/075280-3337)]

#### 6.2 Empirical Analyses, Scaling & Contamination Audits

1. **Illusion of Generalization**: **"The Illusion of Generalization in Tabular Language Models"**. *Aditya Gorla et al.* **ICML 2026**. [[Paper](https://proceedings.mlr.press/v306/gorla26a.html)] [[GitHub](https://github.com/ratishsp/tlm-illusion)]
2. **TabPFN: One Model to Rule Them All?**: **"TabPFN: One Model to Rule Them All?"**. *Qiong Zhang et al.* **arXiv 2025**. [[Paper](https://arxiv.org/abs/2505.20003)]
3. **Attention Benchmarking**: **"Benchmarking Attention for Tabular Foundation Models"**. *Maximilian Schambach et al.* **NeurIPS 2026**. [[Paper](https://neurips.cc/virtual/2026/poster/139839)]
4. **OOD Evaluation of TFMs**: **"Empirical Evaluation of Out-Of-Distribution Performance of Tabular Foundation Models"**. *Malena Loza et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2607.26000)]
5. **Asymmetric Missingness**: **"Where Missingness Occurs Matters: Context-Query Asymmetry in Tabular Foundation Models"**. *Siyu Cai* **SSRN 2026**. [[Paper](https://doi.org/10.2139/ssrn.7545720)]
6. **Repeated Measurements**: **"When Repeated Measurements Hurt Tabular Foundation Models"**. *Yixiang Liu et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2610.16801)] [[GitHub](https://github.com/drizmiz/PFN-Repeated-Measurement-Supp)]

#### 6.3 Calibration, Uncertainty & Conformal Prediction

1. **Proper Scoring Rules**: **"Strictly Proper Scoring Rules, Prediction, and Estimation"**. *Tilmann Gneiting et al.* **JASA 2007**. [[Paper](https://doi.org/10.1198/016214506000001437)]
2. **Clinical Calibration Audit**: **"Tabular foundation models are not a shortcut to calibrated clinical risk prediction: a pre-registered simulation against the true risk"**. *Ebrahim Khaled Ebrahim* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2610.39065)] [[GitHub](https://github.com/ebrahimkhaled/tfm-calibration-reproducibility)]
3. **Uncertainty Benchmarking**: **"High Performance, Low Reliability: Uncertainty Benchmarking for Tabular Foundation Models"**. *José Lucas De Melo Costa et al.* **European Symposium on Ar. 2026**. [[Paper](https://doi.org/10.14428/esann/2026.es2026-261)]
4. **Conditional Density Eval**: **"Benchmarking Tabular Foundation Models for Conditional Density Estimation in Regression"**. *Rafael Izbicki et al.* **TMLR 2026**. [[Paper](https://openreview.net/forum?id=KWsWHpp5Do)]
5. **TabCUQ**: **"TabCUQ: Context-Uncertainty Quantification for Tabular Foundation Models"**. *Yuebei Shi et al.* **arXiv 2026**. [[Paper](https://arxiv.org/abs/2610.39558)]


### 7. Related Surveys & Classic Tabular Baselines

#### 7.1 Related Surveys & Methodology

1. **Borisov et al.**: **"Deep Neural Networks and Tabular Data: A Survey"**. *Vadim Borisov et al.* **IEEE TNNLS 2024**. [[Paper](https://ieeexplore.ieee.org/document/9998482)]
2. **Deep Tabular Learning Survey**: **"Deep Learning within Tabular Data: Foundations, Challenges, Advances and Future Directions"**. *Weijieying Ren et al.* **arXiv 2025**. [[Paper](https://arxiv.org/abs/2501.03540)]
3. **Tabular LLM Survey**: **"Tabular Data Understanding with LLMs: A Survey of Recent Advances and Challenges"**. *Xiaofeng Wu et al.* **arXiv 2025**. [[Paper](https://arxiv.org/abs/2508.00217)]
4. **Tabular Representation Survey**: **"Representation Learning for Tabular Data: A Comprehensive Survey"**. *Jun-Peng Jiang et al.* **IEEE TNNLS 2026**. [[Paper](https://doi.org/10.1109/tpami.2026.3657217)]
5. **TFM Architectures Survey**: **"Tabular foundation models: A survey of architectures, pretraining strategies, benchmarks, and open challenges"**. *Jaume Manero et al.* **Machine Learning with Ap. 2026**. [[Paper](https://doi.org/10.1016/j.mlwa.2026.101054)]
6. **Regime-Stratified Review**: **"Tabular Foundation Models Versus Established Tabular Learners: A Regime-Stratified Critical Review"**. *Huda Ali Alatawi* **Electronics 2026**. [[Paper](https://doi.org/10.3390/electronics15215156)]
7. **Systematic TFM Survey**: **"Tabular Foundation Models: A Systematic Survey"**. *Alberto Archetti et al.* **SSRN 2026**. [[Paper](https://doi.org/10.2139/ssrn.7531718)]
8. **FMSD Survey**: **"From Universal Prediction to Universal Workflows: A Survey of Foundation Models for Tabular and Time Series Data"**. *Hao-Run Cai et al.* **Frontiers of Computer Sc. 2026**. [[Paper](https://journal.hep.com.cn/fcs/EN/10.1007/s11704-026-61367-2)]
9. **Current Generation TFM Review**: **"The Current Generation of Tabular Foundation Models: A Critical Review"**. *Sergei O. Kurashkin et al.* **Machine Learning and Kno. 2026**. [[Paper](https://www.mdpi.com/2504-4990/8/8/244)]
10. **Structured-Data FM Survey**: **"A Survey on Foundation Models for Structured Data: Tabular, Time Series, and Graphs"**. *Qingyun Sun et al.* **IEEE TNNLS 2026**. [[Paper](https://doi.org/10.1109/tkde.2026.3717198)]
11. **PRISMA-ScR**: **"PRISMA Extension for Scoping Reviews (PRISMA-ScR): Checklist and Explanation"**. *Andrea C. Tricco et al.* **Annals of Internal Medic. 2018**. [[Paper](https://doi.org/10.7326/M18-0850)]

#### 7.2 Classic Tabular Learners & Baselines

1. **XGBoost**: **"XGBoost: A Scalable Tree Boosting System"**. *Tianqi Chen et al.* **KDD 2016**. [[Paper](https://doi.org/10.1145/2939672.2939785)] [[GitHub](https://github.com/dmlc/xgboost)]
2. **LightGBM**: **"LightGBM: A Highly Efficient Gradient Boosting Decision Tree"**. *Guolin Ke et al.* **NeurIPS 2017**. [[Paper](https://proceedings.neurips.cc/paper_files/paper/2017/hash/6449f44a102fde848669bdd9eb6b76fa-Abstract.html)] [[GitHub](https://github.com/microsoft/LightGBM)]
3. **CatBoost**: **"CatBoost: unbiased boosting with categorical features"**. *Liudmila Prokhorenkova et al.* **NeurIPS 2018**. [[Paper](https://proceedings.neurips.cc/paper_files/paper/2018/hash/14491b756b3a51daac41c24863285549-Abstract.html)] [[GitHub](https://github.com/catboost/catboost)]
4. **AutoGluon-Tabular**: **"AutoGluon-Tabular: Robust and Accurate AutoML for Structured Data"**. *Nick Erickson et al.* **arXiv 2020**. [[Paper](https://arxiv.org/abs/2003.06505)] [[GitHub](https://github.com/autogluon/autogluon)]
5. **FT-Transformer**: **"Revisiting Deep Learning Models for Tabular Data"**. *Yury Gorishniy et al.* **NeurIPS 2021**. [[Paper](https://proceedings.neurips.cc/paper_files/paper/2021/hash/9d86d83f925f2149e9edb0ac3b49229c-Abstract.html)]
6. **SAINT**: **"SAINT: Improved Neural Networks for Tabular Data via Row Attention and Contrastive Pre-Training"**. *Gowthami Somepalli et al.* **NeurIPS 2021**. [[Paper](https://arxiv.org/abs/2106.01342)]
7. **DL Is Not All You Need**: **"Tabular Data: Deep Learning is Not All You Need"**. *Ravid Shwartz-Ziv et al.* **Information Fusion 2022**. [[Paper](https://arxiv.org/abs/2106.03253)]
8. **TabR**: **"TabR: Tabular Deep Learning Meets Nearest Neighbors"**. *Yury Gorishniy et al.* **ICLR 2024**. [[Paper](https://proceedings.iclr.cc/paper_files/paper/2024/hash/4ef594af0d9a519db8fb292452c461fa-Abstract-Conference.html)] [[GitHub](https://github.com/yandex-research/tabular-dl-tabr)]
9. **RealMLP**: **"Better by default: Strong pre-tuned MLPs and boosted trees on tabular data"**. *David Holzmüller et al.* **NeurIPS 2024**. [[Paper](https://doi.org/10.52202/079017-0837)] [[GitHub](https://github.com/dholzmueller/pytabkit)]
10. **TabM**: **"TabM: Advancing Tabular Deep Learning with Parameter-Efficient Ensembling"**. *Yury Gorishniy et al.* **ICLR 2025**. [[Paper](https://proceedings.iclr.cc/paper_files/paper/2025/hash/c1ba41c694834aeef91ae161711d4939-Abstract-Conference.html)] [[GitHub](https://github.com/yandex-research/tabm)]

## 🤝 Contributing

We warmly welcome community contributions! Whether you want to add a newly published Tabular Foundation Model, attach a missing GitHub/HuggingFace link, flag an updated venue (e.g., arXiv → ICML/NeurIPS/ICLR), or suggest a benchmark result, please read [CONTRIBUTING.md](CONTRIBUTING.md) and submit a pull request.

## 🙏 Acknowledgments

We gratefully thank the open-science tabular learning community—including researchers behind **TabPFN / Prior Labs**, **Inria SODA (`tabicl`, `carte`, `tarte`, `skrub`)**, **AutoGluon / TabArena / BeyondArena**, **Layer 6 AI (`TabDPT`, `LoCalPFN`)**, **NVIDIA (`Kumo Tabular`)**, **Google Research (`TabFM`)**, **SAP (`ConTextTab`)**, **LAMDA-Tabular (`TALENT`, `TabSwift`, `BETA`)**, **Yandex Research (`TabReD`, `TabR`, `TabM`)**, **AutoML Freiburg (`TFM-Playground`)**, **Microsoft Research (`ticl`, `GTL`)**, and **Stable AI (`LimiX`)**—for releasing reproducible code, model weights, and transparent evaluation suites. The repository layout is inspired by [RUCAIBox/LLMSurvey](https://github.com/RUCAIBox/LLMSurvey).

## 📅 Update Log

- **2026-12-22:** Launched the `TFMSurvey` repository with the evolution tree diagram, taxonomy overview, **37** flagship models table, **11** benchmark suites, **11** open-source toolkits, full **184**-paper list, and [`bibtex/references.bib`](bibtex/references.bib).
