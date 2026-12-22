// Auto-generated from verified TFMSurvey metadata (zero drift with README.md & references.bib)
window.TFM_DATA = {
  "stats": {
    "papers": 184,
    "models": 37,
    "github": 76,
    "hf": 23,
    "benchmarks": 11,
    "libraries": 11,
    "figures": 7,
    "gaps": 6,
    "anchorPdfs": 52
  },
  "figures": [
    {
      "id": "fig1",
      "num": "Figure 1",
      "tab": "Fig. 1 · Evolution",
      "section": "§1 Introduction",
      "title": "Four Research Streams in Tabular Foundation Models (2022–2026)",
      "src": "assets/fig1_evolution_tree.png",
      "caption": "Branches group related work across Semantic & LLM, Real-Table & Hybrid, Synthetic Prior ICL, and Joint / Generative & Hypernet streams without implying direct descent. Year bands mark publication dates or first public releases; icons denote the underlying ICL backbone topology (row tokens, cell-axial, or row compression)."
    },
    {
      "id": "fig2",
      "num": "Figure 2",
      "tab": "Fig. 2 · Formulation",
      "section": "§2 Foundations",
      "title": "Unified Task-Conditioned Predictive Interface",
      "src": "assets/fig2_formulation.png",
      "caption": "Cross-table pretraining and deployment under a single visible query Qᵢ = (xᵢ). (a) The query can guide context construction while its target enters only the loss. (b) Frozen ICL, retrieval localization, hypernetwork weight generation, and fine-tuning represent distinct adaptation paths that can also be composed."
    },
    {
      "id": "fig3",
      "num": "Figure 3",
      "tab": "Fig. 3 · Taxonomy",
      "section": "§3 Taxonomy",
      "title": "Four Design Axes & Six Auditable System Components",
      "src": "assets/fig3_taxonomy.png",
      "caption": "Four orthogonal design axes—Inductive Bias, Architecture, Inference, and Tasks & Reliability—link to six auditable model components: data source, task & objective, input encoding, interaction topology, adaptation strategy, and output & calibration."
    },
    {
      "id": "fig4",
      "num": "Figure 4",
      "tab": "Fig. 4 · Priors",
      "section": "§4 Pretraining",
      "title": "Synthetic Task Generation, Activation Diversity & Shifts",
      "src": "assets/fig4_priors.png",
      "caption": "(a) One mechanism (BNN, SCM, or decision tree) generates all rows of a synthetic table. (b) Changing only the activation function shifts the decision boundary while fitting identical support labels. (c) Mixture weights, structured missingness, and covariate shifts shape the induced prior predictive distribution."
    },
    {
      "id": "fig5",
      "num": "Figure 5",
      "tab": "Fig. 5 · Architectures",
      "section": "§5 Architectures",
      "title": "Attention Topologies & Emergent Surrogate Readouts",
      "src": "assets/fig5_architectures.png",
      "caption": "(a–c) Information flow across Row-Token, Cell-Axial, and Hierarchical Row-Compression (ISAB) topologies. (d–e) Empirical mechanistic probes reveal two distinct surrogate classification rules: attention-weighted support voting versus nearest class-prototype readout."
    },
    {
      "id": "fig6",
      "num": "Figure 6",
      "tab": "Fig. 6 · Serving Cost",
      "section": "§6 Inference",
      "title": "Serving Time Decomposition & State Reuse Across Batches",
      "src": "assets/fig6_serving_cost.png",
      "caption": "(a) Total serving latency separates one-time preparation and batch 1 from amortized subsequent batches. (b) Comparison of reusable state and validation-label requirements across frozen ICL (with/without KV cache), retrieval, hypernetworks, distillation, fine-tuning, and greedy selection."
    },
    {
      "id": "fig7",
      "num": "Figure 7",
      "tab": "Fig. 7 · Roadmap",
      "section": "§9 Open Challenges",
      "title": "Six Minimal Controlled Tests for Open Scientific Questions",
      "src": "assets/fig7_roadmap.png",
      "caption": "Three research pillars pairing GAP-01 through GAP-06 with minimal controlled experiments: (01) correlated synthetic features, (02) random vs. k-NN context, (03) column-name anonymization, (04) random vs. temporal/grouped splits, (05) subgroup interval coverage, and (06) directional mechanistic perturbations."
    }
  ],
  "tensions": [
    {
      "id": "T1",
      "metric": "0.866 → 0.860",
      "label": "Prior Complementarity",
      "title": "Stronger standalone priors can hurt mixtures",
      "summary": "In Mitra's TabRepo ablation, DSRF ranked 1st standalone (0.849 ROC-AUC) yet degraded a 50% SCM + 50% ET mixture when substituted (0.866 → 0.860), whereas gradient boosting lifted it to 0.870. Mixture utility hinges on complementarity, not solo rank.",
      "accent": "cobalt",
      "ref": "§4.1 · Mitra"
    },
    {
      "id": "T2",
      "metric": "10⁶ rows",
      "label": "Localization Principle",
      "title": "Variance vanishes automatically; bias needs focus",
      "summary": "Nagler's frequentist analysis shows vanilla softmax attention guarantees vanishing variance but not vanishing bias as context N grows. Retrieval localization (TabDPT, LoCalPFN) and QASSMax log-N scaling (TabICLv2) directly sharpen focus up to 1M rows.",
      "accent": "teal",
      "ref": "§2.3 · §5.2"
    },
    {
      "id": "T3",
      "metric": "71–92%",
      "label": "Semantics vs. Leakage",
      "title": "Text gains require contamination-proof audits",
      "summary": "Table-native semantic encoders (ConTextTab, TabSTAR) unlock real gains on text-rich columns, yet auditing serialized TabuLa-8B across 165 tasks reveals pervasive parent-table leakage and format familiarity driving apparent zero-shot lift.",
      "accent": "burgundy",
      "ref": "§5.4 · GAP-03"
    },
    {
      "id": "T4",
      "metric": "≤100K IID",
      "label": "Regime Boundary",
      "title": "Clear dominance envelope, not universal supremacy",
      "summary": "Frozen Gen-3 TFMs dominate small-to-medium IID tables (≤100K rows), beating 4h AutoGluon ensembles zero-shot. Beyond 100K rows, on temporal/grouped splits, or under subgroup calibration audits, GBDTs and deep tabular learners remain essential.",
      "accent": "ochre",
      "ref": "§8.2 · §8.3"
    }
  ],
  "models": [
    {
      "name": "PFN",
      "key": "muller2022transformers",
      "stream": "Synthetic Prior ICL",
      "streamColor": "cobalt",
      "venueYear": "ICLR 2022",
      "year": 2022,
      "scale": "Small",
      "source": "Synth (GP/BNN)",
      "architecture": "Row-token TF",
      "access": "Open",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://openreview.net/forum?id=KSugKcbNf9",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/automl/TransformersCanDoBayesianInference",
          "type": "gh"
        },
        {
          "label": "Demo",
          "url": "https://huggingface.co/spaces/samuelinferences/transformers-can-do-bayesian-inference",
          "type": "hf"
        }
      ]
    },
    {
      "name": "TabPFN v1",
      "key": "hollmann2023tabpfn",
      "stream": "Synthetic Prior ICL",
      "streamColor": "cobalt",
      "venueYear": "ICLR 2023",
      "year": 2023,
      "scale": "~26M · ≤1K×100",
      "source": "Synth (SCM+BNN)",
      "architecture": "Row-token TF",
      "access": "Open",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://openreview.net/forum?id=cp5PvcI6w8_",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/automl/TabPFN",
          "type": "gh"
        },
        {
          "label": "Demo",
          "url": "https://huggingface.co/spaces/TabPFN/TabPFNPrediction",
          "type": "hf"
        }
      ]
    },
    {
      "name": "Drift-Resilient TabPFN",
      "key": "helli2024drift",
      "stream": "Synthetic Prior ICL",
      "streamColor": "cobalt",
      "venueYear": "NeurIPS 2024",
      "year": 2024,
      "scale": "Small · Temporal",
      "source": "Synth (drift SCM)",
      "architecture": "Row-token TF",
      "access": "Open",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.neurips.cc/paper_files/paper/2024/hash/b2e2774c8e76afe191b5bf518f5cb727-Abstract-Conference.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/automl/Drift-Resilient_TabPFN",
          "type": "gh"
        }
      ]
    },
    {
      "name": "TabPFN v2",
      "key": "hollmann2025tabpfnv2",
      "stream": "Synthetic Prior ICL",
      "streamColor": "cobalt",
      "venueYear": "Nature 2025",
      "year": 2025,
      "scale": "7–11M · ≤10K×500",
      "source": "Synth (100M SCM)",
      "architecture": "2D cell-axial",
      "access": "Open",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://www.nature.com/articles/s41586-024-08328-6",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/PriorLabs/TabPFN",
          "type": "gh"
        },
        {
          "label": "HF Clf",
          "url": "https://huggingface.co/Prior-Labs/TabPFN-v2-clf",
          "type": "hf"
        },
        {
          "label": "HF Reg",
          "url": "https://huggingface.co/Prior-Labs/TabPFN-v2-reg",
          "type": "hf"
        }
      ]
    },
    {
      "name": "TabICL",
      "key": "qu2025tabicl",
      "stream": "Synthetic Prior ICL",
      "streamColor": "cobalt",
      "venueYear": "ICML 2025",
      "year": 2025,
      "scale": "~27M · 500K rows",
      "source": "Synth (SCM, 60K)",
      "architecture": "Col ISAB → Row → ICL",
      "access": "Open",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v267/qu25d.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/soda-inria/tabicl",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/jingang/TabICL",
          "type": "hf"
        }
      ]
    },
    {
      "name": "TabPFN-2.5",
      "key": "grinsztajn2025tabpfn25",
      "stream": "Synthetic Prior ICL",
      "streamColor": "cobalt",
      "venueYear": "arXiv 2025",
      "year": 2025,
      "scale": "18–24L · 100K×2K",
      "source": "Synth (+Real FT)",
      "architecture": "Enhanced 2D cell-axial",
      "access": "NC / Open",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2511.08667",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/PriorLabs/TabPFN",
          "type": "gh"
        },
        {
          "label": "Ext",
          "url": "https://github.com/PriorLabs/tabpfn-extensions",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/Prior-Labs/tabpfn_2_5",
          "type": "hf"
        }
      ]
    },
    {
      "name": "Mitra",
      "key": "zhang2025mitra",
      "stream": "Synthetic Prior ICL",
      "streamColor": "cobalt",
      "venueYear": "NeurIPS 2025",
      "year": 2025,
      "scale": "72M · Med",
      "source": "Synth (SCM+Trees)",
      "architecture": "2D cell-axial",
      "access": "Open wts",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.neurips.cc/paper_files/paper/2025/hash/177d68f4adef163b7b123b5c5adb3c60-Abstract-Conference.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/autogluon/autogluon",
          "type": "gh"
        },
        {
          "label": "HF Clf",
          "url": "https://huggingface.co/autogluon/mitra-classifier",
          "type": "hf"
        },
        {
          "label": "HF Reg",
          "url": "https://huggingface.co/autogluon/mitra-regressor",
          "type": "hf"
        }
      ]
    },
    {
      "name": "O'Prior",
      "key": "bouadi2026shapingprior",
      "stream": "Synthetic Prior ICL",
      "streamColor": "cobalt",
      "venueYear": "arXiv 2026",
      "year": 2026,
      "scale": "Small · Shift-aware",
      "source": "Synth (shift SCM)",
      "architecture": "2D cell-axial",
      "access": "Open",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2605.18971",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/automl/TFM-Playground",
          "type": "gh"
        }
      ]
    },
    {
      "name": "TabPFN-3",
      "key": "priorlabs2026tabpfn3",
      "stream": "Synthetic Prior ICL",
      "streamColor": "cobalt",
      "venueYear": "arXiv 2026",
      "year": 2026,
      "scale": "Scaled · 1M×200",
      "source": "Synth (extended)",
      "architecture": "Row-comp + 1-KV MQA",
      "access": "API / NC",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2605.13986",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/PriorLabs/TabPFN",
          "type": "gh"
        },
        {
          "label": "Client",
          "url": "https://github.com/PriorLabs/tabpfn-client",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/Prior-Labs/tabpfn_3",
          "type": "hf"
        }
      ]
    },
    {
      "name": "TabICLv2",
      "key": "qu2026tabiclv2",
      "stream": "Synthetic Prior ICL",
      "streamColor": "cobalt",
      "venueYear": "ICML 2026",
      "year": 2026,
      "scale": "~27M · 1M rows",
      "source": "Synth (Muon)",
      "architecture": "Early-y + QASSMax",
      "access": "Open",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v306/qu26a.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/soda-inria/tabicl",
          "type": "gh"
        },
        {
          "label": "Nano",
          "url": "https://github.com/soda-inria/nanotabicl",
          "type": "gh"
        }
      ]
    },
    {
      "name": "Mitra-v2",
      "key": "tao2026mitrav2",
      "stream": "Synthetic Prior ICL",
      "streamColor": "cobalt",
      "venueYear": "arXiv 2026",
      "year": 2026,
      "scale": "Scaled",
      "source": "Synth (refined)",
      "architecture": "Row-comp / 2D",
      "access": "Open wts",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2609.04540",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/autogluon/autogluon",
          "type": "gh"
        },
        {
          "label": "HF Clf",
          "url": "https://huggingface.co/autogluon/mitra-classifier-2",
          "type": "hf"
        },
        {
          "label": "HF Reg",
          "url": "https://huggingface.co/autogluon/mitra-regressor-2",
          "type": "hf"
        }
      ]
    },
    {
      "name": "TabPFN-3.5",
      "key": "priorlabs2026tabpfn35",
      "stream": "Synthetic Prior ICL",
      "streamColor": "cobalt",
      "venueYear": "arXiv 2026",
      "year": 2026,
      "scale": "2× width · 1M×6K",
      "source": "Synth (non-IID)",
      "architecture": "Gen-3 + Fast/Plus",
      "access": "API / NC",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2609.17895",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/PriorLabs/TabPFN",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/Prior-Labs/tabpfn_3_5",
          "type": "hf"
        }
      ]
    },
    {
      "name": "TabAbax",
      "key": "cheng2026tababax",
      "stream": "Synthetic Prior ICL",
      "streamColor": "cobalt",
      "venueYear": "arXiv 2026",
      "year": 2026,
      "scale": "~27M · Large",
      "source": "Synth (Dirichlet)",
      "architecture": "Fourier + 2-pass Col–Row",
      "access": "Open",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2611.00562",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/tababax-research/TabAbax",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/tababax-ai/TabAbax",
          "type": "hf"
        }
      ]
    },
    {
      "name": "TabFM",
      "key": "kong2026tabfm",
      "stream": "Synthetic Prior ICL",
      "streamColor": "cobalt",
      "venueYear": "arXiv 2026",
      "year": 2026,
      "scale": "400M · Large",
      "source": "Synth (SCM)",
      "architecture": "2-stg ISAB + RoPE + CLS",
      "access": "Open wts",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2609.37959",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/google-research/tabfm",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/google/tabfm-1.1.0-pytorch",
          "type": "hf"
        }
      ]
    },
    {
      "name": "Kumo Tabular",
      "key": "qu2026kumo",
      "stream": "Synthetic Prior ICL",
      "streamColor": "cobalt",
      "venueYear": "arXiv 2026",
      "year": 2026,
      "scale": "27–214M · 150M cells",
      "source": "Synth (3-stage)",
      "architecture": "Interleaved Col–Row + GQA",
      "access": "Open",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2611.23001v1",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/NVIDIA/structured-data-models",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/nvidia/Kumo-Tabular",
          "type": "hf"
        }
      ]
    },
    {
      "name": "Seldon",
      "key": "angebault2026seldon",
      "stream": "Synthetic Prior ICL",
      "streamColor": "cobalt",
      "venueYear": "arXiv 2026",
      "year": 2026,
      "scale": "27/213M",
      "source": "Synth (private)",
      "architecture": "Interleaved Col–Row ISAB",
      "access": "Open / API",
      "hasGithub": false,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2611.32257v1",
          "type": "paper"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/Neuralk-AI/seldon",
          "type": "hf"
        },
        {
          "label": "HF Mini",
          "url": "https://huggingface.co/Neuralk-AI/seldon-mini",
          "type": "hf"
        }
      ]
    },
    {
      "name": "TransTab",
      "key": "zifeng2022transtab",
      "stream": "Real-Table & Hybrid",
      "streamColor": "teal",
      "venueYear": "NeurIPS 2022",
      "year": 2022,
      "scale": "Cross-table",
      "source": "Real tables",
      "architecture": "Modular col encoder",
      "access": "Open",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.neurips.cc/paper_files/paper/2022/hash/1377f76686d56439a2bd7a91859972f5-Abstract-Conference.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/RyanWangZf/transtab",
          "type": "gh"
        }
      ]
    },
    {
      "name": "STUNT",
      "key": "nam2023stunt",
      "stream": "Real-Table & Hybrid",
      "streamColor": "teal",
      "venueYear": "ICLR 2023",
      "year": 2023,
      "scale": "Few-shot",
      "source": "Self-gen real",
      "architecture": "Proto / masked SSL",
      "access": "Open",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://openreview.net/forum?id=_xlsjehDvlY",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/jaehyun513/STUNT",
          "type": "gh"
        }
      ]
    },
    {
      "name": "XTab",
      "key": "zhu2023xtab",
      "stream": "Real-Table & Hybrid",
      "streamColor": "teal",
      "venueYear": "ICML 2023",
      "year": 2023,
      "scale": "Cross-table",
      "source": "Real (AutoML)",
      "architecture": "Shared backbone + featurizer",
      "access": "Open",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v202/zhu23k.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/BingzhaoZhu/XTab",
          "type": "gh"
        }
      ]
    },
    {
      "name": "UniTabE",
      "key": "yang2024unitabe",
      "stream": "Real-Table & Hybrid",
      "streamColor": "teal",
      "venueYear": "ICLR 2024",
      "year": 2024,
      "scale": "Cross-table",
      "source": "Real (universal)",
      "architecture": "Universal tab encoder",
      "access": "Open",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://openreview.net/forum?id=6LLho5X6xV",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/OldBirdAZ/UniTabE",
          "type": "gh"
        }
      ]
    },
    {
      "name": "Real-TabPFN",
      "key": "garg2025realtabpfn",
      "stream": "Real-Table & Hybrid",
      "streamColor": "teal",
      "venueYear": "arXiv 2025",
      "year": 2025,
      "scale": "7–11M",
      "source": "Synth → Real FT",
      "architecture": "TabPFN v2 backbone",
      "access": "Open",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2507.03971",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/PriorLabs/TabPFN",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/Prior-Labs/TabPFN-v2-clf",
          "type": "hf"
        }
      ]
    },
    {
      "name": "TabDPT",
      "key": "ma2025tabdpt",
      "stream": "Real-Table & Hybrid",
      "streamColor": "teal",
      "venueYear": "NeurIPS 2025",
      "year": 2025,
      "scale": "78M · Scalable",
      "source": "Real (123T, 2B cells)",
      "architecture": "Row-token TF + k-NN",
      "access": "Open",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.neurips.cc/paper_files/paper/2025/hash/fc0e3f908a2116ba529ad0a1530a3675-Abstract-Conference.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/layer6ai-labs/TabDPT-inference",
          "type": "gh"
        },
        {
          "label": "Train",
          "url": "https://github.com/layer6ai-labs/TabDPT-training",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/Layer6/TabDPT",
          "type": "hf"
        }
      ]
    },
    {
      "name": "TabDPT-Turbo",
      "key": "hosseinzadeh2026tabdptturbo",
      "stream": "Real-Table & Hybrid",
      "streamColor": "teal",
      "venueYear": "arXiv 2026",
      "year": 2026,
      "scale": "78M · Long ctx",
      "source": "Real (scaled)",
      "architecture": "Fast row-token ICL",
      "access": "Open",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2608.01400",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/layer6ai-labs/TabDPT-inference",
          "type": "gh"
        }
      ]
    },
    {
      "name": "LIFT",
      "key": "tuan2022lift",
      "stream": "Semantic & LLM",
      "streamColor": "burgundy",
      "venueYear": "NeurIPS 2022",
      "year": 2022,
      "scale": "LLM-based",
      "source": "Real (text-prompt)",
      "architecture": "LM fine-tuning",
      "access": "Open",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.neurips.cc/paper_files/paper/2022/hash/4ce7fe1d2730f53cb3857032952cd1b8-Abstract-Conference.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/UW-Madison-Lee-Lab/LanguageInterfacedFineTuning",
          "type": "gh"
        }
      ]
    },
    {
      "name": "TabLLM",
      "key": "hegselmann2023tabllm",
      "stream": "Semantic & LLM",
      "streamColor": "burgundy",
      "venueYear": "AISTATS 2023",
      "year": 2023,
      "scale": "Few-shot LLM",
      "source": "Real (serialized)",
      "architecture": "Prompted LLM",
      "access": "Open",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v206/hegselmann23a.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/clinicalml/TabLLM",
          "type": "gh"
        }
      ]
    },
    {
      "name": "CARTE",
      "key": "kim2024carte",
      "stream": "Semantic & LLM",
      "streamColor": "burgundy",
      "venueYear": "ICML 2024",
      "year": 2024,
      "scale": "Graph + LM",
      "source": "Real (KB + text)",
      "architecture": "Star-graph attention",
      "access": "Open",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v235/kim24d.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/soda-inria/carte",
          "type": "gh"
        }
      ]
    },
    {
      "name": "GTL",
      "key": "wen2024gtl",
      "stream": "Semantic & LLM",
      "streamColor": "burgundy",
      "venueYear": "KDD 2024",
      "year": 2024,
      "scale": "LLM-based",
      "source": "Real (instruction)",
      "architecture": "Generative LLM",
      "access": "Open",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.1145/3637528.3671975",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/microsoft/Industrial-Foundation-Models",
          "type": "gh"
        }
      ]
    },
    {
      "name": "TabuLa-8B",
      "key": "josh2024tabula8b",
      "stream": "Semantic & LLM",
      "streamColor": "burgundy",
      "venueYear": "NeurIPS 2024",
      "year": 2024,
      "scale": "8B (Llama-3)",
      "source": "Real (T4 / 1.6M T)",
      "architecture": "Packed-row LLM",
      "access": "Open",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.neurips.cc/paper_files/paper/2024/hash/4fd5cfd2e31bebbccfa5ffa354c04bdc-Abstract-Conference.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/mlfoundations/rtfm",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/mlfoundations/tabula-8b",
          "type": "hf"
        }
      ]
    },
    {
      "name": "MachineLearningLM",
      "key": "dong2025machinelearninglm",
      "stream": "Semantic & LLM",
      "streamColor": "burgundy",
      "venueYear": "arXiv 2025",
      "year": 2025,
      "scale": "LLM · Many-shot",
      "source": "Synth SCM + warm-start",
      "architecture": "Serialized many-shot LLM",
      "access": "Open",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2509.06806",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/HaoAreYuDong/MachineLearningLM",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/MachineLearningLM",
          "type": "hf"
        }
      ]
    },
    {
      "name": "TabSTAR",
      "key": "arazi2025tabstar",
      "stream": "Semantic & LLM",
      "streamColor": "burgundy",
      "venueYear": "NeurIPS 2025",
      "year": 2025,
      "scale": "E5 + TF",
      "source": "Real (text+num)",
      "architecture": "Unfrozen E5 + target tok",
      "access": "Open",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.neurips.cc/paper_files/paper/2025/hash/faf6e23e198314c7728eaa6ac44ae079-Abstract-Conference.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/alanarazi7/TabSTAR",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/alana89/TabSTAR",
          "type": "hf"
        }
      ]
    },
    {
      "name": "ConTextTab",
      "key": "spinaci2025contexttab",
      "stream": "Semantic & LLM",
      "streamColor": "burgundy",
      "venueYear": "NeurIPS 2025",
      "year": 2025,
      "scale": "172M / 16M",
      "source": "Real (T4, 3M T)",
      "architecture": "Modality emb + 2D H/V",
      "access": "Open",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.neurips.cc/paper_files/paper/2025/hash/d807e7678ba3afd3a904f4af52819e77-Abstract-Conference.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/SAP-samples/contexttab",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/SAP/sap-rpt-1-oss",
          "type": "hf"
        }
      ]
    },
    {
      "name": "MultiModalPFN",
      "key": "kim2026multimodalpfn",
      "stream": "Semantic & LLM",
      "streamColor": "burgundy",
      "venueYear": "arXiv 2026",
      "year": 2026,
      "scale": "Multimodal",
      "source": "Synth + MM",
      "architecture": "PFN + MM encoders",
      "access": "Open",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://openaccess.thecvf.com/content/CVPR2026/html/Kim_MultiModalPFN_Extending_Prior-Data_Fitted_Networks_for_Multimodal_Tabular_Learning_CVPR_2026_paper.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/too-z/MultiModalPFN",
          "type": "gh"
        }
      ]
    },
    {
      "name": "HyperFast",
      "key": "david2024hyperfast",
      "stream": "Joint / Gen. & Hypernet",
      "streamColor": "ochre",
      "venueYear": "AAAI 2024",
      "year": 2024,
      "scale": "Hypernet",
      "source": "Real (meta-trained)",
      "architecture": "Support → target MLP",
      "access": "Open",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.1609/aaai.v38i10.28988",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/AI-sandbox/HyperFast",
          "type": "gh"
        }
      ]
    },
    {
      "name": "MotherNet",
      "key": "muller2025mothernet",
      "stream": "Joint / Gen. & Hypernet",
      "streamColor": "ochre",
      "venueYear": "ICLR 2025",
      "year": 2025,
      "scale": "Hyper-TF",
      "source": "Synth (SCM+BNN)",
      "architecture": "Support TF → child MLP",
      "access": "Open",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://openreview.net/forum?id=6H4jRWKFc3",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/microsoft/ticl",
          "type": "gh"
        }
      ]
    },
    {
      "name": "LimiX",
      "key": "limixteam2025limix",
      "stream": "Joint / Gen. & Hypernet",
      "streamColor": "ochre",
      "venueYear": "arXiv 2025",
      "year": 2025,
      "scale": "2M–Scaled",
      "source": "Synth SCMs",
      "architecture": "Dual-axis + mask tokens",
      "access": "Apache",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2509.03505",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/limix-ldm/LimiX",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/stableai-org",
          "type": "hf"
        }
      ]
    },
    {
      "name": "LimiX-2",
      "key": "limixteam2026limix2",
      "stream": "Joint / Gen. & Hypernet",
      "streamColor": "ochre",
      "venueYear": "ICML 2026",
      "year": 2026,
      "scale": "Scaled · Joint",
      "source": "Synth SCMs (CCMM)",
      "architecture": "Contextual mech. net",
      "access": "Apache",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2609.17488",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/limix-ldm/LimiX",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/stableai-org",
          "type": "hf"
        }
      ]
    },
    {
      "name": "TabFORGE",
      "key": "jiang2026tabforge",
      "stream": "Joint / Gen. & Hypernet",
      "streamColor": "ochre",
      "venueYear": "NeurIPS 2026",
      "year": 2026,
      "scale": "Generative",
      "source": "Synth + masked",
      "architecture": "Generative 2D TFM",
      "access": "Open",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://neurips.cc/virtual/2026/poster/149211",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/SilenceX12138/TabFORGE",
          "type": "gh"
        }
      ]
    }
  ],
  "benchmarks": [
    {
      "name": "TabArena",
      "venue": "NeurIPS D&B 2025",
      "scale": "51 tasks (≤100K)",
      "regimes": [
        "IID"
      ],
      "split": "Living IID; Def / Tun / Ens",
      "metrics": "Elo, AUC, NLL, RMSE",
      "finding": "Frontier TFMs beat 4h AutoGluon ensembles on IID tables.",
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.neurips.cc/paper_files/paper/2025/hash/1697e3fb412da11dc9488249f9e7bbc9-Abstract-Datasets_and_Benchmarks_Track.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/autogluon/tabarena",
          "type": "gh"
        },
        {
          "label": "Leaderboard",
          "url": "https://huggingface.co/spaces/TabArena/leaderboard",
          "type": "hf"
        }
      ]
    },
    {
      "name": "BeyondArena",
      "venue": "NeurIPS D&B 2026",
      "scale": "142 tasks (≤1M+)",
      "regimes": [
        "IID",
        "Temporal",
        "Grouped"
      ],
      "split": "IID, Temporal, Grouped",
      "metrics": "Stratified Elo, win rate",
      "finding": "Open TFMs lead ≤100K IID; GBDT/DL lead grouped & >100K.",
      "links": [
        {
          "label": "Paper",
          "url": "https://neurips.cc/virtual/2026/poster/139490",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/TabArena/data-foundry",
          "type": "gh"
        },
        {
          "label": "HF Dataset",
          "url": "https://huggingface.co/datasets/TabArena/BeyondArena",
          "type": "hf"
        }
      ]
    },
    {
      "name": "TALENT",
      "venue": "JMLR 2025",
      "scale": "300+ (53 >10K)",
      "regimes": [
        "IID"
      ],
      "split": "Standardized IID",
      "metrics": "Acc, AUC, RMSE, time",
      "finding": "TabICL/v2 beat TabPFNv2 & CatBoost on >10K regimes.",
      "links": [
        {
          "label": "Paper",
          "url": "https://www.jmlr.org/papers/v26/25-0512.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/LAMDA-Tabular/TALENT",
          "type": "gh"
        }
      ]
    },
    {
      "name": "TabReD",
      "venue": "ICLR 2025",
      "scale": "8 industrial tables",
      "regimes": [
        "Temporal"
      ],
      "split": "Temporal vs. random",
      "metrics": "Rel. % vs. MLP",
      "finding": "Temporal splits invert rankings; tuned GBDT/MLP lead.",
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.iclr.cc/paper_files/paper/2025/hash/571799482291411607c54984153190b0-Abstract-Conference.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/yandex-research/tabred",
          "type": "gh"
        }
      ]
    },
    {
      "name": "ScoringBench",
      "venue": "arXiv 2026",
      "scale": "101 reg tasks",
      "regimes": [
        "Reliability"
      ],
      "split": "Proper scoring suite",
      "metrics": "CRPS, energy, interval",
      "finding": "Proper scoring rules reorder model ranks relative to RMSE.",
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2603.29928",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/jonaslandsgesell/ScoringBench",
          "type": "gh"
        }
      ]
    },
    {
      "name": "TabReliBench",
      "venue": "arXiv 2026",
      "scale": "160 cls + 81 reg",
      "regimes": [
        "Reliability"
      ],
      "split": "Reliability meta-analysis",
      "metrics": "Brier, CRPS, subgrp cov.",
      "finding": "Near-nominal marginal coverage conceals subgroup failures.",
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2610.13654",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/Tianqi-Zhao/TabReliBench",
          "type": "gh"
        }
      ]
    },
    {
      "name": "Clinical Cal. Audit",
      "venue": "arXiv 2026",
      "scale": "58 scen. + 4 cohorts",
      "regimes": [
        "Reliability"
      ],
      "split": "Known true risk (3–30%)",
      "metrics": "Calib. slope, ICI",
      "finding": "Matches FLIC in-distribution; degrades under prevalence shift.",
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2610.39065",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/ebrahimkhaled/tfm-calibration-reproducibility",
          "type": "gh"
        }
      ]
    },
    {
      "name": "RelBench",
      "venue": "NeurIPS D&B 2024",
      "scale": "7 DBs (30 tasks)",
      "regimes": [
        "Relational",
        "Temporal"
      ],
      "split": "Temporal entity splits",
      "metrics": "AUROC, MAE, MAP",
      "finding": "Standard multi-table DB benchmark for relational GNNs & TFMs.",
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.52202/079017-0672",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/snap-stanford/relbench",
          "type": "gh"
        }
      ]
    },
    {
      "name": "RelArena",
      "venue": "arXiv 2026",
      "scale": "Relational DBs",
      "regimes": [
        "Relational"
      ],
      "split": "Open relational suite",
      "metrics": "AUROC, MAE + TabPFN-Rel",
      "finding": "Reproducible harness comparing relational baselines & TFMs.",
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2608.16319",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/PriorLabs/relarena",
          "type": "gh"
        },
        {
          "label": "TabPFN-Rel",
          "url": "https://github.com/PriorLabs/tabpfn-rel",
          "type": "gh"
        }
      ]
    },
    {
      "name": "GIFT-Eval",
      "venue": "arXiv 2024",
      "scale": "Multi-freq. TS",
      "regimes": [
        "Time Series"
      ],
      "split": "Rolling origin + cov.",
      "metrics": "CRPS, MASE, WQL",
      "finding": "TabPFN-TS excels on zero-shot covariate forecasting.",
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2410.10393",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/SalesforceAIResearch/gift-eval",
          "type": "gh"
        }
      ]
    },
    {
      "name": "fev-bench",
      "venue": "NeurIPS 2025/26",
      "scale": "Realistic TS suite",
      "regimes": [
        "Time Series"
      ],
      "split": "Covariates & multi-freq.",
      "metrics": "SQL, MASE, WQL",
      "finding": "Realistic forecasting evaluation across exogenous covariates.",
      "links": [
        {
          "label": "Paper",
          "url": "https://neurips.cc/virtual/2026/poster/139547",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/autogluon/fev",
          "type": "gh"
        }
      ]
    }
  ],
  "libraries": [
    {
      "name": "TabPFN & Extensions",
      "org": "Prior Labs",
      "focus": "Official TabPFN v2 / 2.5 / 3 / 3.5 inference, extensions & client API.",
      "links": [
        {
          "label": "TabPFN",
          "url": "https://github.com/PriorLabs/TabPFN",
          "type": "gh"
        },
        {
          "label": "Extensions",
          "url": "https://github.com/PriorLabs/tabpfn-extensions",
          "type": "gh"
        },
        {
          "label": "HF Org",
          "url": "https://huggingface.co/Prior-Labs",
          "type": "hf"
        }
      ]
    },
    {
      "name": "TabPFN-Time-Series",
      "org": "Prior Labs",
      "focus": "Zero-shot univariate & covariate time-series forecasting with TabPFN.",
      "links": [
        {
          "label": "GitHub",
          "url": "https://github.com/PriorLabs/tabpfn-time-series",
          "type": "gh"
        }
      ]
    },
    {
      "name": "TabICL & nanoTabICL",
      "org": "Inria SODA",
      "focus": "Scalable open TabICL / TabICLv2 training & million-row inference.",
      "links": [
        {
          "label": "TabICL",
          "url": "https://github.com/soda-inria/tabicl",
          "type": "gh"
        },
        {
          "label": "nanoTabICL",
          "url": "https://github.com/soda-inria/nanotabicl",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/jingang/TabICL",
          "type": "hf"
        }
      ]
    },
    {
      "name": "AutoGluon",
      "org": "Amazon / AutoGluon",
      "focus": "Production AutoML integrating Mitra / Mitra-v2 & frontier TFMs.",
      "links": [
        {
          "label": "GitHub",
          "url": "https://github.com/autogluon/autogluon",
          "type": "gh"
        },
        {
          "label": "Mitra-v2",
          "url": "https://huggingface.co/autogluon/mitra-classifier-2",
          "type": "hf"
        }
      ]
    },
    {
      "name": "LimiX",
      "org": "Stable AI / LimiX",
      "focus": "Contextual mechanism networks & masked joint structured modeling.",
      "links": [
        {
          "label": "GitHub",
          "url": "https://github.com/limix-ldm/LimiX",
          "type": "gh"
        },
        {
          "label": "HF Org",
          "url": "https://huggingface.co/stableai-org",
          "type": "hf"
        }
      ]
    },
    {
      "name": "NVIDIA Structured Data Models",
      "org": "NVIDIA",
      "focus": "Kumo Tabular checkpoints & scalable pretraining infrastructure.",
      "links": [
        {
          "label": "GitHub",
          "url": "https://github.com/NVIDIA/structured-data-models",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/nvidia/Kumo-Tabular",
          "type": "hf"
        }
      ]
    },
    {
      "name": "TFM-Playground",
      "org": "AutoML Freiburg",
      "focus": "Controlled synthetic prior & distribution-shift ablations (O'Prior, etc.).",
      "links": [
        {
          "label": "GitHub",
          "url": "https://github.com/automl/TFM-Playground",
          "type": "gh"
        }
      ]
    },
    {
      "name": "PyTabKit",
      "org": "David Holzmüller et al.",
      "focus": "Strong tuned baselines including RealMLP, TabM, TabR, and GBDTs.",
      "links": [
        {
          "label": "GitHub",
          "url": "https://github.com/dholzmueller/pytabkit",
          "type": "gh"
        }
      ]
    },
    {
      "name": "skrub",
      "org": "Inria / skrub",
      "focus": "Dirty-table preprocessing & semantic feature preparation pipelines.",
      "links": [
        {
          "label": "GitHub",
          "url": "https://github.com/skrub-data/skrub",
          "type": "gh"
        }
      ]
    },
    {
      "name": "TICL (microsoft/ticl)",
      "org": "Microsoft Research",
      "focus": "MotherNet, TabFlex & hypernetwork tabular in-context learning suite.",
      "links": [
        {
          "label": "GitHub",
          "url": "https://github.com/microsoft/ticl",
          "type": "gh"
        }
      ]
    },
    {
      "name": "TALENT",
      "org": "LAMDA-Tabular",
      "focus": "Unified deep tabular & TFM benchmarking and training toolbox.",
      "links": [
        {
          "label": "GitHub",
          "url": "https://github.com/LAMDA-Tabular/TALENT",
          "type": "gh"
        }
      ]
    }
  ],
  "gaps": [
    {
      "id": "GAP-01",
      "pillar": "Priors & Context",
      "title": "Prior Attribution",
      "rqs": "RQ2, RQ4",
      "anchors": "Mitra, TabDPT, O'Prior, TabAbax",
      "tension": "Non-monotonic mixtures; within-model structural coverage correlation weakens or reverses once model averages are removed.",
      "protocol": "Fixed backbone/Muon leave-one-out generator ablations & lineage-isolated real SSL; report paired AUC/CRPS.",
      "accent": "cobalt"
    },
    {
      "id": "GAP-02",
      "pillar": "Priors & Context",
      "title": "Effective Context",
      "rqs": "RQ3, RQ4",
      "anchors": "TabICLv2, TabDPT, TabPFN-3",
      "tension": "Synthetic anchor probes vs. real tables where repeated measurements, asymmetric missingness & naive config averaging degrade.",
      "protocol": "Fixed pool N: cross retrieval × k with replicates & missingness; log VRAM and decomposed Eq. (5) latency.",
      "accent": "cobalt"
    },
    {
      "id": "GAP-03",
      "pillar": "Semantics & Deployment",
      "title": "Semantics vs. Leakage",
      "rqs": "RQ3, RQ4",
      "anchors": "ConTextTab, TabSTAR, TabuLa-8B",
      "tension": "Parent-table leakage & format familiarity drive 71–92% of apparent serialized TLM lift over naive baselines.",
      "protocol": "Factorial anonymize headers, bijectively recode categories, permute free text + mandatory parent-lineage audit.",
      "accent": "burgundy"
    },
    {
      "id": "GAP-04",
      "pillar": "Semantics & Deployment",
      "title": "Non-IID & Scale",
      "rqs": "RQ4, RQ5",
      "anchors": "TabArena, TabReD, BeyondArena",
      "tension": "Temporal & grouped splits invert IID rankings; tuned GBDTs/DL still lead >100K rows & independent large-scale replications are scarce.",
      "protocol": "Outer temporal/grouped splits across scales; matched compute/label budgets; paired fold diffs + failure rates.",
      "accent": "burgundy"
    },
    {
      "id": "GAP-05",
      "pillar": "Reliability & Mechanisms",
      "title": "Probabilistic Reliability",
      "rqs": "RQ4, RQ5",
      "anchors": "ScoringBench, TabReliBench, Clin. Sim",
      "tension": "Near-nominal marginal coverage hides subgroup failures; conformal post-processing adds little; prevalence shift breaks calibration.",
      "protocol": "Co-report RMSE, CRPS, interval width, subgroup coverage & recalibration label budget on identical predictions.",
      "accent": "teal"
    },
    {
      "id": "GAP-06",
      "pillar": "Reliability & Mechanisms",
      "title": "Mechanistic Replication",
      "rqs": "RQ3, RQ4",
      "anchors": "Ye et al., Biloš et al., LimiX-2",
      "tension": "Internal readouts diverge (row-vote vs. prototypes), fail in regression, and expose hub/rank adversarial vulnerabilities.",
      "protocol": "Multi-family (Gen-2/3/CMN) targeted vs. magnitude-matched random interventions across classification & regression.",
      "accent": "teal"
    }
  ],
  "categories": [
    {
      "num": "1",
      "label": "Theoretical Foundations & In-Context Learning",
      "full": "1. Theoretical Foundations & In-Context Learning",
      "count": 8
    },
    {
      "num": "2",
      "label": "Pretraining Paradigms & Inductive Bias",
      "full": "2. Pretraining Paradigms & Inductive Bias",
      "count": 29
    },
    {
      "num": "3",
      "label": "Model Architectures & Mechanistic Interpretability",
      "full": "3. Model Architectures & Mechanistic Interpretability",
      "count": 42
    },
    {
      "num": "4",
      "label": "Inference, Adaptation & Test-Time Compute",
      "full": "4. Inference, Adaptation & Test-Time Compute",
      "count": 20
    },
    {
      "num": "5",
      "label": "Task Extensions, Structured Modalities & Applications",
      "full": "5. Task Extensions, Structured Modalities & Applications",
      "count": 42
    },
    {
      "num": "6",
      "label": "Evaluation, Benchmarks & Probabilistic Reliability",
      "full": "6. Evaluation, Benchmarks & Probabilistic Reliability",
      "count": 22
    },
    {
      "num": "7",
      "label": "Related Surveys & Classic Tabular Baselines",
      "full": "7. Related Surveys & Classic Tabular Baselines",
      "count": 21
    }
  ],
  "papers": [
    {
      "id": 1,
      "key": "muller2022transformers",
      "shortName": "PFN",
      "title": "Transformers Can Do Bayesian Inference",
      "authors": "Samuel Müller, Noah Hollmann, Sebastian Pineda, Josif Grabocka, Frank Hutter",
      "firstAuthor": "Samuel Müller et al.",
      "venue": "ICLR",
      "year": 2022,
      "category": "Theoretical Foundations & In-Context Learning",
      "categoryNum": "1",
      "subcategory": "",
      "paperUrl": "https://openreview.net/forum?id=KSugKcbNf9",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://openreview.net/forum?id=KSugKcbNf9",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/automl/TransformersCanDoBayesianInference",
          "type": "gh"
        },
        {
          "label": "Demo",
          "url": "https://huggingface.co/spaces/samuelinferences/transformers-can-do-bayesian-inference",
          "type": "hf"
        }
      ],
      "bibtex": "@inproceedings{muller2022transformers,\n  author    = {Samuel M{\\\"u}ller and Noah Hollmann and Sebastian Pineda and Josif Grabocka and Frank Hutter},\n  title     = {Transformers Can Do Bayesian Inference},\n  booktitle = {International Conference on Learning Representations (ICLR)},\n  year      = {2022}\n}"
    },
    {
      "id": 2,
      "key": "nagler2023statisticalpfn",
      "shortName": "Statistical PFNs",
      "title": "Statistical Foundations of Prior-Data Fitted Networks",
      "authors": "Nagler, Thomas",
      "firstAuthor": "Thomas Nagler",
      "venue": "ICML",
      "year": 2023,
      "category": "Theoretical Foundations & In-Context Learning",
      "categoryNum": "1",
      "subcategory": "",
      "paperUrl": "https://proceedings.mlr.press/v202/nagler23a.html",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v202/nagler23a.html",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{nagler2023statisticalpfn,\n  author    = {Nagler, Thomas},\n  title     = {Statistical Foundations of {Prior-Data} Fitted Networks},\n  booktitle = {Proceedings of the 40th International Conference on Machine Learning (ICML)},\n  volume    = {202},\n  pages     = {25660--25676},\n  year      = {2023}\n}"
    },
    {
      "id": 3,
      "key": "miftachov2026incontext",
      "shortName": "In-context kernel regression",
      "title": "Interpretable Tabular Foundation Models via In-Context Kernel Regression",
      "authors": "Miftachov, Ratmir, Charron, Bruno, Valentin, Simon",
      "firstAuthor": "Ratmir Miftachov et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Theoretical Foundations & In-Context Learning",
      "categoryNum": "1",
      "subcategory": "",
      "paperUrl": "https://arxiv.org/abs/2602.02162",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2602.02162",
          "type": "paper"
        }
      ],
      "bibtex": "@article{miftachov2026incontext,\n  author  = {Miftachov, Ratmir and Charron, Bruno and Valentin, Simon},\n  title   = {Interpretable Tabular Foundation Models via {In-Context} Kernel Regression},\n  journal = {arXiv preprint arXiv:2602.02162},\n  year    = {2026}\n}"
    },
    {
      "id": 4,
      "key": "shaheen2026tfm",
      "shortName": "TFM Generalization",
      "title": "Understanding the Surprising Generalization Properties of Tabular Foundation Models",
      "authors": "Shaheen, Nour, Ma, Junwei, Labach, Alex, Hutter, Frank, Thomas, Valentin, Caterini, Anthony L.",
      "firstAuthor": "Nour Shaheen et al.",
      "venue": "NeurIPS",
      "year": 2026,
      "category": "Theoretical Foundations & In-Context Learning",
      "categoryNum": "1",
      "subcategory": "",
      "paperUrl": "https://neurips.cc/virtual/2026/poster/150354",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://neurips.cc/virtual/2026/poster/150354",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{shaheen2026tfm,\n  author    = {Shaheen, Nour and Ma, Junwei and Labach, Alex and Hutter, Frank and Thomas, Valentin and Caterini, Anthony L.},\n  title     = {Understanding the Surprising Generalization Properties of Tabular Foundation Models},\n  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},\n  year      = {2026}\n}"
    },
    {
      "id": 5,
      "key": "balef2026inference",
      "shortName": "Inference Dynamics",
      "title": "Is One Layer Enough? Understanding Inference Dynamics in Tabular Foundation Models",
      "authors": "Balef, Amir Rezaei, Koshil, Mykhailo, Eggensperger, Katharina",
      "firstAuthor": "Amir Rezaei Balef et al.",
      "venue": "ICML",
      "year": 2026,
      "category": "Theoretical Foundations & In-Context Learning",
      "categoryNum": "1",
      "subcategory": "",
      "paperUrl": "https://proceedings.mlr.press/v306/balef26a.html",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v306/balef26a.html",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{balef2026inference,\n  author    = {Balef, Amir Rezaei and Koshil, Mykhailo and Eggensperger, Katharina},\n  title     = {Is One Layer Enough? Understanding Inference Dynamics in Tabular Foundation Models},\n  booktitle = {Proceedings of the International Conference on Machine Learning (ICML)},\n  year      = {2026}\n}"
    },
    {
      "id": 6,
      "key": "hassan2026joint",
      "shortName": "Joint Predictive Inference",
      "title": "Efficient Autoregressive Inference for Transformer Probabilistic Models",
      "authors": "Hassan, Conor, Loka, Nasrulloh, Li, Cen-You, Huang, Daolang, Chang, Paul E., Yang, Yang, Silvestrin, Francesco, Kaski, Samuel, Acerbi, Luigi",
      "firstAuthor": "Conor Hassan et al.",
      "venue": "ICLR",
      "year": 2026,
      "category": "Theoretical Foundations & In-Context Learning",
      "categoryNum": "1",
      "subcategory": "",
      "paperUrl": "https://proceedings.iclr.cc/paper_files/paper/2026/hash/8c5111676c19e5945473acf20ad7026f-Abstract-Conference.html",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.iclr.cc/paper_files/paper/2026/hash/8c5111676c19e5945473acf20ad7026f-Abstract-Conference.html",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{hassan2026joint,\n  author    = {Hassan, Conor and Loka, Nasrulloh and Li, Cen-You and Huang, Daolang and Chang, Paul E. and Yang, Yang and Silvestrin, Francesco and Kaski, Samuel and Acerbi, Luigi},\n  title     = {Efficient Autoregressive Inference for Transformer Probabilistic Models},\n  booktitle = {International Conference on Learning Representations (ICLR)},\n  year      = {2026}\n}"
    },
    {
      "id": 7,
      "key": "vaswani2017attention",
      "shortName": "Transformer",
      "title": "Attention Is All You Need",
      "authors": "Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, \\Lukasz Kaiser, Illia Polosukhin",
      "firstAuthor": "Ashish Vaswani et al.",
      "venue": "NeurIPS",
      "year": 2017,
      "category": "Theoretical Foundations & In-Context Learning",
      "categoryNum": "1",
      "subcategory": "",
      "paperUrl": "https://arxiv.org/abs/1706.03762",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/1706.03762",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{vaswani2017attention,\n  author    = {Ashish Vaswani and Noam Shazeer and Niki Parmar and Jakob Uszkoreit and Llion Jones and Aidan N. Gomez and {\\L}ukasz Kaiser and Illia Polosukhin},\n  title     = {Attention Is All You Need},\n  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},\n  year      = {2017}\n}"
    },
    {
      "id": 8,
      "key": "lee2019settransformer",
      "shortName": "Set Transformer",
      "title": "Set Transformer: A Framework for Attention-based Permutation-Invariant Neural Networks",
      "authors": "Juho Lee, Yoonho Lee, Jungtaek Kim, Adam Kosiorek, Seungjin Choi, Yee Whye Teh",
      "firstAuthor": "Juho Lee et al.",
      "venue": "ICML",
      "year": 2019,
      "category": "Theoretical Foundations & In-Context Learning",
      "categoryNum": "1",
      "subcategory": "",
      "paperUrl": "https://proceedings.mlr.press/v97/lee19d.html",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v97/lee19d.html",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{lee2019settransformer,\n  author    = {Juho Lee and Yoonho Lee and Jungtaek Kim and Adam Kosiorek and Seungjin Choi and Yee Whye Teh},\n  title     = {Set Transformer: A Framework for Attention-based Permutation-Invariant Neural Networks},\n  booktitle = {Proceedings of the International Conference on Machine Learning (ICML)},\n  year      = {2019}\n}"
    },
    {
      "id": 9,
      "key": "hollmann2023tabpfn",
      "shortName": "TabPFN v1",
      "title": "TabPFN: A Transformer That Solves Small Tabular Classification Problems in a Second",
      "authors": "Hollmann, Noah, Müller, Samuel, Eggensperger, Katharina, Hutter, Frank",
      "firstAuthor": "Noah Hollmann et al.",
      "venue": "ICLR",
      "year": 2023,
      "category": "Pretraining Paradigms & Inductive Bias",
      "categoryNum": "2",
      "subcategory": "Synthetic Task Priors & Observation Realism",
      "paperUrl": "https://openreview.net/forum?id=cp5PvcI6w8_",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://openreview.net/forum?id=cp5PvcI6w8_",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/automl/TabPFN",
          "type": "gh"
        },
        {
          "label": "Demo",
          "url": "https://huggingface.co/spaces/TabPFN/TabPFNPrediction",
          "type": "hf"
        }
      ],
      "bibtex": "@inproceedings{hollmann2023tabpfn,\n  author    = {Hollmann, Noah and Müller, Samuel and Eggensperger, Katharina and Hutter, Frank},\n  title     = {{TabPFN}: A Transformer That Solves Small Tabular Classification Problems in a Second},\n  booktitle = {International Conference on Learning Representations (ICLR)},\n  year      = {2023}\n}"
    },
    {
      "id": 10,
      "key": "hollmann2025tabpfnv2",
      "shortName": "TabPFN v2",
      "title": "Accurate predictions on small data with a tabular foundation model",
      "authors": "Noah Hollmann, Samuel Müller, Lennart Purucker, Arjun Krishnakumar, Max Körfer, Shi Bin Hoo, Robin Tibor Schirrmeister, Frank Hutter",
      "firstAuthor": "Noah Hollmann et al.",
      "venue": "Nature",
      "year": 2025,
      "category": "Pretraining Paradigms & Inductive Bias",
      "categoryNum": "2",
      "subcategory": "Synthetic Task Priors & Observation Realism",
      "paperUrl": "https://www.nature.com/articles/s41586-024-08328-6",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://www.nature.com/articles/s41586-024-08328-6",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/PriorLabs/TabPFN",
          "type": "gh"
        },
        {
          "label": "HF-Clf",
          "url": "https://huggingface.co/Prior-Labs/TabPFN-v2-clf",
          "type": "hf"
        },
        {
          "label": "HF-Reg",
          "url": "https://huggingface.co/Prior-Labs/TabPFN-v2-reg",
          "type": "hf"
        }
      ],
      "bibtex": "@article{hollmann2025tabpfnv2,\n  author    = {Noah Hollmann and Samuel Müller and Lennart Purucker and Arjun Krishnakumar and Max Körfer and Shi Bin Hoo and Robin Tibor Schirrmeister and Frank Hutter},\n  title     = {Accurate predictions on small data with a tabular foundation model},\n  journal = {Nature},\n  volume    = {637},\n  number    = {8045},\n  pages     = {319--326},\n  year      = {2025}\n}"
    },
    {
      "id": 11,
      "key": "breejen2024tabforestpfn",
      "shortName": "TabForestPFN",
      "title": "Fine-tuned In-Context Learning Transformers are Excellent Tabular Data Classifiers",
      "authors": "Breejen, Felix den, Bae, Sangmin, Cha, Stephen, Yun, Se-Young",
      "firstAuthor": "Felix den Breejen et al.",
      "venue": "arXiv",
      "year": 2024,
      "category": "Pretraining Paradigms & Inductive Bias",
      "categoryNum": "2",
      "subcategory": "Synthetic Task Priors & Observation Realism",
      "paperUrl": "https://arxiv.org/abs/2405.13396",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2405.13396",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/FelixdenBreejen/TabForestPFN",
          "type": "gh"
        }
      ],
      "bibtex": "@article{breejen2024tabforestpfn,\n  author  = {Breejen, Felix den and Bae, Sangmin and Cha, Stephen and Yun, Se-Young},\n  title   = {Fine-tuned {In-Context} Learning Transformers are Excellent Tabular Data Classifiers},\n  journal = {arXiv preprint arXiv:2405.13396},\n  year    = {2024}\n}"
    },
    {
      "id": 12,
      "key": "zhang2025mitra",
      "shortName": "Mitra",
      "title": "Mitra: Mixed Synthetic Priors for Enhancing Tabular Foundation Models",
      "authors": "Xiyuan Zhang, Danielle Maddix Robinson, Junming Yin, Nick Erickson, Abdul Fatir Ansari, Boran Han, Shuai Zhang, Leman Akoglu, Christos Faloutsos, Michael Mahoney, Tony Hu, Huzefa Rangwala, George Karypis, Yuyang (Bernie) Wang",
      "firstAuthor": "Xiyuan Zhang et al.",
      "venue": "NeurIPS",
      "year": 2025,
      "category": "Pretraining Paradigms & Inductive Bias",
      "categoryNum": "2",
      "subcategory": "Synthetic Task Priors & Observation Realism",
      "paperUrl": "https://proceedings.neurips.cc/paper_files/paper/2025/hash/177d68f4adef163b7b123b5c5adb3c60-Abstract-Conference.html",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.neurips.cc/paper_files/paper/2025/hash/177d68f4adef163b7b123b5c5adb3c60-Abstract-Conference.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/autogluon/autogluon",
          "type": "gh"
        },
        {
          "label": "HF-Clf",
          "url": "https://huggingface.co/autogluon/mitra-classifier",
          "type": "hf"
        },
        {
          "label": "HF-Reg",
          "url": "https://huggingface.co/autogluon/mitra-regressor",
          "type": "hf"
        }
      ],
      "bibtex": "@inproceedings{zhang2025mitra,\n  author    = {Xiyuan Zhang and Danielle Maddix Robinson and Junming Yin and Nick Erickson and Abdul Fatir Ansari and Boran Han and Shuai Zhang and Leman Akoglu and Christos Faloutsos and Michael Mahoney and Tony Hu and Huzefa Rangwala and George Karypis and Yuyang (Bernie) Wang},\n  title     = {Mitra: Mixed Synthetic Priors for Enhancing Tabular Foundation Models},\n  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},\n  year      = {2025}\n}"
    },
    {
      "id": 13,
      "key": "tao2026mitrav2",
      "shortName": "Mitra-v2",
      "title": "Mitra-v2 Technical Report",
      "authors": "Tao, Yefan, Zhang, Xiyuan, Liu, Xinyi, Han, Boran, Maddix, Danielle, Fang, Haoyang, Han, Zhen, Gai, Jiading, Liu, Xuanqing, Bohlke-Schneider, Michael, Yuyang, Wang, Friedland, Gerald, Mah, Kevan, Lee, Chris, Kong, Chris",
      "firstAuthor": "Yefan Tao et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Pretraining Paradigms & Inductive Bias",
      "categoryNum": "2",
      "subcategory": "Synthetic Task Priors & Observation Realism",
      "paperUrl": "https://arxiv.org/abs/2609.04540",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2609.04540",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/autogluon/autogluon",
          "type": "gh"
        },
        {
          "label": "HF-Clf",
          "url": "https://huggingface.co/autogluon/mitra-classifier-2",
          "type": "hf"
        },
        {
          "label": "HF-Reg",
          "url": "https://huggingface.co/autogluon/mitra-regressor-2",
          "type": "hf"
        }
      ],
      "bibtex": "@article{tao2026mitrav2,\n  author  = {Tao, Yefan and Zhang, Xiyuan and Liu, Xinyi and Han, Boran and Maddix, Danielle and Fang, Haoyang and Han, Zhen and Gai, Jiading and Liu, Xuanqing and Bohlke-Schneider, Michael and Yuyang and Wang and Friedland, Gerald and Mah, Kevan and Lee, Chris and Kong, Chris},\n  title   = {{Mitra-v2} Technical Report},\n  journal = {arXiv preprint arXiv:2609.04540},\n  year    = {2026}\n}"
    },
    {
      "id": 14,
      "key": "wu2025apt",
      "shortName": "APT",
      "title": "Zero-shot Meta-learning for Tabular Prediction Tasks with Adversarially Pre-trained Transformer",
      "authors": "Wu, Yulun, Bergman, Doron L.",
      "firstAuthor": "Yulun Wu et al.",
      "venue": "ICML",
      "year": 2025,
      "category": "Pretraining Paradigms & Inductive Bias",
      "categoryNum": "2",
      "subcategory": "Synthetic Task Priors & Observation Realism",
      "paperUrl": "https://proceedings.mlr.press/v267/wu25c.html",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v267/wu25c.html",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{wu2025apt,\n  author    = {Wu, Yulun and Bergman, Doron L.},\n  title     = {Zero-shot Meta-learning for Tabular Prediction Tasks with Adversarially Pre-trained Transformer},\n  booktitle = {Proceedings of the International Conference on Machine Learning (ICML)},\n  year      = {2025}\n}"
    },
    {
      "id": 15,
      "key": "peroni2026radtfm",
      "shortName": "RAD-TFM",
      "title": "RAD-TFM: Robust and Domain-Adapted Tabular Foundation Models",
      "authors": "Peroni, Matthew, Le, Franck, Sheinin, Vadim",
      "firstAuthor": "Matthew Peroni et al.",
      "venue": "NeurIPS",
      "year": 2026,
      "category": "Pretraining Paradigms & Inductive Bias",
      "categoryNum": "2",
      "subcategory": "Synthetic Task Priors & Observation Realism",
      "paperUrl": "https://neurips.cc/virtual/2026/poster/155295",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://neurips.cc/virtual/2026/poster/155295",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{peroni2026radtfm,\n  author    = {Peroni, Matthew and Le, Franck and Sheinin, Vadim},\n  title     = {{RAD-TFM}: Robust and {Domain-Adapted} Tabular Foundation Models},\n  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},\n  year      = {2026}\n}"
    },
    {
      "id": 16,
      "key": "bouadi2026shapingprior",
      "shortName": "Shaping the Prior",
      "title": "Shaping the Prior: How Synthetic Task Distributions Determine Tabular Foundation Model Quality",
      "authors": "Bouadi, Mohamed, Bouarour, Nassim, Kulkarni, Varun, Dubey, Shivam, Tanna, Aditya, Sankarapu, Vinay Kumar",
      "firstAuthor": "Mohamed Bouadi et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Pretraining Paradigms & Inductive Bias",
      "categoryNum": "2",
      "subcategory": "Synthetic Task Priors & Observation Realism",
      "paperUrl": "https://arxiv.org/abs/2605.18971",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2605.18971",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/automl/TFM-Playground",
          "type": "gh"
        }
      ],
      "bibtex": "@article{bouadi2026shapingprior,\n  author  = {Bouadi, Mohamed and Bouarour, Nassim and Kulkarni, Varun and Dubey, Shivam and Tanna, Aditya and Sankarapu, Vinay Kumar},\n  title   = {Shaping the Prior: How Synthetic Task Distributions Determine Tabular Foundation Model Quality},\n  journal = {arXiv preprint arXiv:2605.18971},\n  year    = {2026}\n}"
    },
    {
      "id": 17,
      "key": "cheng2026tababax",
      "shortName": "TabAbax",
      "title": "TabAbax: A Tabular Foundation Model Technical Report",
      "authors": "Zhixiong Cheng, Xiaoyun Gao, Shiyuan Han, Jingjing Suo, Zhengli Wang",
      "firstAuthor": "Zhixiong Cheng et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Pretraining Paradigms & Inductive Bias",
      "categoryNum": "2",
      "subcategory": "Synthetic Task Priors & Observation Realism",
      "paperUrl": "https://arxiv.org/abs/2611.00562",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2611.00562",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/tababax-research/TabAbax",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/tababax-ai/TabAbax",
          "type": "hf"
        }
      ],
      "bibtex": "@article{cheng2026tababax,\n  author  = {Zhixiong Cheng and Xiaoyun Gao and Shiyuan Han and Jingjing Suo and Zhengli Wang},\n  title   = {{TabAbax}: A Tabular Foundation Model Technical Report},\n  journal = {arXiv preprint arXiv:2611.00562},\n  year    = {2026}\n}"
    },
    {
      "id": 18,
      "key": "kong2026tabfm",
      "shortName": "TabFM",
      "title": "TabFM: A Zero-Shot Foundation Model for Tabular Data",
      "authors": "Weihao Kong, Erez Louidor Ilan, Shuxin Nie, Taman Narayan, Rajat Sen, Yichen Zhou, Deqing Fu, Samet Oymak, Abhimanyu Das",
      "firstAuthor": "Weihao Kong et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Pretraining Paradigms & Inductive Bias",
      "categoryNum": "2",
      "subcategory": "Synthetic Task Priors & Observation Realism",
      "paperUrl": "https://arxiv.org/abs/2609.37959",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2609.37959",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/google-research/tabfm",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/google/tabfm-1.1.0-pytorch",
          "type": "hf"
        }
      ],
      "bibtex": "@article{kong2026tabfm,\n  author  = {Weihao Kong and Erez Louidor Ilan and Shuxin Nie and Taman Narayan and Rajat Sen and Yichen Zhou and Deqing Fu and Samet Oymak and Abhimanyu Das},\n  title   = {{TabFM}: A {Zero-Shot} Foundation Model for Tabular Data},\n  journal = {arXiv preprint arXiv:2609.37959},\n  year    = {2026}\n}"
    },
    {
      "id": 19,
      "key": "cheng2026two",
      "shortName": "Two Is Enough",
      "title": "Two Is Enough: Binary Classification Priors Suffice for Multi-Class In-Context Tabular Prediction",
      "authors": "Cheng, Zhixiong, Han, Shiyuan, Suo, Jingjing, Wang, Zhengli",
      "firstAuthor": "Zhixiong Cheng et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Pretraining Paradigms & Inductive Bias",
      "categoryNum": "2",
      "subcategory": "Synthetic Task Priors & Observation Realism",
      "paperUrl": "https://arxiv.org/abs/2610.27569",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2610.27569",
          "type": "paper"
        }
      ],
      "bibtex": "@article{cheng2026two,\n  author  = {Cheng, Zhixiong and Han, Shiyuan and Suo, Jingjing and Wang, Zhengli},\n  title   = {Two Is Enough: Binary Classification Priors Suffice for {Multi-Class} {In-Context} Tabular Prediction},\n  journal = {arXiv preprint arXiv:2610.27569},\n  year    = {2026}\n}"
    },
    {
      "id": 20,
      "key": "zifeng2022transtab",
      "shortName": "TransTab",
      "title": "TransTab: Learning Transferable Tabular Transformers Across Tables",
      "authors": "Zifeng Wang, Jimeng Sun",
      "firstAuthor": "Zifeng Wang et al.",
      "venue": "NeurIPS",
      "year": 2022,
      "category": "Pretraining Paradigms & Inductive Bias",
      "categoryNum": "2",
      "subcategory": "Real-Table Self-Supervision, Masked Modeling & Cross-Table Transfer",
      "paperUrl": "https://proceedings.neurips.cc/paper_files/paper/2022/hash/1377f76686d56439a2bd7a91859972f5-Abstract-Conference.html",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.neurips.cc/paper_files/paper/2022/hash/1377f76686d56439a2bd7a91859972f5-Abstract-Conference.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/RyanWangZf/transtab",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{zifeng2022transtab,\n  author    = {Zifeng Wang and Jimeng Sun},\n  title     = {{TransTab}: Learning Transferable Tabular Transformers Across Tables},\n  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},\n  year      = {2022}\n}"
    },
    {
      "id": 21,
      "key": "nam2023stunt",
      "shortName": "STUNT",
      "title": "STUNT: Few-shot Tabular Learning with Self-generated Tasks from Unlabeled Tables",
      "authors": "Nam, Jaehyun, Tack, Jihoon, Lee, Kyungmin, Lee, Hankook, Shin, Jinwoo",
      "firstAuthor": "Jaehyun Nam et al.",
      "venue": "ICLR",
      "year": 2023,
      "category": "Pretraining Paradigms & Inductive Bias",
      "categoryNum": "2",
      "subcategory": "Real-Table Self-Supervision, Masked Modeling & Cross-Table Transfer",
      "paperUrl": "https://openreview.net/forum?id=_xlsjehDvlY",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://openreview.net/forum?id=_xlsjehDvlY",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/jaehyun513/STUNT",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{nam2023stunt,\n  author    = {Nam, Jaehyun and Tack, Jihoon and Lee, Kyungmin and Lee, Hankook and Shin, Jinwoo},\n  title     = {{STUNT}: Few-shot Tabular Learning with Self-generated Tasks from Unlabeled Tables},\n  booktitle = {International Conference on Learning Representations (ICLR)},\n  year      = {2023}\n}"
    },
    {
      "id": 22,
      "key": "zhu2023xtab",
      "shortName": "XTab",
      "title": "XTab: Cross-table Pretraining for Tabular Transformers",
      "authors": "Zhu, Bingzhao, Shi, Xingjian, Erickson, Nick, Li, Mu, Karypis, George, Shoaran, Mahsa",
      "firstAuthor": "Bingzhao Zhu et al.",
      "venue": "ICML",
      "year": 2023,
      "category": "Pretraining Paradigms & Inductive Bias",
      "categoryNum": "2",
      "subcategory": "Real-Table Self-Supervision, Masked Modeling & Cross-Table Transfer",
      "paperUrl": "https://proceedings.mlr.press/v202/zhu23k.html",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v202/zhu23k.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/BingzhaoZhu/XTab",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{zhu2023xtab,\n  author    = {Zhu, Bingzhao and Shi, Xingjian and Erickson, Nick and Li, Mu and Karypis, George and Shoaran, Mahsa},\n  title     = {{XTab}: Cross-table Pretraining for Tabular Transformers},\n  booktitle = {Proceedings of the International Conference on Machine Learning (ICML)},\n  year      = {2023}\n}"
    },
    {
      "id": 23,
      "key": "levin2023deep",
      "shortName": "Deep Tabular Transfer",
      "title": "Transfer Learning with Deep Tabular Models",
      "authors": "Levin, Roman, Cherepanova, Valeriia, Schwarzschild, Avi, Bansal, Arpit, Bruss, C. Bayan, Goldstein, Tom, Wilson, Andrew Gordon, Goldblum, Micah",
      "firstAuthor": "Roman Levin et al.",
      "venue": "ICLR",
      "year": 2023,
      "category": "Pretraining Paradigms & Inductive Bias",
      "categoryNum": "2",
      "subcategory": "Real-Table Self-Supervision, Masked Modeling & Cross-Table Transfer",
      "paperUrl": "https://openreview.net/forum?id=b0RuGUYo8pA",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://openreview.net/forum?id=b0RuGUYo8pA",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{levin2023deep,\n  author    = {Levin, Roman and Cherepanova, Valeriia and Schwarzschild, Avi and Bansal, Arpit and Bruss, C. Bayan and Goldstein, Tom and Wilson, Andrew Gordon and Goldblum, Micah},\n  title     = {Transfer Learning with Deep Tabular Models},\n  booktitle = {International Conference on Learning Representations (ICLR)},\n  year      = {2023}\n}"
    },
    {
      "id": 24,
      "key": "ye2023tabptm",
      "shortName": "TabPTM",
      "title": "Rethinking Pre-Training in Tabular Data: A Neighborhood Embedding Perspective",
      "authors": "Ye, Han-Jia, Zhou, Qi-Le, Yin, Huai-Hong, Zhan, De-Chuan, Chao, Wei-Lun",
      "firstAuthor": "Han-Jia Ye et al.",
      "venue": "arXiv",
      "year": 2023,
      "category": "Pretraining Paradigms & Inductive Bias",
      "categoryNum": "2",
      "subcategory": "Real-Table Self-Supervision, Masked Modeling & Cross-Table Transfer",
      "paperUrl": "https://arxiv.org/abs/2311.00055",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2311.00055",
          "type": "paper"
        }
      ],
      "bibtex": "@article{ye2023tabptm,\n  author  = {Ye, Han-Jia and Zhou, Qi-Le and Yin, Huai-Hong and Zhan, De-Chuan and Chao, Wei-Lun},\n  title   = {Rethinking {Pre-Training} in Tabular Data: A Neighborhood Embedding Perspective},\n  journal = {arXiv preprint arXiv:2311.00055},\n  year    = {2023}\n}"
    },
    {
      "id": 25,
      "key": "yang2024unitabe",
      "shortName": "UniTabE",
      "title": "UniTabE: A Universal Pretraining Protocol for Tabular Foundation Model in Data Science",
      "authors": "Yang, Yazheng, Wang, Yuqi, Liu, Guang, Wu, Ledell, Liu, Qi",
      "firstAuthor": "Yazheng Yang et al.",
      "venue": "ICLR",
      "year": 2024,
      "category": "Pretraining Paradigms & Inductive Bias",
      "categoryNum": "2",
      "subcategory": "Real-Table Self-Supervision, Masked Modeling & Cross-Table Transfer",
      "paperUrl": "https://openreview.net/forum?id=6LLho5X6xV",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://openreview.net/forum?id=6LLho5X6xV",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/OldBirdAZ/UniTabE",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{yang2024unitabe,\n  author    = {Yang, Yazheng and Wang, Yuqi and Liu, Guang and Wu, Ledell and Liu, Qi},\n  title     = {{UniTabE}: A Universal Pretraining Protocol for Tabular Foundation Model in Data Science},\n  booktitle = {International Conference on Learning Representations (ICLR)},\n  year      = {2024}\n}"
    },
    {
      "id": 26,
      "key": "chao2024cm2",
      "shortName": "CM2",
      "title": "Towards Cross-Table Masked Pretraining for Web Data Mining",
      "authors": "Chao Ye, Guoshan Lu, Haobo Wang, Liyao Li, Sai Wu, Gang Chen, Junbo Zhao",
      "firstAuthor": "Chao Ye et al.",
      "venue": "WWW",
      "year": 2024,
      "category": "Pretraining Paradigms & Inductive Bias",
      "categoryNum": "2",
      "subcategory": "Real-Table Self-Supervision, Masked Modeling & Cross-Table Transfer",
      "paperUrl": "https://doi.org/10.1145/3589334.3645707",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.1145/3589334.3645707",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/Chao-Ye/CM2",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{chao2024cm2,\n  author    = {Chao Ye and Guoshan Lu and Haobo Wang and Liyao Li and Sai Wu and Gang Chen and Junbo Zhao},\n  title     = {Towards {Cross-Table} Masked Pretraining for Web Data Mining},\n  booktitle = {Proceedings of the ACM Web Conference (WWW)},\n  year      = {2024}\n}"
    },
    {
      "id": 27,
      "key": "chen2024xtformer",
      "shortName": "XTFormer",
      "title": "Cross-Table Pretraining towards a Universal Function Space for Heterogeneous Tabular Data",
      "authors": "Chen, Jintai, Lin, Zhen, Chen, Qiyuan, Sun, Jimeng",
      "firstAuthor": "Jintai Chen et al.",
      "venue": "arXiv",
      "year": 2024,
      "category": "Pretraining Paradigms & Inductive Bias",
      "categoryNum": "2",
      "subcategory": "Real-Table Self-Supervision, Masked Modeling & Cross-Table Transfer",
      "paperUrl": "https://arxiv.org/abs/2406.00281",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2406.00281",
          "type": "paper"
        }
      ],
      "bibtex": "@article{chen2024xtformer,\n  author  = {Chen, Jintai and Lin, Zhen and Chen, Qiyuan and Sun, Jimeng},\n  title   = {{Cross-Table} Pretraining towards a Universal Function Space for Heterogeneous Tabular Data},\n  journal = {arXiv preprint arXiv:2406.00281},\n  year    = {2024}\n}"
    },
    {
      "id": 28,
      "key": "spinaci2024portal",
      "shortName": "PORTAL",
      "title": "PORTAL: Scalable Tabular Foundation Models via Content-Specific Tokenization",
      "authors": "Spinaci, Marco, Polewczyk, Marek, Hoffart, Johannes, Kohler, Markus C., Thelin, Sam, Klein, Tassilo",
      "firstAuthor": "Marco Spinaci et al.",
      "venue": "NeurIPS",
      "year": 2024,
      "category": "Pretraining Paradigms & Inductive Bias",
      "categoryNum": "2",
      "subcategory": "Real-Table Self-Supervision, Masked Modeling & Cross-Table Transfer",
      "paperUrl": "https://arxiv.org/abs/2410.13516",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2410.13516",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/SAP-samples/portal",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{spinaci2024portal,\n  author    = {Spinaci, Marco and Polewczyk, Marek and Hoffart, Johannes and Kohler, Markus C. and Thelin, Sam and Klein, Tassilo},\n  title     = {{PORTAL}: Scalable Tabular Foundation Models via {Content-Specific} Tokenization},\n  booktitle = {NeurIPS Workshop on Table Representation Learning},\n  year      = {2024}\n}"
    },
    {
      "id": 29,
      "key": "ma2025tabdpt",
      "shortName": "TabDPT",
      "title": "TabDPT: Scaling Tabular Foundation Models on Real Data",
      "authors": "Junwei Ma, Valentin Thomas, Rasa Hosseinzadeh, Alex Labach, Hamidreza Kamkari, Jesse C. Cresswell, Keyvan Golestan, Guangwei Yu, Anthony L. Caterini, Maksims Volkovs",
      "firstAuthor": "Junwei Ma et al.",
      "venue": "NeurIPS",
      "year": 2025,
      "category": "Pretraining Paradigms & Inductive Bias",
      "categoryNum": "2",
      "subcategory": "Real-Table Self-Supervision, Masked Modeling & Cross-Table Transfer",
      "paperUrl": "https://proceedings.neurips.cc/paper_files/paper/2025/hash/fc0e3f908a2116ba529ad0a1530a3675-Abstract-Conference.html",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.neurips.cc/paper_files/paper/2025/hash/fc0e3f908a2116ba529ad0a1530a3675-Abstract-Conference.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/layer6ai-labs/TabDPT-inference",
          "type": "gh"
        },
        {
          "label": "Train",
          "url": "https://github.com/layer6ai-labs/TabDPT-training",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/Layer6/TabDPT",
          "type": "hf"
        }
      ],
      "bibtex": "@inproceedings{ma2025tabdpt,\n  author    = {Junwei Ma and Valentin Thomas and Rasa Hosseinzadeh and Alex Labach and Hamidreza Kamkari and Jesse C. Cresswell and Keyvan Golestan and Guangwei Yu and Anthony L. Caterini and Maksims Volkovs},\n  title     = {{TabDPT}: Scaling Tabular Foundation Models on Real Data},\n  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},\n  year      = {2025}\n}"
    },
    {
      "id": 30,
      "key": "hosseinzadeh2026tabdptturbo",
      "shortName": "TabDPT-Turbo",
      "title": "TabDPT-Turbo: Efficient In-Context Learning for Tabular Prediction",
      "authors": "Hosseinzadeh, Rasa, Labach, Alex, Xue, Zexin, Han, Shuyi, Thomas, Valentin, Caterini, Anthony L.",
      "firstAuthor": "Rasa Hosseinzadeh et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Pretraining Paradigms & Inductive Bias",
      "categoryNum": "2",
      "subcategory": "Real-Table Self-Supervision, Masked Modeling & Cross-Table Transfer",
      "paperUrl": "https://arxiv.org/abs/2608.01400",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2608.01400",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/layer6ai-labs/TabDPT-inference",
          "type": "gh"
        }
      ],
      "bibtex": "@article{hosseinzadeh2026tabdptturbo,\n  author  = {Hosseinzadeh, Rasa and Labach, Alex and Xue, Zexin and Han, Shuyi and Thomas, Valentin and Caterini, Anthony L.},\n  title   = {{TabDPT-Turbo}: Efficient {In-Context} Learning for Tabular Prediction},\n  journal = {arXiv preprint arXiv:2608.01400},\n  year    = {2026}\n}"
    },
    {
      "id": 31,
      "key": "ma2025singletable",
      "shortName": "Single-Table TFM",
      "title": "Generalization Can Emerge in Tabular Foundation Models From a Single Table",
      "authors": "Ma, Junwei, Shaheen, Nour, Labach, Alex, Mhedhbi, Amine, Hutter, Frank, Caterini, Anthony L., Thomas, Valentin",
      "firstAuthor": "Junwei Ma et al.",
      "venue": "arXiv",
      "year": 2025,
      "category": "Pretraining Paradigms & Inductive Bias",
      "categoryNum": "2",
      "subcategory": "Real-Table Self-Supervision, Masked Modeling & Cross-Table Transfer",
      "paperUrl": "https://arxiv.org/abs/2511.09665",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2511.09665",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/layer6ai-labs/TabDPT-inference",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{ma2025singletable,\n  author    = {Ma, Junwei and Shaheen, Nour and Labach, Alex and Mhedhbi, Amine and Hutter, Frank and Caterini, Anthony L. and Thomas, Valentin},\n  title     = {Generalization Can Emerge in Tabular Foundation Models From a Single Table},\n  booktitle = {EurIPS Workshop on AI for Tabular Data},\n  year      = {2025}\n}"
    },
    {
      "id": 32,
      "key": "jeon2026tabular",
      "shortName": "Tabular JEPA",
      "title": "A JEPA Recipe for Tabular Foundation Models",
      "authors": "Jeon, Mingyu, Cho, Suwan, Suh, Jae Young",
      "firstAuthor": "Mingyu Jeon et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Pretraining Paradigms & Inductive Bias",
      "categoryNum": "2",
      "subcategory": "Real-Table Self-Supervision, Masked Modeling & Cross-Table Transfer",
      "paperUrl": "https://arxiv.org/abs/2609.25541",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2609.25541",
          "type": "paper"
        }
      ],
      "bibtex": "@article{jeon2026tabular,\n  author  = {Jeon, Mingyu and Cho, Suwan and Suh, Jae Young},\n  title   = {A {JEPA} Recipe for Tabular Foundation Models},\n  journal = {arXiv preprint arXiv:2609.25541},\n  year    = {2026}\n}"
    },
    {
      "id": 33,
      "key": "tianping2023taptap",
      "shortName": "TapTap",
      "title": "Generative Table Pre-training Empowers Models for Tabular Prediction",
      "authors": "Tianping Zhang, Shaowen Wang, Shuicheng Yan, Li Jian, Qian Liu",
      "firstAuthor": "Tianping Zhang et al.",
      "venue": "EMNLP",
      "year": 2023,
      "category": "Pretraining Paradigms & Inductive Bias",
      "categoryNum": "2",
      "subcategory": "Real-Table Self-Supervision, Masked Modeling & Cross-Table Transfer",
      "paperUrl": "https://aclanthology.org/2023.emnlp-main.917/",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://aclanthology.org/2023.emnlp-main.917/",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{tianping2023taptap,\n  author    = {Tianping Zhang and Shaowen Wang and Shuicheng Yan and Li Jian and Qian Liu},\n  title     = {Generative Table Pre-training Empowers Models for Tabular Prediction},\n  booktitle = {Proceedings of the Conference on Empirical Methods in Natural Language Processing (EMNLP)},\n  year      = {2023}\n}"
    },
    {
      "id": 34,
      "key": "garg2025realtabpfn",
      "shortName": "Real-TabPFN",
      "title": "Real-TabPFN: Improving Tabular Foundation Models via Continued Pre-training With Real-World Data",
      "authors": "Garg, Anurag, Ali, Muhammad, Hollmann, Noah, Purucker, Lennart, Müller, Samuel, Hutter, Frank",
      "firstAuthor": "Anurag Garg et al.",
      "venue": "arXiv",
      "year": 2025,
      "category": "Pretraining Paradigms & Inductive Bias",
      "categoryNum": "2",
      "subcategory": "Training Curricula, Continuation & Attribution Diagnostics",
      "paperUrl": "https://arxiv.org/abs/2507.03971",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2507.03971",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/PriorLabs/TabPFN",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/Prior-Labs/TabPFN-v2-clf",
          "type": "hf"
        }
      ],
      "bibtex": "@inproceedings{garg2025realtabpfn,\n  author    = {Garg, Anurag and Ali, Muhammad and Hollmann, Noah and Purucker, Lennart and Müller, Samuel and Hutter, Frank},\n  title     = {{Real-TabPFN}: Improving Tabular Foundation Models via Continued Pre-training With {Real-World} Data},\n  booktitle = {ICML Workshop on Foundation Models for Structured Data},\n  year      = {2025}\n}"
    },
    {
      "id": 35,
      "key": "turkmen2026evaluatingpriors",
      "shortName": "Evaluating Data Priors",
      "title": "Towards Evaluating Data Priors for Tabular Foundation Models",
      "authors": "Türkmen, Zeynep, Kaya, Kür\\csat, Pfefferle, Alexander, Hutter, Frank",
      "firstAuthor": "Zeynep Türkmen et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Pretraining Paradigms & Inductive Bias",
      "categoryNum": "2",
      "subcategory": "Training Curricula, Continuation & Attribution Diagnostics",
      "paperUrl": "https://arxiv.org/abs/2606.29241",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2606.29241",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/automl/TFM-Playground",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{turkmen2026evaluatingpriors,\n  author    = {Türkmen, Zeynep and Kaya, Kür{\\c{s}}at and Pfefferle, Alexander and Hutter, Frank},\n  title     = {Towards Evaluating Data Priors for Tabular Foundation Models},\n  booktitle = {2nd ICML Workshop on Foundation Models for Structured Data},\n  year      = {2026}\n}"
    },
    {
      "id": 36,
      "key": "zhao2026structuralcoverage",
      "shortName": "Structural Coverage",
      "title": "From Synthetic Priors to Model Behavior: Structural Coverage in Tabular Foundation Models",
      "authors": "Zhao, He, Thompson, Ryan, Steinberg, Daniel M., Rahman, Ashfaqur, Bonilla, Edwin V., Ong, Cheng Soon",
      "firstAuthor": "He Zhao et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Pretraining Paradigms & Inductive Bias",
      "categoryNum": "2",
      "subcategory": "Training Curricula, Continuation & Attribution Diagnostics",
      "paperUrl": "https://arxiv.org/abs/2609.06912",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2609.06912",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/hezgit/TFM_structural_coverage",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{zhao2026structuralcoverage,\n  author    = {Zhao, He and Thompson, Ryan and Steinberg, Daniel M. and Rahman, Ashfaqur and Bonilla, Edwin V. and Ong, Cheng Soon},\n  title     = {From Synthetic Priors to Model Behavior: Structural Coverage in Tabular Foundation Models},\n  booktitle = {NeurIPS Workshop on Attributing Model Behavior at Scale (ATTRIB)},\n  year      = {2026}\n}"
    },
    {
      "id": 37,
      "key": "davies2026mind",
      "shortName": "Mind the Gap",
      "title": "Mind the Gap? A Distributional Comparison of Real and Synthetic Priors for Tabular Foundation Models",
      "authors": "Davies, Alex O., Filho, Telmo de Menezes e Silva, Ajmeri, Nirav",
      "firstAuthor": "Alex O. Davies et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Pretraining Paradigms & Inductive Bias",
      "categoryNum": "2",
      "subcategory": "Training Curricula, Continuation & Attribution Diagnostics",
      "paperUrl": "https://arxiv.org/abs/2605.06343",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2605.06343",
          "type": "paper"
        }
      ],
      "bibtex": "@article{davies2026mind,\n  author  = {Davies, Alex O. and Filho, Telmo de Menezes e Silva and Ajmeri, Nirav},\n  title   = {Mind the Gap? A Distributional Comparison of Real and Synthetic Priors for Tabular Foundation Models},\n  journal = {arXiv preprint arXiv:2605.06343},\n  year    = {2026}\n}"
    },
    {
      "id": 38,
      "key": "qu2025tabicl",
      "shortName": "TabICL",
      "title": "TabICL: A Tabular Foundation Model for In-Context Learning on Large Data",
      "authors": "Qu, Jingang, Holzmüller, David, Varoquaux, Gaël, Morvan, Marine Le",
      "firstAuthor": "Jingang Qu et al.",
      "venue": "ICML",
      "year": 2025,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Frontier TFM Backbones (Row-Token, Cell-Axial & Row-Compression)",
      "paperUrl": "https://proceedings.mlr.press/v267/qu25d.html",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v267/qu25d.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/soda-inria/tabicl",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/jingang/TabICL",
          "type": "hf"
        }
      ],
      "bibtex": "@inproceedings{qu2025tabicl,\n  author    = {Qu, Jingang and Holzmüller, David and Varoquaux, Gaël and Morvan, Marine Le},\n  title     = {{TabICL}: A Tabular Foundation Model for {In-Context} Learning on Large Data},\n  booktitle = {Proceedings of the 42nd International Conference on Machine Learning (ICML)},\n  volume    = {267},\n  pages     = {50817--50847},\n  year      = {2025}\n}"
    },
    {
      "id": 39,
      "key": "qu2026tabiclv2",
      "shortName": "TabICLv2",
      "title": "TabICLv2: A better, faster, scalable, and open tabular foundation model",
      "authors": "Qu, Jingang, Holzmüller, David, Varoquaux, Gaël, Morvan, Marine Le",
      "firstAuthor": "Jingang Qu et al.",
      "venue": "ICML",
      "year": 2026,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Frontier TFM Backbones (Row-Token, Cell-Axial & Row-Compression)",
      "paperUrl": "https://proceedings.mlr.press/v306/qu26a.html",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v306/qu26a.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/soda-inria/tabicl",
          "type": "gh"
        },
        {
          "label": "Nano",
          "url": "https://github.com/soda-inria/nanotabicl",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{qu2026tabiclv2,\n  author    = {Qu, Jingang and Holzmüller, David and Varoquaux, Gaël and Morvan, Marine Le},\n  title     = {{TabICLv2}: A better, faster, scalable, and open tabular foundation model},\n  booktitle = {Proceedings of the 43rd International Conference on Machine Learning (ICML)},\n  volume    = {306},\n  pages     = {102477--102555},\n  year      = {2026}\n}"
    },
    {
      "id": 40,
      "key": "grinsztajn2025tabpfn25",
      "shortName": "TabPFN-2.5",
      "title": "TabPFN-2.5: Advancing the State of the Art in Tabular Foundation Models",
      "authors": "Léo Grinsztajn, Klemens Flöge, Oscar Key, Felix Birkel, Philipp Jund, Brendan Roof, Benjamin Jäger, Dominik Safaric, Simone Alessi, Adrian Hayler, Noah Hollmann, Frank Hutter, others",
      "firstAuthor": "Léo Grinsztajn et al.",
      "venue": "arXiv",
      "year": 2025,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Frontier TFM Backbones (Row-Token, Cell-Axial & Row-Compression)",
      "paperUrl": "https://arxiv.org/abs/2511.08667",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2511.08667",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/PriorLabs/TabPFN",
          "type": "gh"
        },
        {
          "label": "Ext",
          "url": "https://github.com/PriorLabs/tabpfn-extensions",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/Prior-Labs/tabpfn_2_5",
          "type": "hf"
        }
      ],
      "bibtex": "@article{grinsztajn2025tabpfn25,\n  author  = {L{\\'e}o Grinsztajn and Klemens Fl{\\\"o}ge and Oscar Key and Felix Birkel and Philipp Jund and Brendan Roof and Benjamin J{\\\"a}ger and Dominik Safaric and Simone Alessi and Adrian Hayler and Noah Hollmann and Frank Hutter and others},\n  title   = {{TabPFN-2}.5: Advancing the State of the Art in Tabular Foundation Models},\n  journal = {arXiv preprint arXiv:2511.08667},\n  year    = {2025}\n}"
    },
    {
      "id": 41,
      "key": "priorlabs2026tabpfn3",
      "shortName": "TabPFN-3",
      "title": "TabPFN-3: Technical Report",
      "authors": "Léo Grinsztajn, Klemens Flöge, Oscar Key, Felix Birkel, Philipp Jund, Brendan Roof, Samuel Müller, Bernhard Schölkopf, Sauraj Gambhir, Noah Hollmann, Frank Hutter, others",
      "firstAuthor": "Léo Grinsztajn et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Frontier TFM Backbones (Row-Token, Cell-Axial & Row-Compression)",
      "paperUrl": "https://arxiv.org/abs/2605.13986",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2605.13986",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/PriorLabs/TabPFN",
          "type": "gh"
        },
        {
          "label": "Client",
          "url": "https://github.com/PriorLabs/tabpfn-client",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/Prior-Labs/tabpfn_3",
          "type": "hf"
        }
      ],
      "bibtex": "@article{priorlabs2026tabpfn3,\n  author  = {L{\\'e}o Grinsztajn and Klemens Fl{\\\"o}ge and Oscar Key and Felix Birkel and Philipp Jund and Brendan Roof and Samuel M{\\\"u}ller and Bernhard Sch{\\\"o}lkopf and Sauraj Gambhir and Noah Hollmann and Frank Hutter and others},\n  title   = {{TabPFN-3}: Technical Report},\n  journal = {arXiv preprint arXiv:2605.13986},\n  year    = {2026}\n}"
    },
    {
      "id": 42,
      "key": "priorlabs2026tabpfn35",
      "shortName": "TabPFN-3.5",
      "title": "TabPFN-3.5: Technical Report",
      "authors": "Benjamin Jäger, Nick Erickson, Léo Grinsztajn, Felix Birkel, Klemens Flöge, Oscar Key, Samuel Müller, Bernhard Schölkopf, Yann LeCun, Noah Hollmann, Frank Hutter, others",
      "firstAuthor": "Benjamin Jäger et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Frontier TFM Backbones (Row-Token, Cell-Axial & Row-Compression)",
      "paperUrl": "https://arxiv.org/abs/2609.17895",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2609.17895",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/PriorLabs/TabPFN",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/Prior-Labs/tabpfn_3_5",
          "type": "hf"
        }
      ],
      "bibtex": "@article{priorlabs2026tabpfn35,\n  author  = {Benjamin J{\\\"a}ger and Nick Erickson and L{\\'e}o Grinsztajn and Felix Birkel and Klemens Fl{\\\"o}ge and Oscar Key and Samuel M{\\\"u}ller and Bernhard Sch{\\\"o}lkopf and Yann LeCun and Noah Hollmann and Frank Hutter and others},\n  title   = {{TabPFN-3}.5: Technical Report},\n  journal = {arXiv preprint arXiv:2609.17895},\n  year    = {2026}\n}"
    },
    {
      "id": 43,
      "key": "qu2026kumo",
      "shortName": "NVIDIA Kumo Tabular",
      "title": "NVIDIA Kumo Tabular: Pushing the Accuracy-Efficiency Frontier for Tabular Prediction",
      "authors": "Jingang Qu, Valter Hudovernik, Martin Jurkovič, Cedric Lorenz, David Holzmüller, Federico Lopez, Dmitry Gordeev, Akihiro Nitta, Ramona Bendias, Jure Leskovec, Matthias Fey, others",
      "firstAuthor": "Jingang Qu et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Frontier TFM Backbones (Row-Token, Cell-Axial & Row-Compression)",
      "paperUrl": "https://arxiv.org/abs/2611.23001v1",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2611.23001v1",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/NVIDIA/structured-data-models",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/nvidia/Kumo-Tabular",
          "type": "hf"
        }
      ],
      "bibtex": "@article{qu2026kumo,\n  author  = {Jingang Qu and Valter Hudovernik and Martin Jurkovi{\\v{c}} and Cedric Lorenz and David Holzm{\\\"u}ller and Federico Lopez and Dmitry Gordeev and Akihiro Nitta and Ramona Bendias and Jure Leskovec and Matthias Fey and others},\n  title   = {{NVIDIA} Kumo Tabular: Pushing the {Accuracy-Efficiency} Frontier for Tabular Prediction},\n  journal = {arXiv preprint arXiv:2611.23001},\n  year    = {2026}\n}"
    },
    {
      "id": 44,
      "key": "angebault2026seldon",
      "shortName": "Seldon",
      "title": "Seldon TFM family: Seldon-Mini, Seldon and Seldon+",
      "authors": "Stanislas Angebault, Nicolas Atienza, Nicola Cancedda, Aziz Fouché, Salomé Gobbi, Ekaterina Iakovleva, Nicolas Makaroff, Arthur Nahmias, Paul Novello, Alexandre Pasquiou",
      "firstAuthor": "Stanislas Angebault et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Frontier TFM Backbones (Row-Token, Cell-Axial & Row-Compression)",
      "paperUrl": "https://arxiv.org/abs/2611.32257v1",
      "hasGithub": false,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2611.32257v1",
          "type": "paper"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/Neuralk-AI/seldon",
          "type": "hf"
        },
        {
          "label": "HF-Mini",
          "url": "https://huggingface.co/Neuralk-AI/seldon-mini",
          "type": "hf"
        }
      ],
      "bibtex": "@article{angebault2026seldon,\n  author  = {Stanislas Angebault and Nicolas Atienza and Nicola Cancedda and Aziz Fouch{\\'e} and Salom{\\'e} Gobbi and Ekaterina Iakovleva and Nicolas Makaroff and Arthur Nahmias and Paul Novello and Alexandre Pasquiou},\n  title   = {Seldon {TFM} family: {Seldon-Mini}, Seldon and Seldon+},\n  journal = {arXiv preprint arXiv:2611.32257},\n  year    = {2026}\n}"
    },
    {
      "id": 45,
      "key": "limixteam2025limix",
      "shortName": "LimiX",
      "title": "LimiX: Unleashing Structured-Data Modeling Capability for Generalist Intelligence",
      "authors": "Xingxuan Zhang, Gang Ren, Han Yu, Hao Yuan, Hui Wang, Peng Cui, others",
      "firstAuthor": "Xingxuan Zhang et al.",
      "venue": "arXiv",
      "year": 2025,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Frontier TFM Backbones (Row-Token, Cell-Axial & Row-Compression)",
      "paperUrl": "https://arxiv.org/abs/2509.03505",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2509.03505",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/limix-ldm/LimiX",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/stableai-org",
          "type": "hf"
        }
      ],
      "bibtex": "@article{limixteam2025limix,\n  author  = {Xingxuan Zhang and Gang Ren and Han Yu and Hao Yuan and Hui Wang and Peng Cui and others},\n  title   = {{LimiX}: Unleashing {Structured-Data} Modeling Capability for Generalist Intelligence},\n  journal = {arXiv preprint arXiv:2509.03505},\n  year    = {2025}\n}"
    },
    {
      "id": 46,
      "key": "limixteam2026limix2",
      "shortName": "LimiX-2",
      "title": "LimiX-2: A Contextual Mechanism Network Towards General Structured-Data Intelligence",
      "authors": "Xingxuan Zhang, Gang Ren, Hao Yuan, Hao Zou, Hongze Tan, Peng Cui, others",
      "firstAuthor": "Xingxuan Zhang et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Frontier TFM Backbones (Row-Token, Cell-Axial & Row-Compression)",
      "paperUrl": "https://arxiv.org/abs/2609.17488",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2609.17488",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/limix-ldm/LimiX",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/stableai-org",
          "type": "hf"
        }
      ],
      "bibtex": "@article{limixteam2026limix2,\n  author  = {Xingxuan Zhang and Gang Ren and Hao Yuan and Hao Zou and Hongze Tan and Peng Cui and others},\n  title   = {{LimiX-2}: A Contextual Mechanism Network Towards General {Structured-Data} Intelligence},\n  journal = {arXiv preprint arXiv:2609.17488},\n  year    = {2026}\n}"
    },
    {
      "id": 47,
      "key": "pfeiffer2026tabh2o",
      "shortName": "TabH2O",
      "title": "TabH2O: A Unified Foundation Model for Tabular Prediction",
      "authors": "Pfeiffer, Pascal, Gordeev, Dmitry, Müller, Mathias, Fink, Laura, Soler, Joan Salvà, Landry, Mark, Murray, Branden, Conde, Marcos V., Ambati, Sri Satish",
      "firstAuthor": "Pascal Pfeiffer et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Frontier TFM Backbones (Row-Token, Cell-Axial & Row-Compression)",
      "paperUrl": "https://arxiv.org/abs/2605.18383",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2605.18383",
          "type": "paper"
        }
      ],
      "bibtex": "@article{pfeiffer2026tabh2o,\n  author  = {Pfeiffer, Pascal and Gordeev, Dmitry and Müller, Mathias and Fink, Laura and Soler, Joan Salvà and Landry, Mark and Murray, Branden and Conde, Marcos V. and Ambati, Sri Satish},\n  title   = {{TabH2O}: A Unified Foundation Model for Tabular Prediction},\n  journal = {arXiv preprint arXiv:2605.18383},\n  year    = {2026}\n}"
    },
    {
      "id": 48,
      "key": "causilo2026causilo",
      "shortName": "Causilo",
      "title": "Causilo Technical Report",
      "authors": "Causilo Team",
      "firstAuthor": "Causilo Team",
      "venue": "arXiv",
      "year": 2026,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Frontier TFM Backbones (Row-Token, Cell-Axial & Row-Compression)",
      "paperUrl": "https://arxiv.org/abs/2609.22866",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2609.22866",
          "type": "paper"
        }
      ],
      "bibtex": "@article{causilo2026causilo,\n  author  = {Causilo Team},\n  title   = {Causilo Technical Report},\n  journal = {arXiv preprint arXiv:2609.22866},\n  year    = {2026}\n}"
    },
    {
      "id": 49,
      "key": "zeng2025tabflex",
      "shortName": "TabFlex",
      "title": "TabFlex: Scaling Tabular Learning to Millions with Linear Attention",
      "authors": "Zeng, Yuchen, Dinh, Tuan, Kang, Wonjun, Mueller, Andreas C",
      "firstAuthor": "Yuchen Zeng et al.",
      "venue": "ICML",
      "year": 2025,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Sub-Quadratic, Equivariant & Compact Architectures",
      "paperUrl": "https://proceedings.mlr.press/v267/zeng25b.html",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v267/zeng25b.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/microsoft/ticl",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{zeng2025tabflex,\n  author    = {Zeng, Yuchen and Dinh, Tuan and Kang, Wonjun and Mueller, Andreas C},\n  title     = {{TabFlex}: Scaling Tabular Learning to Millions with Linear Attention},\n  booktitle = {Proceedings of the International Conference on Machine Learning (ICML)},\n  year      = {2025}\n}"
    },
    {
      "id": 50,
      "key": "koch2025hydra",
      "shortName": "Hydra",
      "title": "State-Space Models for Tabular Prior-Data Fitted Networks",
      "authors": "Koch, Felix, Wever, Marcel, Raisch, Fabian, Tischler, Benjamin",
      "firstAuthor": "Felix Koch et al.",
      "venue": "ICML",
      "year": 2025,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Sub-Quadratic, Equivariant & Compact Architectures",
      "paperUrl": "https://arxiv.org/abs/2510.14573",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2510.14573",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{koch2025hydra,\n  author    = {Koch, Felix and Wever, Marcel and Raisch, Fabian and Tischler, Benjamin},\n  title     = {{State-Space} Models for Tabular {Prior-Data} Fitted Networks},\n  booktitle = {ICML Workshop on FMSD},\n  year      = {2025}\n}"
    },
    {
      "id": 51,
      "key": "bouadi2025orionmsp",
      "shortName": "Orion-MSP",
      "title": "Orion-MSP: Multi-Scale Sparse Attention for Tabular In-Context Learning",
      "authors": "Bouadi, Mohamed, Seth, Pratinav, Tanna, Aditya, Sankarapu, Vinay Kumar",
      "firstAuthor": "Mohamed Bouadi et al.",
      "venue": "arXiv",
      "year": 2025,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Sub-Quadratic, Equivariant & Compact Architectures",
      "paperUrl": "https://arxiv.org/abs/2511.02818",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2511.02818",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/Lexsi-Labs/Orion-MSP",
          "type": "gh"
        }
      ],
      "bibtex": "@article{bouadi2025orionmsp,\n  author  = {Bouadi, Mohamed and Seth, Pratinav and Tanna, Aditya and Sankarapu, Vinay Kumar},\n  title   = {{Orion-MSP}: {Multi-Scale} Sparse Attention for Tabular {In-Context} Learning},\n  journal = {arXiv preprint arXiv:2511.02818},\n  year    = {2025}\n}"
    },
    {
      "id": 52,
      "key": "mohamed2026orionbix",
      "shortName": "Orion-Bix",
      "title": "Orion-Bix: Bi-Axial Attention for Tabular In-Context Learning",
      "authors": "Mohamed Bouadi, Pratinav Seth, Aditya Tanna, Vinay Kumar Sankarapu",
      "firstAuthor": "Mohamed Bouadi et al.",
      "venue": "WWW",
      "year": 2026,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Sub-Quadratic, Equivariant & Compact Architectures",
      "paperUrl": "https://doi.org/10.1145/3774904.3792937",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.1145/3774904.3792937",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{mohamed2026orionbix,\n  author    = {Mohamed Bouadi and Pratinav Seth and Aditya Tanna and Vinay Kumar Sankarapu},\n  title     = {{Orion-Bix}: {Bi-Axial} Attention for Tabular {In-Context} Learning},\n  booktitle = {Proceedings of the ACM Web Conference (WWW)},\n  year      = {2026}\n}"
    },
    {
      "id": 53,
      "key": "michael2025equitabpfn",
      "shortName": "EquiTabPFN",
      "title": "EquiTabPFN: A Target-Permutation Equivariant Prior Fitted Network",
      "authors": "Michael Arbel, David Salinas, Frank Hutter",
      "firstAuthor": "Michael Arbel et al.",
      "venue": "NeurIPS",
      "year": 2025,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Sub-Quadratic, Equivariant & Compact Architectures",
      "paperUrl": "https://doi.org/10.52202/085713-2097",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.52202/085713-2097",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/MichaelArbel/EquiTabPFN",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{michael2025equitabpfn,\n  author    = {Michael Arbel and David Salinas and Frank Hutter},\n  title     = {{EquiTabPFN}: A {Target-Permutation} Equivariant Prior Fitted Network},\n  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},\n  year      = {2025}\n}"
    },
    {
      "id": 54,
      "key": "liu2026tabswift",
      "shortName": "TabSwift",
      "title": "TabSwift: An Efficient Tabular Foundation Model with Row-Wise Attention",
      "authors": "Liu, Si-Yang, Ye, Han-Jia",
      "firstAuthor": "Si-Yang Liu et al.",
      "venue": "ICML",
      "year": 2026,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Sub-Quadratic, Equivariant & Compact Architectures",
      "paperUrl": "https://proceedings.mlr.press/v306/liu26fm.html",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v306/liu26fm.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/LAMDA-Tabular/TabSwift",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{liu2026tabswift,\n  author    = {Liu, Si-Yang and Ye, Han-Jia},\n  title     = {{TabSwift}: An Efficient Tabular Foundation Model with {Row-Wise} Attention},\n  booktitle = {Proceedings of the International Conference on Machine Learning (ICML)},\n  year      = {2026}\n}"
    },
    {
      "id": 55,
      "key": "wang2026limix2m",
      "shortName": "LimiX-2M",
      "title": "LimiX-2M: Mitigating Low-Rank Collapse and Attention Bottlenecks in Tabular Foundation Models",
      "authors": "Wang, Yuanrui, Zhang, Xingxuan, Yu, Han, Hao, Mingchao, Ren, Gang, Yuan, Hao, Mao, Li, Zhang, Yunjia, Yuan, Chun, Cui, Peng",
      "firstAuthor": "Yuanrui Wang et al.",
      "venue": "ICML",
      "year": 2026,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Sub-Quadratic, Equivariant & Compact Architectures",
      "paperUrl": "https://proceedings.mlr.press/v306/wang26kw.html",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v306/wang26kw.html",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{wang2026limix2m,\n  author    = {Wang, Yuanrui and Zhang, Xingxuan and Yu, Han and Hao, Mingchao and Ren, Gang and Yuan, Hao and Mao, Li and Zhang, Yunjia and Yuan, Chun and Cui, Peng},\n  title     = {{LimiX-2M}: Mitigating {Low-Rank} Collapse and Attention Bottlenecks in Tabular Foundation Models},\n  booktitle = {Proceedings of the International Conference on Machine Learning (ICML)},\n  year      = {2026}\n}"
    },
    {
      "id": 56,
      "key": "grabocka2026ftfm",
      "shortName": "FTFM",
      "title": "FTFM: Factorized Tabular Foundation Models",
      "authors": "Grabocka, Josif",
      "firstAuthor": "Josif Grabocka",
      "venue": "arXiv",
      "year": 2026,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Sub-Quadratic, Equivariant & Compact Architectures",
      "paperUrl": "https://arxiv.org/abs/2610.25558",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2610.25558",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/machinelearningnuremberg/ftfm-official",
          "type": "gh"
        }
      ],
      "bibtex": "@article{grabocka2026ftfm,\n  author  = {Grabocka, Josif},\n  title   = {{FTFM}: Factorized Tabular Foundation Models},\n  journal = {arXiv preprint arXiv:2610.25558},\n  year    = {2026}\n}"
    },
    {
      "id": 57,
      "key": "vaidhya2026recurrent",
      "shortName": "Recurrent ICL",
      "title": "Recurrent In-Context Learning for Tabular Foundation Models",
      "authors": "Vaidhya, Tejas, Sahu, Gaurav, Rish, Irina",
      "firstAuthor": "Tejas Vaidhya et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Sub-Quadratic, Equivariant & Compact Architectures",
      "paperUrl": "https://arxiv.org/abs/2610.14998",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2610.14998",
          "type": "paper"
        }
      ],
      "bibtex": "@article{vaidhya2026recurrent,\n  author  = {Vaidhya, Tejas and Sahu, Gaurav and Rish, Irina},\n  title   = {Recurrent {In-Context} Learning for Tabular Foundation Models},\n  journal = {arXiv preprint arXiv:2610.14998},\n  year    = {2026}\n}"
    },
    {
      "id": 58,
      "key": "habib2026gotabpfn",
      "shortName": "GOTabPFN",
      "title": "GOTabPFN: From Feature Ordering to Compact Tokenization for Tabular Foundation Models on High-Dimensional Data",
      "authors": "Habib, Al Zadid Sultan Bin, Ahamed, Md Younus, Gyawali, Prashnna Kumar, Doretto, Gianfranco, Adjeroh, Donald A.",
      "firstAuthor": "Al Zadid Sultan Bin Habib et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Sub-Quadratic, Equivariant & Compact Architectures",
      "paperUrl": "https://arxiv.org/abs/2606.05441",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2606.05441",
          "type": "paper"
        }
      ],
      "bibtex": "@article{habib2026gotabpfn,\n  author  = {Habib, Al Zadid Sultan Bin and Ahamed, Md Younus and Gyawali, Prashnna Kumar and Doretto, Gianfranco and Adjeroh, Donald A.},\n  title   = {{GOTabPFN}: From Feature Ordering to Compact Tokenization for Tabular Foundation Models on {High-Dimensional} Data},\n  journal = {arXiv preprint arXiv:2606.05441},\n  year    = {2026}\n}"
    },
    {
      "id": 59,
      "key": "li2026taffy",
      "shortName": "TAFFY",
      "title": "TAFFY: A Task-Adaptive Tabular Foundation Model with In-Context Diversity",
      "authors": "Li, Zijian, Song, Xiangchen, Luo, Gongxu, Qiao, Jie, Cai, Ruichu, Chen, Zhenhao, Dong, Xinshuai, Feng, Fan, Chen, Guangyi, Zhang, Kun",
      "firstAuthor": "Zijian Li et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Sub-Quadratic, Equivariant & Compact Architectures",
      "paperUrl": "https://arxiv.org/abs/2610.07559",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2610.07559",
          "type": "paper"
        }
      ],
      "bibtex": "@article{li2026taffy,\n  author  = {Li, Zijian and Song, Xiangchen and Luo, Gongxu and Qiao, Jie and Cai, Ruichu and Chen, Zhenhao and Dong, Xinshuai and Feng, Fan and Chen, Guangyi and Zhang, Kun},\n  title   = {{TAFFY}: A {Task-Adaptive} Tabular Foundation Model with {In-Context} Diversity},\n  journal = {arXiv preprint arXiv:2610.07559},\n  year    = {2026}\n}"
    },
    {
      "id": 60,
      "key": "david2026iltm",
      "shortName": "iLTM",
      "title": "iLTM: Integrated Large Tabular Model",
      "authors": "David Bonet, Marçal Comajoan Cara, Alvaro Calafell, Daniel Mas Montserrat, Alexander G. Ioannidis",
      "firstAuthor": "David Bonet et al.",
      "venue": "KDD",
      "year": 2026,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Sub-Quadratic, Equivariant & Compact Architectures",
      "paperUrl": "https://doi.org/10.1145/3770855.3817810",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.1145/3770855.3817810",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/AI-sandbox/iLTM",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{david2026iltm,\n  author    = {David Bonet and Marçal Comajoan Cara and Alvaro Calafell and Daniel Mas Montserrat and Alexander G. Ioannidis},\n  title     = {iLTM: Integrated Large Tabular Model},\n  booktitle = {Proceedings of the ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD)},\n  year      = {2026}\n}"
    },
    {
      "id": 61,
      "key": "tuan2022lift",
      "shortName": "LIFT",
      "title": "LIFT: Language-Interfaced Fine-Tuning for Non-Language Machine Learning Tasks",
      "authors": "Tuan Dinh, Yuchen Zeng, Ruisu Zhang, Ziqian Lin, Michael Gira, Shashank Rajput, Jy-Yong Sohn, Dimitris Papailiopoulos, Kangwook Lee",
      "firstAuthor": "Tuan Dinh et al.",
      "venue": "NeurIPS",
      "year": 2022,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Semantic, Text-Rich & Multimodal Tabular Models",
      "paperUrl": "https://proceedings.neurips.cc/paper_files/paper/2022/hash/4ce7fe1d2730f53cb3857032952cd1b8-Abstract-Conference.html",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.neurips.cc/paper_files/paper/2022/hash/4ce7fe1d2730f53cb3857032952cd1b8-Abstract-Conference.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/UW-Madison-Lee-Lab/LanguageInterfacedFineTuning",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{tuan2022lift,\n  author    = {Tuan Dinh and Yuchen Zeng and Ruisu Zhang and Ziqian Lin and Michael Gira and Shashank Rajput and Jy-Yong Sohn and Dimitris Papailiopoulos and Kangwook Lee},\n  title     = {{LIFT}: {Language-Interfaced} {Fine-Tuning} for {Non-Language} Machine Learning Tasks},\n  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},\n  year      = {2022}\n}"
    },
    {
      "id": 62,
      "key": "hegselmann2023tabllm",
      "shortName": "TabLLM",
      "title": "TabLLM: Few-shot Classification of Tabular Data with Large Language Models",
      "authors": "Hegselmann, Stefan, Buendia, Alejandro, Lang, Hunter, Agrawal, Monica, Jiang, Xiaoyi, Sontag, David",
      "firstAuthor": "Stefan Hegselmann et al.",
      "venue": "AISTATS",
      "year": 2023,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Semantic, Text-Rich & Multimodal Tabular Models",
      "paperUrl": "https://proceedings.mlr.press/v206/hegselmann23a.html",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v206/hegselmann23a.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/clinicalml/TabLLM",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{hegselmann2023tabllm,\n  author    = {Hegselmann, Stefan and Buendia, Alejandro and Lang, Hunter and Agrawal, Monica and Jiang, Xiaoyi and Sontag, David},\n  title     = {{TabLLM}: Few-shot Classification of Tabular Data with Large Language Models},\n  booktitle = {Proceedings of the International Conference on Artificial Intelligence and Statistics (AISTATS)},\n  year      = {2023}\n}"
    },
    {
      "id": 63,
      "key": "yan2024tpberta",
      "shortName": "TP-BERTa",
      "title": "Making Pre-trained Language Models Great on Tabular Prediction",
      "authors": "Yan, Jiahuan, Zheng, Bo, Xu, Hongxia, Zhu, Yiheng, Chen, Danny Z., Sun, Jimeng, Wu, Jian, Chen, Jintai",
      "firstAuthor": "Jiahuan Yan et al.",
      "venue": "ICLR",
      "year": 2024,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Semantic, Text-Rich & Multimodal Tabular Models",
      "paperUrl": "https://openreview.net/forum?id=anzIzGZuLi",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://openreview.net/forum?id=anzIzGZuLi",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/jyansir/tp-berta",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{yan2024tpberta,\n  author    = {Yan, Jiahuan and Zheng, Bo and Xu, Hongxia and Zhu, Yiheng and Chen, Danny Z. and Sun, Jimeng and Wu, Jian and Chen, Jintai},\n  title     = {Making Pre-trained Language Models Great on Tabular Prediction},\n  booktitle = {International Conference on Learning Representations (ICLR)},\n  year      = {2024}\n}"
    },
    {
      "id": 64,
      "key": "kim2024carte",
      "shortName": "CARTE",
      "title": "CARTE: Pretraining and Transfer for Tabular Learning",
      "authors": "Kim, Myung Jun, Grinsztajn, Léo, Varoquaux, Gaël",
      "firstAuthor": "Myung Jun Kim et al.",
      "venue": "ICML",
      "year": 2024,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Semantic, Text-Rich & Multimodal Tabular Models",
      "paperUrl": "https://proceedings.mlr.press/v235/kim24d.html",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v235/kim24d.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/soda-inria/carte",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{kim2024carte,\n  author    = {Kim, Myung Jun and Grinsztajn, Léo and Varoquaux, Gaël},\n  title     = {{CARTE}: Pretraining and Transfer for Tabular Learning},\n  booktitle = {Proceedings of the International Conference on Machine Learning (ICML)},\n  year      = {2024}\n}"
    },
    {
      "id": 65,
      "key": "kim2025tarte",
      "shortName": "TARTE",
      "title": "Table Foundation Models: on knowledge pre-training for tabular learning",
      "authors": "Kim, Myung Jun, Lefebvre, Félix, Brison, Gaëtan, Perez-Lebel, Alexandre, Varoquaux, Gaël",
      "firstAuthor": "Myung Jun Kim et al.",
      "venue": "TMLR",
      "year": 2025,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Semantic, Text-Rich & Multimodal Tabular Models",
      "paperUrl": "https://openreview.net/forum?id=QV4P8Csw17",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://openreview.net/forum?id=QV4P8Csw17",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/soda-inria/tarte-ai",
          "type": "gh"
        }
      ],
      "bibtex": "@article{kim2025tarte,\n  author    = {Kim, Myung Jun and Lefebvre, Félix and Brison, Gaëtan and Perez-Lebel, Alexandre and Varoquaux, Gaël},\n  title     = {Table Foundation Models: on knowledge pre-training for tabular learning},\n  journal = {Transactions on Machine Learning Research},\n  year      = {2025}\n}"
    },
    {
      "id": 66,
      "key": "wen2024gtl",
      "shortName": "GTL",
      "title": "From Supervised to Generative: A Novel Paradigm for Tabular Deep Learning with Large Language Models",
      "authors": "Xumeng Wen, Han Zhang, Shun Zheng, Wei Xu, Jiang Bian",
      "firstAuthor": "Xumeng Wen et al.",
      "venue": "KDD",
      "year": 2024,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Semantic, Text-Rich & Multimodal Tabular Models",
      "paperUrl": "https://doi.org/10.1145/3637528.3671975",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.1145/3637528.3671975",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/microsoft/Industrial-Foundation-Models",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{wen2024gtl,\n  author    = {Xumeng Wen and Han Zhang and Shun Zheng and Wei Xu and Jiang Bian},\n  title     = {From Supervised to Generative: A Novel Paradigm for Tabular Deep Learning with Large Language Models},\n  booktitle = {Proceedings of the ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD)},\n  year      = {2024}\n}"
    },
    {
      "id": 67,
      "key": "josh2024tabula8b",
      "shortName": "TabuLa-8B",
      "title": "Large Scale Transfer Learning for Tabular Data via Language Modeling",
      "authors": "Josh Gardner, Juan Perdomo, Ludwig Schmidt",
      "firstAuthor": "Josh Gardner et al.",
      "venue": "NeurIPS",
      "year": 2024,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Semantic, Text-Rich & Multimodal Tabular Models",
      "paperUrl": "https://proceedings.neurips.cc/paper_files/paper/2024/hash/4fd5cfd2e31bebbccfa5ffa354c04bdc-Abstract-Conference.html",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.neurips.cc/paper_files/paper/2024/hash/4fd5cfd2e31bebbccfa5ffa354c04bdc-Abstract-Conference.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/mlfoundations/rtfm",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/mlfoundations/tabula-8b",
          "type": "hf"
        }
      ],
      "bibtex": "@inproceedings{josh2024tabula8b,\n  author    = {Josh Gardner and Juan Perdomo and Ludwig Schmidt},\n  title     = {Large Scale Transfer Learning for Tabular Data via Language Modeling},\n  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},\n  year      = {2024}\n}"
    },
    {
      "id": 68,
      "key": "dong2025machinelearninglm",
      "shortName": "MachineLearningLM",
      "title": "MachineLearningLM: Scaling Many-shot In-context Learning via Continued Pretraining",
      "authors": "Dong, Haoyu, Zhang, Pengkun, Lu, Mingzhe, Shen, Yanzhen, Ke, Guolin",
      "firstAuthor": "Haoyu Dong et al.",
      "venue": "arXiv",
      "year": 2025,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Semantic, Text-Rich & Multimodal Tabular Models",
      "paperUrl": "https://arxiv.org/abs/2509.06806",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2509.06806",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/HaoAreYuDong/MachineLearningLM",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/MachineLearningLM",
          "type": "hf"
        }
      ],
      "bibtex": "@article{dong2025machinelearninglm,\n  author  = {Dong, Haoyu and Zhang, Pengkun and Lu, Mingzhe and Shen, Yanzhen and Ke, Guolin},\n  title   = {{MachineLearningLM}: Scaling Many-shot In-context Learning via Continued Pretraining},\n  journal = {arXiv preprint arXiv:2509.06806},\n  year    = {2025}\n}"
    },
    {
      "id": 69,
      "key": "arazi2025tabstar",
      "shortName": "TabSTAR",
      "title": "TabSTAR: A Tabular Foundation Model for Tabular Data with Text Fields",
      "authors": "Arazi, Alan, Shapira, Eilam, Reichart, Roi",
      "firstAuthor": "Alan Arazi et al.",
      "venue": "NeurIPS",
      "year": 2025,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Semantic, Text-Rich & Multimodal Tabular Models",
      "paperUrl": "https://proceedings.neurips.cc/paper_files/paper/2025/hash/faf6e23e198314c7728eaa6ac44ae079-Abstract-Conference.html",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.neurips.cc/paper_files/paper/2025/hash/faf6e23e198314c7728eaa6ac44ae079-Abstract-Conference.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/alanarazi7/TabSTAR",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/alana89/TabSTAR",
          "type": "hf"
        }
      ],
      "bibtex": "@inproceedings{arazi2025tabstar,\n  author    = {Arazi, Alan and Shapira, Eilam and Reichart, Roi},\n  title     = {{TabSTAR}: A Tabular Foundation Model for Tabular Data with Text Fields},\n  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},\n  year      = {2025}\n}"
    },
    {
      "id": 70,
      "key": "spinaci2025contexttab",
      "shortName": "ConTextTab",
      "title": "ConTextTab: A Semantics-Aware Tabular In-Context Learner",
      "authors": "Marco Spinaci, Marek Polewczyk, Maximilian Schambach, Sam Thelin",
      "firstAuthor": "Marco Spinaci et al.",
      "venue": "NeurIPS",
      "year": 2025,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Semantic, Text-Rich & Multimodal Tabular Models",
      "paperUrl": "https://proceedings.neurips.cc/paper_files/paper/2025/hash/d807e7678ba3afd3a904f4af52819e77-Abstract-Conference.html",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.neurips.cc/paper_files/paper/2025/hash/d807e7678ba3afd3a904f4af52819e77-Abstract-Conference.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/SAP-samples/contexttab",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/SAP/sap-rpt-1-oss",
          "type": "hf"
        }
      ],
      "bibtex": "@inproceedings{spinaci2025contexttab,\n  author    = {Marco Spinaci and Marek Polewczyk and Maximilian Schambach and Sam Thelin},\n  title     = {{ConTextTab}: A {Semantics-Aware} Tabular {In-Context} Learner},\n  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},\n  year      = {2025}\n}"
    },
    {
      "id": 71,
      "key": "kim2026multimodalpfn",
      "shortName": "MultiModalPFN",
      "title": "MultiModalPFN: Extending Prior-Data Fitted Networks for Multimodal Tabular Learning",
      "authors": "Kim, Wall, Song, Chaeyoung, Kim, Hanul",
      "firstAuthor": "Wall Kim et al.",
      "venue": "CVPR",
      "year": 2026,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Semantic, Text-Rich & Multimodal Tabular Models",
      "paperUrl": "https://openaccess.thecvf.com/content/CVPR2026/html/Kim_MultiModalPFN_Extending_Prior-Data_Fitted_Networks_for_Multimodal_Tabular_Learning_CVPR_2026_paper.html",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://openaccess.thecvf.com/content/CVPR2026/html/Kim_MultiModalPFN_Extending_Prior-Data_Fitted_Networks_for_Multimodal_Tabular_Learning_CVPR_2026_paper.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/too-z/MultiModalPFN",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{kim2026multimodalpfn,\n  author    = {Kim, Wall and Song, Chaeyoung and Kim, Hanul},\n  title     = {{MultiModalPFN}: Extending {Prior-Data} Fitted Networks for Multimodal Tabular Learning},\n  booktitle = {Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)},\n  year      = {2026}\n}"
    },
    {
      "id": 72,
      "key": "tajjar2026text",
      "shortName": "Text Encoders for TabPFN",
      "title": "Towards Pretraining Text Encoders for TabPFN",
      "authors": "Tajjar, Mustafa, Pfefferle, Alexander, Purucker, Lennart, Hutter, Frank",
      "firstAuthor": "Mustafa Tajjar et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Semantic, Text-Rich & Multimodal Tabular Models",
      "paperUrl": "https://arxiv.org/abs/2606.04876",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2606.04876",
          "type": "paper"
        }
      ],
      "bibtex": "@article{tajjar2026text,\n  author  = {Tajjar, Mustafa and Pfefferle, Alexander and Purucker, Lennart and Hutter, Frank},\n  title   = {Towards Pretraining Text Encoders for {TabPFN}},\n  journal = {arXiv preprint arXiv:2606.04876},\n  year    = {2026}\n}"
    },
    {
      "id": 73,
      "key": "zou2026geometry",
      "shortName": "Geometry of Frozen LLM Text",
      "title": "Reading the Geometry: A Mechanism for When Frozen LLM Text Helps Tabular Foundation Models",
      "authors": "Zou Qingyun, Yingze Li, Nuo Chen",
      "firstAuthor": "Zou Qingyun et al.",
      "venue": "Findings of the Associat.",
      "year": 2026,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Semantic, Text-Rich & Multimodal Tabular Models",
      "paperUrl": "https://doi.org/10.18653/2026.findings-emnlp.2028",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.18653/2026.findings-emnlp.2028",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{zou2026geometry,\n  author    = {Zou Qingyun and Yingze Li and Nuo Chen},\n  title     = {Reading the Geometry: A Mechanism for When Frozen {LLM} Text Helps Tabular Foundation Models},\n  booktitle = {Findings of the Association for Computational Linguistics: EMNLP (Findings of EMNLP)},\n  year      = {2026}\n}"
    },
    {
      "id": 74,
      "key": "lafrance2026crossmodality",
      "shortName": "Cross-Modality Transfer",
      "title": "When Tabular Foundation Models Transfer Across Modalities: A Systematic Evaluation Across 95 Datasets, 7 Modalities, and Two Regimes",
      "authors": "Lafrance, Julien",
      "firstAuthor": "Julien Lafrance",
      "venue": "arXiv",
      "year": 2026,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Semantic, Text-Rich & Multimodal Tabular Models",
      "paperUrl": "https://arxiv.org/abs/2606.02106",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2606.02106",
          "type": "paper"
        }
      ],
      "bibtex": "@article{lafrance2026crossmodality,\n  author  = {Lafrance, Julien},\n  title   = {When Tabular Foundation Models Transfer Across Modalities: A Systematic Evaluation Across 95 Datasets, 7 Modalities, and Two Regimes},\n  journal = {arXiv preprint arXiv:2606.02106},\n  year    = {2026}\n}"
    },
    {
      "id": 75,
      "key": "ye2025closertabpfn",
      "shortName": "Closer Look at TabPFN v2",
      "title": "A Closer Look at TabPFN v2: Understanding Its Strengths and Extending Its Capabilities",
      "authors": "Han-Jia Ye, Si-Yang Liu, Wei-Lun (Harry) Chao",
      "firstAuthor": "Han-Jia Ye et al.",
      "venue": "NeurIPS",
      "year": 2025,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Mechanistic Interpretability & Emergent Algorithms",
      "paperUrl": "https://neurips.cc/virtual/2025/poster/116283",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://neurips.cc/virtual/2025/poster/116283",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{ye2025closertabpfn,\n  author    = {Han-Jia Ye and Si-Yang Liu and Wei-Lun (Harry) Chao},\n  title     = {A Closer Look at {TabPFN} v2: Understanding Its Strengths and Extending Its Capabilities},\n  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},\n  year      = {2025}\n}"
    },
    {
      "id": 76,
      "key": "bilos2026mechanistic",
      "shortName": "Mechanistic Study of TFMs",
      "title": "A Mechanistic Study of Tabular Foundation Models",
      "authors": "Biloš, Marin, Wilson, James T., Schneider, Anderson, Nevmyvaka, Yuriy",
      "firstAuthor": "Marin Biloš et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Mechanistic Interpretability & Emergent Algorithms",
      "paperUrl": "https://arxiv.org/abs/2605.21288",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2605.21288",
          "type": "paper"
        }
      ],
      "bibtex": "@article{bilos2026mechanistic,\n  author  = {Bilo{\\v{s}}, Marin and Wilson, James T. and Schneider, Anderson and Nevmyvaka, Yuriy},\n  title   = {A Mechanistic Study of Tabular Foundation Models},\n  journal = {arXiv preprint arXiv:2605.21288},\n  year    = {2026}\n}"
    },
    {
      "id": 77,
      "key": "swelam2025causal",
      "shortName": "Causal Structures in TabPFN",
      "title": "Does TabPFN Understand Causal Structures?",
      "authors": "Swelam, Omar, Purucker, Lennart, Robertson, Jake, Raum, Hanne, Boedecker, Joschka, Hutter, Frank",
      "firstAuthor": "Omar Swelam et al.",
      "venue": "arXiv",
      "year": 2025,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Mechanistic Interpretability & Emergent Algorithms",
      "paperUrl": "https://arxiv.org/abs/2511.07236",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2511.07236",
          "type": "paper"
        }
      ],
      "bibtex": "@article{swelam2025causal,\n  author  = {Swelam, Omar and Purucker, Lennart and Robertson, Jake and Raum, Hanne and Boedecker, Joschka and Hutter, Frank},\n  title   = {Does {TabPFN} Understand Causal Structures?},\n  journal = {arXiv preprint arXiv:2511.07236},\n  year    = {2025}\n}"
    },
    {
      "id": 78,
      "key": "yasenov2026importance",
      "shortName": "Variable Importance Recovery",
      "title": "Variable Importance Recovery in Tabular Foundation Models: A Simulation Study",
      "authors": "Yasenov, Vasil, Adams-Cohen, Nicholas",
      "firstAuthor": "Vasil Yasenov et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Mechanistic Interpretability & Emergent Algorithms",
      "paperUrl": "https://arxiv.org/abs/2611.28241",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2611.28241",
          "type": "paper"
        }
      ],
      "bibtex": "@article{yasenov2026importance,\n  author  = {Yasenov, Vasil and Adams-Cohen, Nicholas},\n  title   = {Variable Importance Recovery in Tabular Foundation Models: A Simulation Study},\n  journal = {arXiv preprint arXiv:2611.28241},\n  year    = {2026}\n}"
    },
    {
      "id": 79,
      "key": "hu2026noise",
      "shortName": "Noise Immunity in ICL",
      "title": "Noise Immunity in In-Context Tabular Learning: An Empirical Robustness Analysis of TabPFN's Attention Mechanisms",
      "authors": "Hu, James, Ghelichi, Mahdi",
      "firstAuthor": "James Hu et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Model Architectures & Mechanistic Interpretability",
      "categoryNum": "3",
      "subcategory": "Mechanistic Interpretability & Emergent Algorithms",
      "paperUrl": "https://arxiv.org/abs/2604.04868",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2604.04868",
          "type": "paper"
        }
      ],
      "bibtex": "@article{hu2026noise,\n  author  = {Hu, James and Ghelichi, Mahdi},\n  title   = {Noise Immunity in {In-Context} Tabular Learning: An Empirical Robustness Analysis of {TabPFN}'s Attention Mechanisms},\n  journal = {arXiv preprint arXiv:2604.04868},\n  year    = {2026}\n}"
    },
    {
      "id": 80,
      "key": "feuer2023sketching",
      "shortName": "Sketching for TabPFN",
      "title": "Scaling TabPFN: Sketching and Feature Selection for Tabular Prior-Data Fitted Networks",
      "authors": "Feuer, Benjamin, Hegde, Chinmay, Cohen, Niv",
      "firstAuthor": "Benjamin Feuer et al.",
      "venue": "arXiv",
      "year": 2023,
      "category": "Inference, Adaptation & Test-Time Compute",
      "categoryNum": "4",
      "subcategory": "Context Selection, Retrieval Localization & Compression",
      "paperUrl": "https://arxiv.org/abs/2311.10609",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2311.10609",
          "type": "paper"
        }
      ],
      "bibtex": "@article{feuer2023sketching,\n  author  = {Feuer, Benjamin and Hegde, Chinmay and Cohen, Niv},\n  title   = {Scaling {TabPFN}: Sketching and Feature Selection for Tabular {Prior-Data} Fitted Networks},\n  journal = {arXiv preprint arXiv:2311.10609},\n  year    = {2023}\n}"
    },
    {
      "id": 81,
      "key": "valentin2024localpfn",
      "shortName": "LoCalPFN",
      "title": "Retrieval & Fine-Tuning for In-Context Tabular Models",
      "authors": "Valentin Thomas, Junwei Ma, Rasa Hosseinzadeh, Keyvan Golestan, Guangwei Yu, Maksims Volkovs, Anthony Caterini",
      "firstAuthor": "Valentin Thomas et al.",
      "venue": "NeurIPS",
      "year": 2024,
      "category": "Inference, Adaptation & Test-Time Compute",
      "categoryNum": "4",
      "subcategory": "Context Selection, Retrieval Localization & Compression",
      "paperUrl": "https://proceedings.neurips.cc/paper_files/paper/2024/hash/c40daf14d7a6469e65116507c21faeb7-Abstract-Conference.html",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.neurips.cc/paper_files/paper/2024/hash/c40daf14d7a6469e65116507c21faeb7-Abstract-Conference.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/layer6ai-labs/LoCalPFN",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{valentin2024localpfn,\n  author    = {Valentin Thomas and Junwei Ma and Rasa Hosseinzadeh and Keyvan Golestan and Guangwei Yu and Maksims Volkovs and Anthony Caterini},\n  title     = {Retrieval \\& {Fine-Tuning} for {In-Context} Tabular Models},\n  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},\n  year      = {2024}\n}"
    },
    {
      "id": 82,
      "key": "ma2024incontext",
      "shortName": "In-Context Data Distillation",
      "title": "In-Context Data Distillation with TabPFN",
      "authors": "Ma, Junwei, Thomas, Valentin, Yu, Guangwei, Caterini, Anthony",
      "firstAuthor": "Junwei Ma et al.",
      "venue": "arXiv",
      "year": 2024,
      "category": "Inference, Adaptation & Test-Time Compute",
      "categoryNum": "4",
      "subcategory": "Context Selection, Retrieval Localization & Compression",
      "paperUrl": "https://arxiv.org/abs/2402.06971",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2402.06971",
          "type": "paper"
        }
      ],
      "bibtex": "@article{ma2024incontext,\n  author  = {Ma, Junwei and Thomas, Valentin and Yu, Guangwei and Caterini, Anthony},\n  title   = {{In-Context} Data Distillation with {TabPFN}},\n  journal = {arXiv preprint arXiv:2402.06971},\n  year    = {2024}\n}"
    },
    {
      "id": 83,
      "key": "sergazinov2025chunked",
      "shortName": "Chunked TabPFN",
      "title": "Chunked TabPFN: Exact Training-Free In-Context Learning for Long-Context Tabular Data",
      "authors": "Sergazinov, Renat, Yin, Shao-An",
      "firstAuthor": "Renat Sergazinov et al.",
      "venue": "arXiv",
      "year": 2025,
      "category": "Inference, Adaptation & Test-Time Compute",
      "categoryNum": "4",
      "subcategory": "Context Selection, Retrieval Localization & Compression",
      "paperUrl": "https://arxiv.org/abs/2509.00326",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2509.00326",
          "type": "paper"
        }
      ],
      "bibtex": "@article{sergazinov2025chunked,\n  author  = {Sergazinov, Renat and Yin, Shao-An},\n  title   = {Chunked {TabPFN}: Exact {Training-Free} {In-Context} Learning for {Long-Context} Tabular Data},\n  journal = {arXiv preprint arXiv:2509.00326},\n  year    = {2025}\n}"
    },
    {
      "id": 84,
      "key": "zabrgja2026context",
      "shortName": "Context Compression",
      "title": "End-to-End Compression for Tabular Foundation Models",
      "authors": "Zabërgja, Guri, Kamel, Rafiq, Kadra, Arlind, Frey, Christian M. M., Grabocka, Josif",
      "firstAuthor": "Guri Zabërgja et al.",
      "venue": "ICML",
      "year": 2026,
      "category": "Inference, Adaptation & Test-Time Compute",
      "categoryNum": "4",
      "subcategory": "Context Selection, Retrieval Localization & Compression",
      "paperUrl": "https://proceedings.mlr.press/v306/zabergja26a.html",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v306/zabergja26a.html",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{zabrgja2026context,\n  author    = {Zabërgja, Guri and Kamel, Rafiq and Kadra, Arlind and Frey, Christian M. M. and Grabocka, Josif},\n  title     = {{End-to-End} Compression for Tabular Foundation Models},\n  booktitle = {Proceedings of the International Conference on Machine Learning (ICML)},\n  year      = {2026}\n}"
    },
    {
      "id": 85,
      "key": "jadid2026baps",
      "shortName": "BAPS",
      "title": "Balanced Adaptive Prototype Selection for Scalable TabPFN Inference on Large-Scale Tabular Data",
      "authors": "Jadid, Mahboobe, Garkani, Melika Rezaye, Mousavi, Ali",
      "firstAuthor": "Mahboobe Jadid et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Inference, Adaptation & Test-Time Compute",
      "categoryNum": "4",
      "subcategory": "Context Selection, Retrieval Localization & Compression",
      "paperUrl": "https://arxiv.org/abs/2608.12989",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2608.12989",
          "type": "paper"
        }
      ],
      "bibtex": "@article{jadid2026baps,\n  author  = {Jadid, Mahboobe and Garkani, Melika Rezaye and Mousavi, Ali},\n  title   = {Balanced Adaptive Prototype Selection for Scalable {TabPFN} Inference on {Large-Scale} Tabular Data},\n  journal = {arXiv preprint arXiv:2608.12989},\n  year    = {2026}\n}"
    },
    {
      "id": 86,
      "key": "frey2026active",
      "shortName": "Active ICL",
      "title": "When, Where, How: Active In-Context Learning for Tabular Foundation Models",
      "authors": "Frey, Christian M. M.",
      "firstAuthor": "Christian M. M. Frey",
      "venue": "arXiv",
      "year": 2026,
      "category": "Inference, Adaptation & Test-Time Compute",
      "categoryNum": "4",
      "subcategory": "Context Selection, Retrieval Localization & Compression",
      "paperUrl": "https://arxiv.org/abs/2611.07886",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2611.07886",
          "type": "paper"
        }
      ],
      "bibtex": "@article{frey2026active,\n  author  = {Frey, Christian M. M.},\n  title   = {When, Where, How: Active {In-Context} Learning for Tabular Foundation Models},\n  journal = {arXiv preprint arXiv:2611.07886},\n  year    = {2026}\n}"
    },
    {
      "id": 87,
      "key": "liu2025tabpfn",
      "shortName": "TabPFN Unleashed",
      "title": "TabPFN Unleashed: A Scalable and Effective Solution to Tabular Classification Problems",
      "authors": "Liu, Si-Yang, Ye, Han-Jia",
      "firstAuthor": "Si-Yang Liu et al.",
      "venue": "ICML",
      "year": 2025,
      "category": "Inference, Adaptation & Test-Time Compute",
      "categoryNum": "4",
      "subcategory": "Context Selection, Retrieval Localization & Compression",
      "paperUrl": "https://proceedings.mlr.press/v267/liu25cn.html",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v267/liu25cn.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/LAMDA-Tabular/BETA",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{liu2025tabpfn,\n  author    = {Liu, Si-Yang and Ye, Han-Jia},\n  title     = {{TabPFN} Unleashed: A Scalable and Effective Solution to Tabular Classification Problems},\n  booktitle = {Proceedings of the International Conference on Machine Learning (ICML)},\n  year      = {2025}\n}"
    },
    {
      "id": 88,
      "key": "david2024hyperfast",
      "shortName": "HyperFast",
      "title": "HyperFast: Instant Classification for Tabular Data",
      "authors": "David Bonet, Daniel Mas Montserrat, Xavier Giró-i-Nieto, Alexander G. Ioannidis",
      "firstAuthor": "David Bonet et al.",
      "venue": "AAAI",
      "year": 2024,
      "category": "Inference, Adaptation & Test-Time Compute",
      "categoryNum": "4",
      "subcategory": "Hypernetwork Weight Generation & Distillation",
      "paperUrl": "https://doi.org/10.1609/aaai.v38i10.28988",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.1609/aaai.v38i10.28988",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/AI-sandbox/HyperFast",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{david2024hyperfast,\n  author    = {David Bonet and Daniel Mas Montserrat and Xavier Giró-i-Nieto and Alexander G. Ioannidis},\n  title     = {{HyperFast}: Instant Classification for Tabular Data},\n  booktitle = {Proceedings of the AAAI Conference on Artificial Intelligence (AAAI)},\n  year      = {2024}\n}"
    },
    {
      "id": 89,
      "key": "muller2025mothernet",
      "shortName": "MotherNet",
      "title": "MotherNet: Fast Training and Inference via Hyper-Network Transformers",
      "authors": "Andreas C. Müller, Carlo Curino, Raghu Ramakrishnan",
      "firstAuthor": "Andreas C. Müller et al.",
      "venue": "ICLR",
      "year": 2025,
      "category": "Inference, Adaptation & Test-Time Compute",
      "categoryNum": "4",
      "subcategory": "Hypernetwork Weight Generation & Distillation",
      "paperUrl": "https://openreview.net/forum?id=6H4jRWKFc3",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://openreview.net/forum?id=6H4jRWKFc3",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/microsoft/ticl",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{muller2025mothernet,\n  author    = {Andreas C. M{\\\"u}ller and Carlo Curino and Raghu Ramakrishnan},\n  title     = {{MotherNet}: Fast Training and Inference via {Hyper-Network} Transformers},\n  booktitle = {International Conference on Learning Representations (ICLR)},\n  year      = {2025}\n}"
    },
    {
      "id": 90,
      "key": "jeong2026distillation",
      "shortName": "TFM Distillation",
      "title": "Distillation of Tabular Foundation Models into Efficient Predictors",
      "authors": "Jeong, Minho, Lee, Dooho, Lee, Jinmo, Yoo, Jaemin",
      "firstAuthor": "Minho Jeong et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Inference, Adaptation & Test-Time Compute",
      "categoryNum": "4",
      "subcategory": "Hypernetwork Weight Generation & Distillation",
      "paperUrl": "https://arxiv.org/abs/2610.01435",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2610.01435",
          "type": "paper"
        }
      ],
      "bibtex": "@article{jeong2026distillation,\n  author  = {Jeong, Minho and Lee, Dooho and Lee, Jinmo and Yoo, Jaemin},\n  title   = {Distillation of Tabular Foundation Models into Efficient Predictors},\n  journal = {arXiv preprint arXiv:2610.01435},\n  year    = {2026}\n}"
    },
    {
      "id": 91,
      "key": "kken2025early",
      "shortName": "Early Stopping ICL",
      "title": "Early Stopping Tabular In-Context Learning",
      "authors": "Küken, Jaris, Purucker, Lennart, Hutter, Frank",
      "firstAuthor": "Jaris Küken et al.",
      "venue": "arXiv",
      "year": 2025,
      "category": "Inference, Adaptation & Test-Time Compute",
      "categoryNum": "4",
      "subcategory": "Hypernetwork Weight Generation & Distillation",
      "paperUrl": "https://arxiv.org/abs/2506.21387",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2506.21387",
          "type": "paper"
        }
      ],
      "bibtex": "@article{kken2025early,\n  author  = {Küken, Jaris and Purucker, Lennart and Hutter, Frank},\n  title   = {Early Stopping Tabular {In-Context} Learning},\n  journal = {arXiv preprint arXiv:2506.21387},\n  year    = {2025}\n}"
    },
    {
      "id": 92,
      "key": "benjamin2024tunetables",
      "shortName": "TuneTables",
      "title": "TuneTables: Context Optimization for Scalable Prior-Data Fitted Networks",
      "authors": "Benjamin Feuer, Robin Schirrmeister, Valeriia Cherepanova, Chinmay Hegde, Frank Hutter, Micah Goldblum, Niv Cohen, Colin White",
      "firstAuthor": "Benjamin Feuer et al.",
      "venue": "NeurIPS",
      "year": 2024,
      "category": "Inference, Adaptation & Test-Time Compute",
      "categoryNum": "4",
      "subcategory": "Gradient Fine-Tuning & Alignment",
      "paperUrl": "https://proceedings.neurips.cc/paper_files/paper/2024/hash/97dc07f1253ab33ee514f395a82fa7cc-Abstract-Conference.html",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.neurips.cc/paper_files/paper/2024/hash/97dc07f1253ab33ee514f395a82fa7cc-Abstract-Conference.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/penfever/TuneTables",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{benjamin2024tunetables,\n  author    = {Benjamin Feuer and Robin Schirrmeister and Valeriia Cherepanova and Chinmay Hegde and Frank Hutter and Micah Goldblum and Niv Cohen and Colin White},\n  title     = {{TuneTables}: Context Optimization for Scalable {Prior-Data} Fitted Networks},\n  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},\n  year      = {2024}\n}"
    },
    {
      "id": 93,
      "key": "xu2025mixturepfn",
      "shortName": "MixturePFN",
      "title": "Mixture of In-Context Prompters for Tabular PFNs",
      "authors": "Xu, Derek, Cirit, Olcay, Asadi, Reza, Sun, Yizhou, Wang, Wei",
      "firstAuthor": "Derek Xu et al.",
      "venue": "ICLR",
      "year": 2025,
      "category": "Inference, Adaptation & Test-Time Compute",
      "categoryNum": "4",
      "subcategory": "Gradient Fine-Tuning & Alignment",
      "paperUrl": "https://openreview.net/forum?id=2fojNANZSv",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://openreview.net/forum?id=2fojNANZSv",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{xu2025mixturepfn,\n  author    = {Xu, Derek and Cirit, Olcay and Asadi, Reza and Sun, Yizhou and Wang, Wei},\n  title     = {Mixture of {In-Context} Prompters for Tabular {PFNs}},\n  booktitle = {International Conference on Learning Representations (ICLR)},\n  year      = {2025}\n}"
    },
    {
      "id": 94,
      "key": "rubachev2025finetuning",
      "shortName": "TFM Fine-Tuning",
      "title": "On Finetuning Tabular Foundation Models",
      "authors": "Rubachev, Ivan, Kotelnikov, Akim, Kartashev, Nikolay, Babenko, Artem",
      "firstAuthor": "Ivan Rubachev et al.",
      "venue": "arXiv",
      "year": 2025,
      "category": "Inference, Adaptation & Test-Time Compute",
      "categoryNum": "4",
      "subcategory": "Gradient Fine-Tuning & Alignment",
      "paperUrl": "https://arxiv.org/abs/2506.08982",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2506.08982",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/yandex-research/tabpfn-finetuning",
          "type": "gh"
        }
      ],
      "bibtex": "@article{rubachev2025finetuning,\n  author  = {Rubachev, Ivan and Kotelnikov, Akim and Kartashev, Nikolay and Babenko, Artem},\n  title   = {On Finetuning Tabular Foundation Models},\n  journal = {arXiv preprint arXiv:2506.08982},\n  year    = {2025}\n}"
    },
    {
      "id": 95,
      "key": "hamman2025finetuning",
      "shortName": "Fine-Tuning Multiplicity",
      "title": "Quantifying Prediction Consistency Under Fine-Tuning Multiplicity in Tabular LLMs",
      "authors": "Hamman, Faisal, Dissanayake, Pasan, Mishra, Saumitra, Lecue, Freddy, Dutta, Sanghamitra",
      "firstAuthor": "Faisal Hamman et al.",
      "venue": "ICML",
      "year": 2025,
      "category": "Inference, Adaptation & Test-Time Compute",
      "categoryNum": "4",
      "subcategory": "Gradient Fine-Tuning & Alignment",
      "paperUrl": "https://proceedings.mlr.press/v267/hamman25a.html",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v267/hamman25a.html",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{hamman2025finetuning,\n  author    = {Hamman, Faisal and Dissanayake, Pasan and Mishra, Saumitra and Lecue, Freddy and Dutta, Sanghamitra},\n  title     = {Quantifying Prediction Consistency Under {Fine-Tuning} Multiplicity in Tabular {LLMs}},\n  booktitle = {Proceedings of the International Conference on Machine Learning (ICML)},\n  year      = {2025}\n}"
    },
    {
      "id": 96,
      "key": "aditya2026tabtune",
      "shortName": "TabTune",
      "title": "TabTune: A Unified Library for Inference and Fine-Tuning Tabular Foundation Models",
      "authors": "Aditya Tanna, Pratinav Seth, Mohamed Bouadi, Vinay Kumar Sankarapu",
      "firstAuthor": "Aditya Tanna et al.",
      "venue": "WWW",
      "year": 2026,
      "category": "Inference, Adaptation & Test-Time Compute",
      "categoryNum": "4",
      "subcategory": "Gradient Fine-Tuning & Alignment",
      "paperUrl": "https://doi.org/10.1145/3774905.3793137",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.1145/3774905.3793137",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{aditya2026tabtune,\n  author    = {Aditya Tanna and Pratinav Seth and Mohamed Bouadi and Vinay Kumar Sankarapu},\n  title     = {{TabTune}: A Unified Library for Inference and {Fine-Tuning} Tabular Foundation Models},\n  booktitle = {Proceedings of the ACM Web Conference (WWW)},\n  year      = {2026}\n}"
    },
    {
      "id": 97,
      "key": "ning2026testcompute",
      "shortName": "Test-Time Compute for TFMs",
      "title": "Test-Time Compute for Tabular Foundation Models: Mechanisms, Gains, and Limits",
      "authors": "Ning, Kanghui, Biloš, Marin, Wilson, James T., Zhang, Yilang, Rasul, Kashif, Song, Dongjin, Schneider, Anderson, Nevmyvaka, Yuriy",
      "firstAuthor": "Kanghui Ning et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Inference, Adaptation & Test-Time Compute",
      "categoryNum": "4",
      "subcategory": "Test-Time Compute Scaling & Serving Efficiency",
      "paperUrl": "https://arxiv.org/abs/2610.12005",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2610.12005",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/kanghui-learning/test-time-compute-for-tabular-foundation-models",
          "type": "gh"
        }
      ],
      "bibtex": "@article{ning2026testcompute,\n  author  = {Ning, Kanghui and Bilo{\\v{s}}, Marin and Wilson, James T. and Zhang, Yilang and Rasul, Kashif and Song, Dongjin and Schneider, Anderson and Nevmyvaka, Yuriy},\n  title   = {{Test-Time} Compute for Tabular Foundation Models: Mechanisms, Gains, and Limits},\n  journal = {arXiv preprint arXiv:2610.12005},\n  year    = {2026}\n}"
    },
    {
      "id": 98,
      "key": "cai2026retro",
      "shortName": "Retro",
      "title": "Thinking in Depth: Retrospective Inference for Tabular Foundation Models",
      "authors": "Cai, Hao-Run, Liu, Si-Yang, Cheng, Zi-Jian, Yu, Kun-Yang, Sheng, Jin-Hao, Yu, Guo, Liu, Chonghan, Zhou, Zhi, Jiang, Jun-Peng, Guo, Lan-Zhe, Ye, Han-Jia",
      "firstAuthor": "Hao-Run Cai et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Inference, Adaptation & Test-Time Compute",
      "categoryNum": "4",
      "subcategory": "Test-Time Compute Scaling & Serving Efficiency",
      "paperUrl": "https://arxiv.org/abs/2610.10317",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2610.10317",
          "type": "paper"
        }
      ],
      "bibtex": "@article{cai2026retro,\n  author  = {Cai, Hao-Run and Liu, Si-Yang and Cheng, Zi-Jian and Yu, Kun-Yang and Sheng, Jin-Hao and Yu, Guo and Liu, Chonghan and Zhou, Zhi and Jiang, Jun-Peng and Guo, Lan-Zhe and Ye, Han-Jia},\n  title   = {Thinking in Depth: Retrospective Inference for Tabular Foundation Models},\n  journal = {arXiv preprint arXiv:2610.10317},\n  year    = {2026}\n}"
    },
    {
      "id": 99,
      "key": "fu2026tabfmauto",
      "shortName": "TabFM-Auto",
      "title": "TabFM-Auto: Self-Evolving Pipelines for Tabular Foundation Models",
      "authors": "Fu, Deqing, Su, Huangyuan, Sen, Rajat, Narayan, Taman, Sanghavi, Sujay, Das, Abhimanyu, Kong, Weihao",
      "firstAuthor": "Deqing Fu et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Inference, Adaptation & Test-Time Compute",
      "categoryNum": "4",
      "subcategory": "Test-Time Compute Scaling & Serving Efficiency",
      "paperUrl": "https://arxiv.org/abs/2609.37989",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2609.37989",
          "type": "paper"
        }
      ],
      "bibtex": "@article{fu2026tabfmauto,\n  author  = {Fu, Deqing and Su, Huangyuan and Sen, Rajat and Narayan, Taman and Sanghavi, Sujay and Das, Abhimanyu and Kong, Weihao},\n  title   = {{TabFM-Auto}: {Self-Evolving} Pipelines for Tabular Foundation Models},\n  journal = {arXiv preprint arXiv:2609.37989},\n  year    = {2026}\n}"
    },
    {
      "id": 100,
      "key": "kyungeun2026multitabpfn",
      "shortName": "MultiTabPFN",
      "title": "MultiTabPFN: Codebook-based extensions of TabPFN for high-class-count tabular classification",
      "authors": "Kyungeun Lee",
      "firstAuthor": "Kyungeun Lee",
      "venue": "Neural Networks",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Distributional, Many-Class, Imputation, Causal & Generative Modeling",
      "paperUrl": "https://doi.org/10.1016/j.neunet.2026.108932",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.1016/j.neunet.2026.108932",
          "type": "paper"
        }
      ],
      "bibtex": "@article{kyungeun2026multitabpfn,\n  author    = {Kyungeun Lee},\n  title     = {{MultiTabPFN}: Codebook-based extensions of {TabPFN} for high-class-count tabular classification},\n  journal = {Neural Networks},\n  year      = {2026}\n}"
    },
    {
      "id": 101,
      "key": "xia2026weighted",
      "shortName": "Weighted TFMs",
      "title": "Tabular Foundation Models for Weighted Regression and Classification",
      "authors": "Xia, Junwen, He, Yan, Kong, Dehan, Lin, Zhenhua",
      "firstAuthor": "Junwen Xia et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Distributional, Many-Class, Imputation, Causal & Generative Modeling",
      "paperUrl": "https://arxiv.org/abs/2611.29789",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2611.29789",
          "type": "paper"
        }
      ],
      "bibtex": "@article{xia2026weighted,\n  author  = {Xia, Junwen and He, Yan and Kong, Dehan and Lin, Zhenhua},\n  title   = {Tabular Foundation Models for Weighted Regression and Classification},\n  journal = {arXiv preprint arXiv:2611.29789},\n  year    = {2026}\n}"
    },
    {
      "id": 102,
      "key": "feitelberg2025tabimpute",
      "shortName": "TabImpute",
      "title": "One Pipeline, Many Transformers: Pattern-Specific Imputation Specialists for Tabular Missing Data",
      "authors": "Feitelberg, Jacob, Saha, Dwaipayan, Choi, Kyuseong, Ahmad, Zaid, Agarwal, Anish, Dwivedi, Raaz",
      "firstAuthor": "Jacob Feitelberg et al.",
      "venue": "arXiv",
      "year": 2025,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Distributional, Many-Class, Imputation, Causal & Generative Modeling",
      "paperUrl": "https://arxiv.org/abs/2510.02625",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2510.02625",
          "type": "paper"
        }
      ],
      "bibtex": "@article{feitelberg2025tabimpute,\n  author  = {Feitelberg, Jacob and Saha, Dwaipayan and Choi, Kyuseong and Ahmad, Zaid and Agarwal, Anish and Dwivedi, Raaz},\n  title   = {One Pipeline, Many Transformers: {Pattern-Specific} Imputation Specialists for Tabular Missing Data},\n  journal = {arXiv preprint arXiv:2510.02625},\n  year    = {2025}\n}"
    },
    {
      "id": 103,
      "key": "ma2024tabpfgen",
      "shortName": "TabPFGen",
      "title": "TabPFGen – Tabular Data Generation with TabPFN",
      "authors": "Ma, Junwei, Dankar, Apoorv, Stein, George, Yu, Guangwei, Caterini, Anthony",
      "firstAuthor": "Junwei Ma et al.",
      "venue": "arXiv",
      "year": 2024,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Distributional, Many-Class, Imputation, Causal & Generative Modeling",
      "paperUrl": "https://arxiv.org/abs/2406.05216",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2406.05216",
          "type": "paper"
        }
      ],
      "bibtex": "@article{ma2024tabpfgen,\n  author  = {Ma, Junwei and Dankar, Apoorv and Stein, George and Yu, Guangwei and Caterini, Anthony},\n  title   = {{TabPFGen} -- Tabular Data Generation with {TabPFN}},\n  journal = {arXiv preprint arXiv:2406.05216},\n  year    = {2024}\n}"
    },
    {
      "id": 104,
      "key": "jiang2026tabforge",
      "shortName": "TabFORGE",
      "title": "TabFORGE: A Tabular Foundation Model for Generative Modelling",
      "authors": "Jiang, Xiangjian, Liu, Mingxuan, Simidjievski, Nikola, Klein, Tassilo, Jamnik, Mateja",
      "firstAuthor": "Xiangjian Jiang et al.",
      "venue": "NeurIPS",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Distributional, Many-Class, Imputation, Causal & Generative Modeling",
      "paperUrl": "https://neurips.cc/virtual/2026/poster/149211",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://neurips.cc/virtual/2026/poster/149211",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/SilenceX12138/TabFORGE",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{jiang2026tabforge,\n  author    = {Jiang, Xiangjian and Liu, Mingxuan and Simidjievski, Nikola and Klein, Tassilo and Jamnik, Mateja},\n  title     = {{TabFORGE}: A Tabular Foundation Model for Generative Modelling},\n  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},\n  year      = {2026}\n}"
    },
    {
      "id": 105,
      "key": "ma2026causalfm",
      "shortName": "CausalFM",
      "title": "Foundation Models for Causal Inference via Prior-Data Fitted Networks",
      "authors": "Ma, Yuchen, Frauen, Dennis, Javurek, Emil, Feuerriegel, Stefan",
      "firstAuthor": "Yuchen Ma et al.",
      "venue": "ICLR",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Distributional, Many-Class, Imputation, Causal & Generative Modeling",
      "paperUrl": "https://proceedings.iclr.cc/paper_files/paper/2026/hash/7f8cabaf2de70e1a9d3eb187f02bd58c-Abstract-Conference.html",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.iclr.cc/paper_files/paper/2026/hash/7f8cabaf2de70e1a9d3eb187f02bd58c-Abstract-Conference.html",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{ma2026causalfm,\n  author    = {Ma, Yuchen and Frauen, Dennis and Javurek, Emil and Feuerriegel, Stefan},\n  title     = {Foundation Models for Causal Inference via {Prior-Data} Fitted Networks},\n  booktitle = {International Conference on Learning Representations (ICLR)},\n  year      = {2026}\n}"
    },
    {
      "id": 106,
      "key": "robertson2025fairpfn",
      "shortName": "FairPFN",
      "title": "FairPFN: A Tabular Foundation Model for Causal Fairness",
      "authors": "Robertson, Jake, Hollmann, Noah, Müller, Samuel, Awad, Noor, Hutter, Frank",
      "firstAuthor": "Jake Robertson et al.",
      "venue": "ICML",
      "year": 2025,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Distributional, Many-Class, Imputation, Causal & Generative Modeling",
      "paperUrl": "https://proceedings.mlr.press/v267/robertson25a.html",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v267/robertson25a.html",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{robertson2025fairpfn,\n  author    = {Robertson, Jake and Hollmann, Noah and Müller, Samuel and Awad, Noor and Hutter, Frank},\n  title     = {{FairPFN}: A Tabular Foundation Model for Causal Fairness},\n  booktitle = {Proceedings of the International Conference on Machine Learning (ICML)},\n  year      = {2025}\n}"
    },
    {
      "id": 107,
      "key": "kenfack2026fair",
      "shortName": "Fair Tabular ICL",
      "title": "Towards Fair In-Context Learning with Tabular Foundation Models",
      "authors": "Kenfack, Patrik, Kahou, Samira Ebrahimi, Aïvodji, Ulrich",
      "firstAuthor": "Patrik Kenfack et al.",
      "venue": "TMLR",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Distributional, Many-Class, Imputation, Causal & Generative Modeling",
      "paperUrl": "https://openreview.net/forum?id=AsBhwD0sqo",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://openreview.net/forum?id=AsBhwD0sqo",
          "type": "paper"
        }
      ],
      "bibtex": "@article{kenfack2026fair,\n  author    = {Kenfack, Patrik and Kahou, Samira Ebrahimi and Aïvodji, Ulrich},\n  title     = {Towards Fair {In-Context} Learning with Tabular Foundation Models},\n  journal = {Transactions on Machine Learning Research},\n  year      = {2026}\n}"
    },
    {
      "id": 108,
      "key": "dong2026algorithmic",
      "shortName": "Algorithmic Recourse",
      "title": "Algorithmic Recourse of In-Context Learning for Tabular Data",
      "authors": "Dong, Wenshuo, Zhang, Jiaming, Fu, Shaopeng, Lin, Hongbin, Wang, Di, Hu, Lijie",
      "firstAuthor": "Wenshuo Dong et al.",
      "venue": "ICML",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Distributional, Many-Class, Imputation, Causal & Generative Modeling",
      "paperUrl": "https://proceedings.mlr.press/v306/dong26n.html",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v306/dong26n.html",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{dong2026algorithmic,\n  author    = {Dong, Wenshuo and Zhang, Jiaming and Fu, Shaopeng and Lin, Hongbin and Wang, Di and Hu, Lijie},\n  title     = {Algorithmic Recourse of {In-Context} Learning for Tabular Data},\n  booktitle = {Proceedings of the International Conference on Machine Learning (ICML)},\n  year      = {2026}\n}"
    },
    {
      "id": 109,
      "key": "ding2026outlier",
      "shortName": "Zero-Shot Outlier Detection",
      "title": "From Zero to Hero: Advancing Zero-Shot Foundation Models for Tabular Outlier Detection",
      "authors": "Ding, Xueying, Wen, Haomin, Klüttermann, Simon, Akoglu, Leman",
      "firstAuthor": "Xueying Ding et al.",
      "venue": "ICML",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Distributional, Many-Class, Imputation, Causal & Generative Modeling",
      "paperUrl": "https://proceedings.mlr.press/v306/ding26s.html",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v306/ding26s.html",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{ding2026outlier,\n  author    = {Ding, Xueying and Wen, Haomin and Klüttermann, Simon and Akoglu, Leman},\n  title     = {From Zero to Hero: Advancing {Zero-Shot} Foundation Models for Tabular Outlier Detection},\n  booktitle = {Proceedings of the International Conference on Machine Learning (ICML)},\n  year      = {2026}\n}"
    },
    {
      "id": 110,
      "key": "shah2026pritabicl",
      "shortName": "PriTabICL",
      "title": "PriTabICL: Differentially Private Tabular In-Context Learning with Task-Aligned Cluster-Wise Synthesis",
      "authors": "Shah, Syed Ahzaz, Bramblett, Evan, Arcolezi, Héber H., Gong, Chen, Tong, Qianqian, Li, Xiaochen",
      "firstAuthor": "Syed Ahzaz Shah et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Distributional, Many-Class, Imputation, Causal & Generative Modeling",
      "paperUrl": "https://arxiv.org/abs/2611.25073",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2611.25073",
          "type": "paper"
        }
      ],
      "bibtex": "@article{shah2026pritabicl,\n  author  = {Shah, Syed Ahzaz and Bramblett, Evan and Arcolezi, Héber H. and Gong, Chen and Tong, Qianqian and Li, Xiaochen},\n  title   = {{PriTabICL}: Differentially Private Tabular {In-Context} Learning with {Task-Aligned} {Cluster-Wise} Synthesis},\n  journal = {arXiv preprint arXiv:2611.25073},\n  year    = {2026}\n}"
    },
    {
      "id": 111,
      "key": "yu2026fire",
      "shortName": "FIRE",
      "title": "FIRE: Multi-fidelity Regression with Distribution-conditioned In-context Learning using Tabular Foundation Models",
      "authors": "Yu, Rosen Ting-Ying, Sung, Nicholas, Ahmed, Faez",
      "firstAuthor": "Rosen Ting-Ying Yu et al.",
      "venue": "ICML",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Distributional, Many-Class, Imputation, Causal & Generative Modeling",
      "paperUrl": "https://proceedings.mlr.press/v306/yu26au.html",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v306/yu26au.html",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{yu2026fire,\n  author    = {Yu, Rosen Ting-Ying and Sung, Nicholas and Ahmed, Faez},\n  title     = {{FIRE}: Multi-fidelity Regression with Distribution-conditioned In-context Learning using Tabular Foundation Models},\n  booktitle = {Proceedings of the International Conference on Machine Learning (ICML)},\n  year      = {2026}\n}"
    },
    {
      "id": 112,
      "key": "kim2026survival",
      "shortName": "TFM Survival Analysis",
      "title": "Tabular Foundation Models Can Do Survival Analysis",
      "authors": "Kim, Da In, Lai, Wei Siang, Zhang, Kelly W.",
      "firstAuthor": "Da In Kim et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Distributional, Many-Class, Imputation, Causal & Generative Modeling",
      "paperUrl": "https://arxiv.org/abs/2601.22259",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2601.22259",
          "type": "paper"
        }
      ],
      "bibtex": "@article{kim2026survival,\n  author  = {Kim, Da In and Lai, Wei Siang and Zhang, Kelly W.},\n  title   = {Tabular Foundation Models Can Do Survival Analysis},\n  journal = {arXiv preprint arXiv:2601.22259},\n  year    = {2026}\n}"
    },
    {
      "id": 113,
      "key": "lyu2026survfm",
      "shortName": "SurvFM",
      "title": "SurvFM enables tabular foundation models for right-censored survival prediction",
      "authors": "Lyu, Yue, Lin, Steven H., Huang, Xuelin, Li, Ziyi",
      "firstAuthor": "Yue Lyu et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Distributional, Many-Class, Imputation, Causal & Generative Modeling",
      "paperUrl": "https://arxiv.org/abs/2607.09577",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2607.09577",
          "type": "paper"
        }
      ],
      "bibtex": "@article{lyu2026survfm,\n  author  = {Lyu, Yue and Lin, Steven H. and Huang, Xuelin and Li, Ziyi},\n  title   = {{SurvFM} enables tabular foundation models for right-censored survival prediction},\n  journal = {arXiv preprint arXiv:2607.09577},\n  year    = {2026}\n}"
    },
    {
      "id": 114,
      "key": "kenyon2026tabmgp",
      "shortName": "TabMGP",
      "title": "TabMGP: Martingale Posterior with TabPFN",
      "authors": "Kenyon Ng, Edwin Fong, David Tyler Frazier, Jeremias Knoblauch, Susan Wei",
      "firstAuthor": "Kenyon Ng et al.",
      "venue": "ICML",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Distributional, Many-Class, Imputation, Causal & Generative Modeling",
      "paperUrl": "https://proceedings.mlr.press/v306/ng26a.html",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v306/ng26a.html",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{kenyon2026tabmgp,\n  author    = {Kenyon Ng and Edwin Fong and David Tyler Frazier and Jeremias Knoblauch and Susan Wei},\n  title     = {{TabMGP}: Martingale Posterior with {TabPFN}},\n  booktitle = {Proceedings of the International Conference on Machine Learning (ICML)},\n  year      = {2026}\n}"
    },
    {
      "id": 115,
      "key": "helli2024drift",
      "shortName": "Drift-Resilient TabPFN",
      "title": "Drift-Resilient TabPFN: In-Context Learning Temporal Distribution Shifts on Tabular Data",
      "authors": "Kai Helli, David Schnurr, Noah Hollmann, Samuel Müller, Frank Hutter",
      "firstAuthor": "Kai Helli et al.",
      "venue": "NeurIPS",
      "year": 2024,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Temporal Forecasting, Concept Drift & Streams",
      "paperUrl": "https://proceedings.neurips.cc/paper_files/paper/2024/hash/b2e2774c8e76afe191b5bf518f5cb727-Abstract-Conference.html",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.neurips.cc/paper_files/paper/2024/hash/b2e2774c8e76afe191b5bf518f5cb727-Abstract-Conference.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/automl/Drift-Resilient_TabPFN",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{helli2024drift,\n  author    = {Kai Helli and David Schnurr and Noah Hollmann and Samuel Müller and Frank Hutter},\n  title     = {{Drift-Resilient} {TabPFN}: {In-Context} Learning Temporal Distribution Shifts on Tabular Data},\n  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},\n  year      = {2024}\n}"
    },
    {
      "id": 116,
      "key": "hoo2026tabpfnts",
      "shortName": "TabPFN-TS",
      "title": "From Tables to Time: Extending TabPFN-v2 to Time Series Forecasting",
      "authors": "Hoo, Shi Bin, Müller, Samuel, Salinas, David, Hutter, Frank",
      "firstAuthor": "Shi Bin Hoo et al.",
      "venue": "TMLR",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Temporal Forecasting, Concept Drift & Streams",
      "paperUrl": "https://openreview.net/forum?id=KIkQj8VOUY",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://openreview.net/forum?id=KIkQj8VOUY",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/PriorLabs/tabpfn-time-series",
          "type": "gh"
        }
      ],
      "bibtex": "@article{hoo2026tabpfnts,\n  author    = {Hoo, Shi Bin and Müller, Samuel and Salinas, David and Hutter, Frank},\n  title     = {From Tables to Time: Extending {TabPFN-v2} to Time Series Forecasting},\n  journal = {Transactions on Machine Learning Research},\n  year      = {2026}\n}"
    },
    {
      "id": 117,
      "key": "stympopper2026tspfn",
      "shortName": "TSPFN",
      "title": "TSPFN: A Temporal Tabular Foundation Model for Physiological Time Series Classification",
      "authors": "Stym-Popper, Jérémie, Rambour, Clément, Granese, Federica, Thome, Nicolas, Bernard, Olivier",
      "firstAuthor": "Jérémie Stym-Popper et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Temporal Forecasting, Concept Drift & Streams",
      "paperUrl": "https://arxiv.org/abs/2608.31013",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2608.31013",
          "type": "paper"
        }
      ],
      "bibtex": "@article{stympopper2026tspfn,\n  author  = {Stym-Popper, Jérémie and Rambour, Clément and Granese, Federica and Thome, Nicolas and Bernard, Olivier},\n  title   = {{TSPFN}: A Temporal Tabular Foundation Model for Physiological Time Series Classification},\n  journal = {arXiv preprint arXiv:2608.31013},\n  year    = {2026}\n}"
    },
    {
      "id": 118,
      "key": "afonso2026evolving",
      "shortName": "Evolving Data Streams",
      "title": "In-context Learning of Evolving Data Streams with Tabular Foundational Models",
      "authors": "Afonso Lourenço, João Gama, Eric P. Xing, Goreti Marreiros",
      "firstAuthor": "Afonso Lourenço et al.",
      "venue": "KDD",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Temporal Forecasting, Concept Drift & Streams",
      "paperUrl": "https://doi.org/10.1145/3770854.3780305",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.1145/3770854.3780305",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{afonso2026evolving,\n  author    = {Afonso Lourenço and João Gama and Eric P. Xing and Goreti Marreiros},\n  title     = {In-context Learning of Evolving Data Streams with Tabular Foundational Models},\n  booktitle = {Proceedings of the ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD)},\n  year      = {2026}\n}"
    },
    {
      "id": 119,
      "key": "naour2026timeindexed",
      "shortName": "Time-Indexed Imputation",
      "title": "Are Time-Indexed Foundation Models the Future of Time Series Imputation?",
      "authors": "Naour, Etienne Le, Nabil, Tahar, Petralia, Adrien, Agoua, Ghislain",
      "firstAuthor": "Etienne Le Naour et al.",
      "venue": "TMLR",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Temporal Forecasting, Concept Drift & Streams",
      "paperUrl": "https://openreview.net/forum?id=cTk56KpsP5",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://openreview.net/forum?id=cTk56KpsP5",
          "type": "paper"
        }
      ],
      "bibtex": "@article{naour2026timeindexed,\n  author    = {Naour, Etienne Le and Nabil, Tahar and Petralia, Adrien and Agoua, Ghislain},\n  title     = {Are {Time-Indexed} Foundation Models the Future of Time Series Imputation?},\n  journal = {Transactions on Machine Learning Research},\n  year      = {2026}\n}"
    },
    {
      "id": 120,
      "key": "lee2026label",
      "shortName": "Label Shift in ICL",
      "title": "Mitigating Label Shift in Tabular In-Context Learning via Test-Time Posterior Adjustment",
      "authors": "Lee, Seunghan",
      "firstAuthor": "Seunghan Lee",
      "venue": "ICML",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Temporal Forecasting, Concept Drift & Streams",
      "paperUrl": "https://proceedings.mlr.press/v306/lee26aw.html",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v306/lee26aw.html",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{lee2026label,\n  author    = {Lee, Seunghan},\n  title     = {Mitigating Label Shift in Tabular {In-Context} Learning via {Test-Time} Posterior Adjustment},\n  booktitle = {Proceedings of the International Conference on Machine Learning (ICML)},\n  year      = {2026}\n}"
    },
    {
      "id": 121,
      "key": "lv2026strategic",
      "shortName": "Strategic Tabular Data",
      "title": "When Tabular Foundation Models Meet Strategic Tabular Data: A Prior Alignment Approach",
      "authors": "Lv, Xinpeng, Mao, Yunxin, Xu, Renzhe, Zheng, Chunyuan, Chen, Yikai, Li, Haoxuan, Yang, Jinxuan, Kuang, Kun, Chen, Yuanlong, Geng, Mingyang, Huang, Wanrong, Liu, Shixuan, Yang, Shaowu, Yang, Wenjing, Lin, Zhouchen, Wang, Haotian",
      "firstAuthor": "Xinpeng Lv et al.",
      "venue": "ICML",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Temporal Forecasting, Concept Drift & Streams",
      "paperUrl": "https://proceedings.mlr.press/v306/lv26g.html",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v306/lv26g.html",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{lv2026strategic,\n  author    = {Lv, Xinpeng and Mao, Yunxin and Xu, Renzhe and Zheng, Chunyuan and Chen, Yikai and Li, Haoxuan and Yang, Jinxuan and Kuang, Kun and Chen, Yuanlong and Geng, Mingyang and Huang, Wanrong and Liu, Shixuan and Yang, Shaowu and Yang, Wenjing and Lin, Zhouchen and Wang, Haotian},\n  title     = {When Tabular Foundation Models Meet Strategic Tabular Data: A Prior Alignment Approach},\n  booktitle = {Proceedings of the International Conference on Machine Learning (ICML)},\n  year      = {2026}\n}"
    },
    {
      "id": 122,
      "key": "fey2024relational",
      "shortName": "Relational Deep Learning",
      "title": "Relational Deep Learning: Graph Representation Learning on Relational Databases",
      "authors": "Fey, Matthias, Hu, Weihua, Huang, Kexin, Lenssen, Jan Eric, Ranjan, Rishabh, Robinson, Joshua, Ying, Rex, You, Jiaxuan, Leskovec, Jure",
      "firstAuthor": "Matthias Fey et al.",
      "venue": "ICML",
      "year": 2024,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Relational Databases & Graph-Structured Tables",
      "paperUrl": "https://proceedings.mlr.press/v235/fey24a.html",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v235/fey24a.html",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{fey2024relational,\n  author    = {Fey, Matthias and Hu, Weihua and Huang, Kexin and Lenssen, Jan Eric and Ranjan, Rishabh and Robinson, Joshua and Ying, Rex and You, Jiaxuan and Leskovec, Jure},\n  title     = {Relational Deep Learning: Graph Representation Learning on Relational Databases},\n  booktitle = {Proceedings of the International Conference on Machine Learning (ICML)},\n  year      = {2024}\n}"
    },
    {
      "id": 123,
      "key": "matthias2025kumorfm",
      "shortName": "KumoRFM",
      "title": "KumoRFM: A Foundation Model for In-Context Learning on Relational Data",
      "authors": "Matthias Fey, Vid Kocijan, Federico Lopez, Jan Eric Lenssen, Jure Leskovec",
      "firstAuthor": "Matthias Fey et al.",
      "venue": "作者技术报告",
      "year": 2025,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Relational Databases & Graph-Structured Tables",
      "paperUrl": "https://docs.nvidia.com/sdgm/research/concepts-models/kumorfm-paper",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://docs.nvidia.com/sdgm/research/concepts-models/kumorfm-paper",
          "type": "paper"
        }
      ],
      "bibtex": "@techreport{matthias2025kumorfm,\n  author      = {Matthias Fey and Vid Kocijan and Federico Lopez and Jan Eric Lenssen and Jure Leskovec},\n  title       = {{KumoRFM}: A Foundation Model for {In-Context} Learning on Relational Data},\n  institution = {Technical Report},\n  year        = {2025}\n}"
    },
    {
      "id": 124,
      "key": "hudovernik2026kumorfm2",
      "shortName": "KumoRFM-2",
      "title": "KumoRFM-2: Scaling Foundation Models for Relational Learning",
      "authors": "Hudovernik, Valter, López, Federico, Kocijan, Vid, Nitta, Akihiro, Lenssen, Jan Eric, Leskovec, Jure, Fey, Matthias",
      "firstAuthor": "Valter Hudovernik et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Relational Databases & Graph-Structured Tables",
      "paperUrl": "https://arxiv.org/abs/2604.12596",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2604.12596",
          "type": "paper"
        }
      ],
      "bibtex": "@article{hudovernik2026kumorfm2,\n  author  = {Hudovernik, Valter and López, Federico and Kocijan, Vid and Nitta, Akihiro and Lenssen, Jan Eric and Leskovec, Jure and Fey, Matthias},\n  title   = {{KumoRFM-2}: Scaling Foundation Models for Relational Learning},\n  journal = {arXiv preprint arXiv:2604.12596},\n  year    = {2026}\n}"
    },
    {
      "id": 125,
      "key": "wang2025griffin",
      "shortName": "Griffin",
      "title": "Griffin: Towards a Graph-Centric Relational Database Foundation Model",
      "authors": "Wang, Yanbo, Wang, Xiyuan, Gan, Quan, Wang, Minjie, Yang, Qibin, Wipf, David, Zhang, Muhan",
      "firstAuthor": "Yanbo Wang et al.",
      "venue": "ICML",
      "year": 2025,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Relational Databases & Graph-Structured Tables",
      "paperUrl": "https://proceedings.mlr.press/v267/wang25da.html",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v267/wang25da.html",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{wang2025griffin,\n  author    = {Wang, Yanbo and Wang, Xiyuan and Gan, Quan and Wang, Minjie and Yang, Qibin and Wipf, David and Zhang, Muhan},\n  title     = {Griffin: Towards a {Graph-Centric} Relational Database Foundation Model},\n  booktitle = {Proceedings of the International Conference on Machine Learning (ICML)},\n  year      = {2025}\n}"
    },
    {
      "id": 126,
      "key": "eremeev2025g2tfm",
      "shortName": "G2TFM",
      "title": "Turning Tabular Foundation Models into Graph Foundation Models",
      "authors": "Eremeev, Dmitry, Bazhenov, Gleb, Platonov, Oleg, Babenko, Artem, Prokhorenkova, Liudmila",
      "firstAuthor": "Dmitry Eremeev et al.",
      "venue": "NeurIPS",
      "year": 2025,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Relational Databases & Graph-Structured Tables",
      "paperUrl": "https://arxiv.org/abs/2508.20906",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2508.20906",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{eremeev2025g2tfm,\n  author    = {Eremeev, Dmitry and Bazhenov, Gleb and Platonov, Oleg and Babenko, Artem and Prokhorenkova, Liudmila},\n  title     = {Turning Tabular Foundation Models into Graph Foundation Models},\n  booktitle = {NeurIPS Workshop on New Perspectives in Graph ML},\n  year      = {2025}\n}"
    },
    {
      "id": 127,
      "key": "ranjan2026relational",
      "shortName": "Relational Transformer",
      "title": "Relational Transformer: Toward Zero-Shot Foundation Models for Relational Data",
      "authors": "Ranjan, Rishabh, Hudovernik, Valter, Znidar, Mark, Kanatsoulis, Charilaos, Upendra, Roshan, Mohammadi, Mahmoud, Meyer, Joe, Palczewski, Tom, Guestrin, Carlos, Leskovec, Jure",
      "firstAuthor": "Rishabh Ranjan et al.",
      "venue": "ICLR",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Relational Databases & Graph-Structured Tables",
      "paperUrl": "https://proceedings.iclr.cc/paper_files/paper/2026/hash/7107d4d2e837bde2171c6b71b5bde954-Abstract-Conference.html",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.iclr.cc/paper_files/paper/2026/hash/7107d4d2e837bde2171c6b71b5bde954-Abstract-Conference.html",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{ranjan2026relational,\n  author    = {Ranjan, Rishabh and Hudovernik, Valter and Znidar, Mark and Kanatsoulis, Charilaos and Upendra, Roshan and Mohammadi, Mahmoud and Meyer, Joe and Palczewski, Tom and Guestrin, Carlos and Leskovec, Jure},\n  title     = {Relational Transformer: Toward {Zero-Shot} Foundation Models for Relational Data},\n  booktitle = {International Conference on Learning Representations (ICLR)},\n  year      = {2026}\n}"
    },
    {
      "id": 128,
      "key": "kothapalli2026plurel",
      "shortName": "PluRel",
      "title": "PluRel: Synthetic Data unlocks Scaling Laws for Relational Foundation Models",
      "authors": "Kothapalli, Vignesh, Ranjan, Rishabh, Hudovernik, Valter, Dwivedi, Vijay Prakash, Hoffart, Johannes, Guestrin, Carlos, Leskovec, Jure",
      "firstAuthor": "Vignesh Kothapalli et al.",
      "venue": "ICML",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Relational Databases & Graph-Structured Tables",
      "paperUrl": "https://proceedings.mlr.press/v306/kothapalli26a.html",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v306/kothapalli26a.html",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{kothapalli2026plurel,\n  author    = {Kothapalli, Vignesh and Ranjan, Rishabh and Hudovernik, Valter and Dwivedi, Vijay Prakash and Hoffart, Johannes and Guestrin, Carlos and Leskovec, Jure},\n  title     = {{PluRel}: Synthetic Data unlocks Scaling Laws for Relational Foundation Models},\n  booktitle = {Proceedings of the International Conference on Machine Learning (ICML)},\n  year      = {2026}\n}"
    },
    {
      "id": 129,
      "key": "forbat2026relicl",
      "shortName": "RelICL",
      "title": "RelICL: Training-free Relational Learning with Tabular Foundation Models",
      "authors": "Forbat, Simon, Gemulla, Rainer",
      "firstAuthor": "Simon Forbat et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Relational Databases & Graph-Structured Tables",
      "paperUrl": "https://arxiv.org/abs/2610.01725",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2610.01725",
          "type": "paper"
        }
      ],
      "bibtex": "@article{forbat2026relicl,\n  author  = {Forbat, Simon and Gemulla, Rainer},\n  title   = {{RelICL}: Training-free Relational Learning with Tabular Foundation Models},\n  journal = {arXiv preprint arXiv:2610.01725},\n  year    = {2026}\n}"
    },
    {
      "id": 130,
      "key": "xu2026tfms",
      "shortName": "TFMs on Relational Data",
      "title": "Why Tabular Foundation Models Excel on Relational Data They Have Never Seen",
      "authors": "Xu, Linjie, Hu, Yiqun, He, Jixiang, Wipf, David",
      "firstAuthor": "Linjie Xu et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Relational Databases & Graph-Structured Tables",
      "paperUrl": "https://arxiv.org/abs/2611.02936",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2611.02936",
          "type": "paper"
        }
      ],
      "bibtex": "@article{xu2026tfms,\n  author  = {Xu, Linjie and Hu, Yiqun and He, Jixiang and Wipf, David},\n  title   = {Why Tabular Foundation Models Excel on Relational Data They Have Never Seen},\n  journal = {arXiv preprint arXiv:2611.02936},\n  year    = {2026}\n}"
    },
    {
      "id": 131,
      "key": "hayler2026relarena",
      "shortName": "RelArena / TabPFN-R",
      "title": "Advancing Open and Reproducible Relational Learning: RelArena-α, TabPFN-Rel and RPI",
      "authors": "Hayler, Adrian, Flöge, Klemens, Arazi, Alan, Ranjan, Rishabh, Leskovec, Jure, Birkel, Felix, Roof, Brendan, Garg, Anurag, Collins, Kristina, Sidhoum, Lydia, Kübler, Jonas, Guo, Siyuan, Key, Oscar, Metzen, Jan Hendrik, Grace, Rylee, Salinas, David, Cahu, Arthur, Bing, Simon, Jäger, Benjamin, Çelik, Tuana, Manium, Mihir, Monteiro, Vitor, Robertson, Jake, Chen, Jerry, Kalfon, Eliott, Pereda, Tomás, Wehrhahn, Lilly, Safaric, Dominik, Schroeder, Tobias, Grab, Georg, Kriuchkova, Diana, Cornu, Clara, Singer, Philipp, Erickson, Nick, Balazadeh, Vahid, Salmon, Marie, Alessi, Simone, Kaya, Kür\\csat, Jund, Philipp, Grinsztajn, Léo, LeCun, Yann, Schölkopf, Bernhard, Hulsebos, Madelon, Purucker, Lennart, Gambhir, Sauraj, Hutter, Frank, Hollmann, Noah",
      "firstAuthor": "Adrian Hayler et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Relational Databases & Graph-Structured Tables",
      "paperUrl": "https://arxiv.org/abs/2608.16319",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2608.16319",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/PriorLabs/relarena",
          "type": "gh"
        },
        {
          "label": "TabPFN-Rel",
          "url": "https://github.com/PriorLabs/tabpfn-rel",
          "type": "gh"
        }
      ],
      "bibtex": "@article{hayler2026relarena,\n  author  = {Hayler, Adrian and Flöge, Klemens and Arazi, Alan and Ranjan, Rishabh and Leskovec, Jure and Birkel, Felix and Roof, Brendan and Garg, Anurag and Collins, Kristina and Sidhoum, Lydia and Kübler, Jonas and Guo, Siyuan and Key, Oscar and Metzen, Jan Hendrik and Grace, Rylee and Salinas, David and Cahu, Arthur and Bing, Simon and Jäger, Benjamin and Çelik, Tuana and Manium, Mihir and Monteiro, Vitor and Robertson, Jake and Chen, Jerry and Kalfon, Eliott and Pereda, Tomás and Wehrhahn, Lilly and Safaric, Dominik and Schroeder, Tobias and Grab, Georg and Kriuchkova, Diana and Cornu, Clara and Singer, Philipp and Erickson, Nick and Balazadeh, Vahid and Salmon, Marie and Alessi, Simone and Kaya, Kür{\\c{s}}at and Jund, Philipp and Grinsztajn, Léo and LeCun, Yann and Schölkopf, Bernhard and Hulsebos, Madelon and Purucker, Lennart and Gambhir, Sauraj and Hutter, Frank and Hollmann, Noah},\n  title   = {Advancing Open and Reproducible Relational Learning: {RelArena-}$\\alpha$, {TabPFN-Rel} and {RPI}},\n  journal = {arXiv preprint arXiv:2608.16319},\n  year    = {2026}\n}"
    },
    {
      "id": 132,
      "key": "zifeng2024meditab",
      "shortName": "MediTab",
      "title": "MediTab: Scaling Medical Tabular Data Predictors via Data Consolidation, Enrichment, and Refinement",
      "authors": "Zifeng Wang, Chufan Gao, Cao Xiao, Jimeng Sun",
      "firstAuthor": "Zifeng Wang et al.",
      "venue": "IJCAI",
      "year": 2024,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Domain Applications (Healthcare, Science, Finance & Industry)",
      "paperUrl": "https://doi.org/10.24963/ijcai.2024/670",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.24963/ijcai.2024/670",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{zifeng2024meditab,\n  author    = {Zifeng Wang and Chufan Gao and Cao Xiao and Jimeng Sun},\n  title     = {{MediTab}: Scaling Medical Tabular Data Predictors via Data Consolidation, Enrichment, and Refinement},\n  booktitle = {Proceedings of the International Joint Conference on Artificial Intelligence (IJCAI)},\n  year      = {2024}\n}"
    },
    {
      "id": 133,
      "key": "danni2026panmetai",
      "shortName": "PanMETAI",
      "title": "PanMETAI - a high performance tabular foundation model for accurate pancreatic cancer diagnosis via NMR metabolomics",
      "authors": "Dan-Ni Wu, Joey Jen, Erickson Fajiculay, Min-Fen Hsu, Ming-Chu Chang, Jen-Chen Yeh, Karen Sargsyan, Juozas Kupcinskas, Jurgita Skieceviciene, Ruta Steponaitiene, Egidijus Morkunas, Greta Gedgaudiene, Chao-Ping Hsu, Yu-Ting Chang, Chun-Mei Hu",
      "firstAuthor": "Dan-Ni Wu et al.",
      "venue": "Nature",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Domain Applications (Healthcare, Science, Finance & Industry)",
      "paperUrl": "https://doi.org/10.1038/s41467-026-69426-9",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.1038/s41467-026-69426-9",
          "type": "paper"
        }
      ],
      "bibtex": "@article{danni2026panmetai,\n  author    = {Dan-Ni Wu and Joey Jen and Erickson Fajiculay and Min-Fen Hsu and Ming-Chu Chang and Jen-Chen Yeh and Karen Sargsyan and Juozas Kupcinskas and Jurgita Skieceviciene and Ruta Steponaitiene and Egidijus Morkunas and Greta Gedgaudiene and Chao-Ping Hsu and Yu-Ting Chang and Chun-Mei Hu},\n  title     = {{PanMETAI} - a high performance tabular foundation model for accurate pancreatic cancer diagnosis via {NMR} metabolomics},\n  journal = {Nature Communications},\n  year      = {2026}\n}"
    },
    {
      "id": 134,
      "key": "lpezgarca2026tabomics",
      "shortName": "TabOmics",
      "title": "TabOmics: A Small, Open Tabular Foundation Model for Wide Omics Data",
      "authors": "López-García, Andrea, Bote-Curiel, Luis, Gimeno-Blanes, Francisco Javier, Rojo-Álvarez, José Luis, Muñoz-Romero, Sergio",
      "firstAuthor": "Andrea López-García et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Domain Applications (Healthcare, Science, Finance & Industry)",
      "paperUrl": "https://arxiv.org/abs/2611.15329",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2611.15329",
          "type": "paper"
        }
      ],
      "bibtex": "@article{lpezgarca2026tabomics,\n  author  = {López-García, Andrea and Bote-Curiel, Luis and Gimeno-Blanes, Francisco Javier and Rojo-Álvarez, José Luis and Muñoz-Romero, Sergio},\n  title   = {{TabOmics}: A Small, Open Tabular Foundation Model for Wide Omics Data},\n  journal = {arXiv preprint arXiv:2611.15329},\n  year    = {2026}\n}"
    },
    {
      "id": 135,
      "key": "delouee2026healthcare",
      "shortName": "Healthcare TFM Benchmark",
      "title": "A Comparative Framework for Evaluating Foundation Models on Tabular Data: A Case Study in Healthcare",
      "authors": "Delouee, Majid Lotfian, Veld, Sjors G. J. G. In 't, Schut, Martijn C.",
      "firstAuthor": "Majid Lotfian Delouee et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Domain Applications (Healthcare, Science, Finance & Industry)",
      "paperUrl": "https://arxiv.org/abs/2609.22154",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2609.22154",
          "type": "paper"
        }
      ],
      "bibtex": "@article{delouee2026healthcare,\n  author  = {Delouee, Majid Lotfian and Veld, Sjors G. J. G. In 't and Schut, Martijn C.},\n  title   = {A Comparative Framework for Evaluating Foundation Models on Tabular Data: A Case Study in Healthcare},\n  journal = {arXiv preprint arXiv:2609.22154},\n  year    = {2026}\n}"
    },
    {
      "id": 136,
      "key": "lawrence2026clinical",
      "shortName": "Clinical ML vs. TFMs",
      "title": "Established machine learning matches tabular foundation models in clinical predictions",
      "authors": "Lawrence A. Shaktah, Marco Gustav, Tim Lenz, Junhao Liang, Lars Hilgers, Zunamys I. Carrero, Jakob Nikolas Kather",
      "firstAuthor": "Lawrence A. Shaktah et al.",
      "venue": "BMC Medical Informatics.",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Domain Applications (Healthcare, Science, Finance & Industry)",
      "paperUrl": "https://doi.org/10.1186/s12911-026-03654-3",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.1186/s12911-026-03654-3",
          "type": "paper"
        }
      ],
      "bibtex": "@article{lawrence2026clinical,\n  author    = {Lawrence A. Shaktah and Marco Gustav and Tim Lenz and Junhao Liang and Lars Hilgers and Zunamys I. Carrero and Jakob Nikolas Kather},\n  title     = {Established machine learning matches tabular foundation models in clinical predictions},\n  journal = {BMC Medical Informatics and Decision Making},\n  year      = {2026}\n}"
    },
    {
      "id": 137,
      "key": "baesens2026credit",
      "shortName": "Credit Risk TFMs",
      "title": "Tabular Foundation Models for Credit Risk Prediction: A Dedicated Review and Empirical Comparison",
      "authors": "Baesens, Bart, Goethals, Andreas, Lessmann, Stefan, De Vos, Simon, Bravo, Cristián, Martens, David, Medina-Olivares, Victor, Mues, Christophe, Oskarsdóttir, Maria, Broucke, Seppe vanden, Van Gestel, Tony, Verdonck, Tim, Verbeke, Wouter",
      "firstAuthor": "Bart Baesens et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Domain Applications (Healthcare, Science, Finance & Industry)",
      "paperUrl": "https://arxiv.org/abs/2605.18147",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2605.18147",
          "type": "paper"
        }
      ],
      "bibtex": "@article{baesens2026credit,\n  author  = {Baesens, Bart and Goethals, Andreas and Lessmann, Stefan and De Vos, Simon and Bravo, Cristián and Martens, David and Medina-Olivares, Victor and Mues, Christophe and Oskarsdóttir, Maria and Broucke, Seppe vanden and Van Gestel, Tony and Verdonck, Tim and Verbeke, Wouter},\n  title   = {Tabular Foundation Models for Credit Risk Prediction: A Dedicated Review and Empirical Comparison},\n  journal = {arXiv preprint arXiv:2605.18147},\n  year    = {2026}\n}"
    },
    {
      "id": 138,
      "key": "lal2026sap",
      "shortName": "SAP RPT-1 Enterprise Eval",
      "title": "Evaluating SAP RPT-1 for Enterprise Business Process Prediction: In-Context Learning vs. Traditional Machine Learning on Structured SAP Data",
      "authors": "Lal, Amit",
      "firstAuthor": "Amit Lal",
      "venue": "arXiv",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Domain Applications (Healthcare, Science, Finance & Industry)",
      "paperUrl": "https://arxiv.org/abs/2602.19237",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2602.19237",
          "type": "paper"
        }
      ],
      "bibtex": "@article{lal2026sap,\n  author  = {Lal, Amit},\n  title   = {Evaluating {SAP} {RPT-1} for Enterprise Business Process Prediction: {In-Context} Learning vs. Traditional Machine Learning on Structured {SAP} Data},\n  journal = {arXiv preprint arXiv:2602.19237},\n  year    = {2026}\n}"
    },
    {
      "id": 139,
      "key": "polas2026telecom",
      "shortName": "Telecom Churn TFMs",
      "title": "Tabular Foundation Models vs Tuned Gradient Boosting for Telecom Churn: A Profit- and Calibration-Aware Evaluation",
      "authors": "Polas, Ismail Hossain",
      "firstAuthor": "Ismail Hossain Polas",
      "venue": "arXiv",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Domain Applications (Healthcare, Science, Finance & Industry)",
      "paperUrl": "https://arxiv.org/abs/2611.12942",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2611.12942",
          "type": "paper"
        }
      ],
      "bibtex": "@article{polas2026telecom,\n  author  = {Polas, Ismail Hossain},\n  title   = {Tabular Foundation Models vs Tuned Gradient Boosting for Telecom Churn: A Profit- and {Calibration-Aware} Evaluation},\n  journal = {arXiv preprint arXiv:2611.12942},\n  year    = {2026}\n}"
    },
    {
      "id": 140,
      "key": "taiga2025geotechnical",
      "shortName": "Geotechnical TabPFN",
      "title": "Applying a tabular foundation model to geotechnical site characterization",
      "authors": "Taiga Saito, Yu Otake, Stephen Wu",
      "firstAuthor": "Taiga Saito et al.",
      "venue": "Geodata and AI.",
      "year": 2025,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Domain Applications (Healthcare, Science, Finance & Industry)",
      "paperUrl": "https://doi.org/10.1016/j.geoai.2025.100040",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.1016/j.geoai.2025.100040",
          "type": "paper"
        }
      ],
      "bibtex": "@article{taiga2025geotechnical,\n  author    = {Taiga Saito and Yu Otake and Stephen Wu},\n  title     = {Applying a tabular foundation model to geotechnical site characterization},\n  journal = {Geodata and AI},\n  year      = {2025}\n}"
    },
    {
      "id": 141,
      "key": "yinchung2026soil",
      "shortName": "Soil MIR TabPFN",
      "title": "Zero-shot inference with Tabular Prior-data Fitted Network (TabPFN) for soil MIR spectral analysis",
      "authors": "Yin-Chung Huang, José Padarian, Wartini Ng, Budiman Minasny, Alex B. McBratney",
      "firstAuthor": "Yin-Chung Huang et al.",
      "venue": "Geoderma",
      "year": 2026,
      "category": "Task Extensions, Structured Modalities & Applications",
      "categoryNum": "5",
      "subcategory": "Domain Applications (Healthcare, Science, Finance & Industry)",
      "paperUrl": "https://doi.org/10.1016/j.geoderma.2026.117880",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.1016/j.geoderma.2026.117880",
          "type": "paper"
        }
      ],
      "bibtex": "@article{yinchung2026soil,\n  author    = {Yin-Chung Huang and José Padarian and Wartini Ng and Budiman Minasny and Alex B. McBratney},\n  title     = {Zero-shot inference with Tabular Prior-data Fitted Network ({TabPFN}) for soil {MIR} spectral analysis},\n  journal = {Geoderma},\n  year      = {2026}\n}"
    },
    {
      "id": 142,
      "key": "erickson2025tabarena",
      "shortName": "TabArena",
      "title": "TabArena: A Living Benchmark for Machine Learning on Tabular Data",
      "authors": "Nick Erickson, Lennart Purucker, Andrej Tschalzev, David Holzmüller, Prateek Mutalik Desai, David Salinas, Frank Hutter",
      "firstAuthor": "Nick Erickson et al.",
      "venue": "NeurIPS D&B",
      "year": 2025,
      "category": "Evaluation, Benchmarks & Probabilistic Reliability",
      "categoryNum": "6",
      "subcategory": "Benchmarks & Living Leaderboards",
      "paperUrl": "https://proceedings.neurips.cc/paper_files/paper/2025/hash/1697e3fb412da11dc9488249f9e7bbc9-Abstract-Datasets_and_Benchmarks_Track.html",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.neurips.cc/paper_files/paper/2025/hash/1697e3fb412da11dc9488249f9e7bbc9-Abstract-Datasets_and_Benchmarks_Track.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/autogluon/tabarena",
          "type": "gh"
        },
        {
          "label": "Leaderboard",
          "url": "https://huggingface.co/spaces/TabArena/leaderboard",
          "type": "hf"
        }
      ],
      "bibtex": "@inproceedings{erickson2025tabarena,\n  author    = {Nick Erickson and Lennart Purucker and Andrej Tschalzev and David Holzm{\\\"u}ller and Prateek Mutalik Desai and David Salinas and Frank Hutter},\n  title     = {{TabArena}: A Living Benchmark for Machine Learning on Tabular Data},\n  booktitle = {Advances in Neural Information Processing Systems (NeurIPS) Datasets and Benchmarks Track},\n  year      = {2025}\n}"
    },
    {
      "id": 143,
      "key": "purucker2026beyondarena",
      "shortName": "BeyondArena",
      "title": "Beyond IID: How General Are Tabular Foundation Models, Really?",
      "authors": "Lennart Purucker, Andrej Tschalzev, Nick Erickson, Gioia Blayer, David Holzmüller, Alan Arazi, Alexander Pfefferle, Mustafa Tajjar, Ga\\\"el Varoquaux, Frank Hutter",
      "firstAuthor": "Lennart Purucker et al.",
      "venue": "NeurIPS D&B",
      "year": 2026,
      "category": "Evaluation, Benchmarks & Probabilistic Reliability",
      "categoryNum": "6",
      "subcategory": "Benchmarks & Living Leaderboards",
      "paperUrl": "https://neurips.cc/virtual/2026/poster/139490",
      "hasGithub": true,
      "hasHF": true,
      "links": [
        {
          "label": "Paper",
          "url": "https://neurips.cc/virtual/2026/poster/139490",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/TabArena/data-foundry",
          "type": "gh"
        },
        {
          "label": "HF",
          "url": "https://huggingface.co/datasets/TabArena/BeyondArena",
          "type": "hf"
        }
      ],
      "bibtex": "@inproceedings{purucker2026beyondarena,\n  author    = {Lennart Purucker and Andrej Tschalzev and Nick Erickson and Gioia Blayer and David Holzm{\\\"u}ller and Alan Arazi and Alexander Pfefferle and Mustafa Tajjar and Ga{\\\"e}l Varoquaux and Frank Hutter},\n  title     = {Beyond {IID}: How General Are Tabular Foundation Models, Really?},\n  booktitle = {Advances in Neural Information Processing Systems (NeurIPS) Evaluations and Datasets Track},\n  year      = {2026}\n}"
    },
    {
      "id": 144,
      "key": "liu2025talent",
      "shortName": "TALENT",
      "title": "TALENT: A Tabular Analytics and Learning Toolbox",
      "authors": "Liu, Si-Yang, Cai, Hao-Run, Zhou, Qi-Le, Ye, Han-Jia",
      "firstAuthor": "Si-Yang Liu et al.",
      "venue": "JMLR",
      "year": 2025,
      "category": "Evaluation, Benchmarks & Probabilistic Reliability",
      "categoryNum": "6",
      "subcategory": "Benchmarks & Living Leaderboards",
      "paperUrl": "https://www.jmlr.org/papers/v26/25-0512.html",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://www.jmlr.org/papers/v26/25-0512.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/LAMDA-Tabular/TALENT",
          "type": "gh"
        }
      ],
      "bibtex": "@article{liu2025talent,\n  author    = {Liu, Si-Yang and Cai, Hao-Run and Zhou, Qi-Le and Ye, Han-Jia},\n  title     = {{TALENT}: A Tabular Analytics and Learning Toolbox},\n  journal = {Journal of Machine Learning Research},\n  volume    = {26},\n  number    = {226},\n  pages     = {1--16},\n  year      = {2025}\n}"
    },
    {
      "id": 145,
      "key": "rubachev2025tabred",
      "shortName": "TabReD",
      "title": "TabReD: Analyzing Pitfalls and Filling the Gaps in Tabular Deep Learning Benchmarks",
      "authors": "Rubachev, Ivan, Kartashev, Nikolay, Gorishniy, Yury, Babenko, Artem",
      "firstAuthor": "Ivan Rubachev et al.",
      "venue": "ICLR",
      "year": 2025,
      "category": "Evaluation, Benchmarks & Probabilistic Reliability",
      "categoryNum": "6",
      "subcategory": "Benchmarks & Living Leaderboards",
      "paperUrl": "https://proceedings.iclr.cc/paper_files/paper/2025/hash/571799482291411607c54984153190b0-Abstract-Conference.html",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.iclr.cc/paper_files/paper/2025/hash/571799482291411607c54984153190b0-Abstract-Conference.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/yandex-research/tabred",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{rubachev2025tabred,\n  author    = {Rubachev, Ivan and Kartashev, Nikolay and Gorishniy, Yury and Babenko, Artem},\n  title     = {{TabReD}: Analyzing Pitfalls and Filling the Gaps in Tabular Deep Learning Benchmarks},\n  booktitle = {International Conference on Learning Representations (ICLR)},\n  year      = {2025}\n}"
    },
    {
      "id": 146,
      "key": "landsgesell2026scoringbench",
      "shortName": "ScoringBench",
      "title": "ScoringBench: A Benchmark for Evaluating Tabular Foundation Models with Proper Scoring Rules",
      "authors": "Landsgesell, Jonas, Knoll, Pascal, Wenzel, Tizian",
      "firstAuthor": "Jonas Landsgesell et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Evaluation, Benchmarks & Probabilistic Reliability",
      "categoryNum": "6",
      "subcategory": "Benchmarks & Living Leaderboards",
      "paperUrl": "https://arxiv.org/abs/2603.29928",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2603.29928",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/jonaslandsgesell/ScoringBench",
          "type": "gh"
        }
      ],
      "bibtex": "@article{landsgesell2026scoringbench,\n  author  = {Landsgesell, Jonas and Knoll, Pascal and Wenzel, Tizian},\n  title   = {{ScoringBench}: A Benchmark for Evaluating Tabular Foundation Models with Proper Scoring Rules},\n  journal = {arXiv preprint arXiv:2603.29928},\n  year    = {2026}\n}"
    },
    {
      "id": 147,
      "key": "zhao2026tabrelibench",
      "shortName": "TabReliBench",
      "title": "TabReliBench: Evaluating Tabular Foundation Models Beyond Predictive Accuracy",
      "authors": "Tianqi Zhao, Jia Guo, Yan Shuo Tan, Qiong Zhang",
      "firstAuthor": "Tianqi Zhao et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Evaluation, Benchmarks & Probabilistic Reliability",
      "categoryNum": "6",
      "subcategory": "Benchmarks & Living Leaderboards",
      "paperUrl": "https://arxiv.org/abs/2610.13654",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2610.13654",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/Tianqi-Zhao/TabReliBench",
          "type": "gh"
        }
      ],
      "bibtex": "@article{zhao2026tabrelibench,\n  author  = {Tianqi Zhao and Jia Guo and Yan Shuo Tan and Qiong Zhang},\n  title   = {{TabReliBench}: Evaluating Tabular Foundation Models Beyond Predictive Accuracy},\n  journal = {arXiv preprint arXiv:2610.13654},\n  year    = {2026}\n}"
    },
    {
      "id": 148,
      "key": "robinson2024relbench",
      "shortName": "RelBench",
      "title": "RelBench: A Benchmark for Deep Learning on Relational Databases",
      "authors": "Joshua Robinson, Rishabh Ranjan, Weihua Hu, Kexin Huang, Jiaqi Han, Alejandro Dobles, Matthias Fey, Jan Lenssen, Yiwen Yuan, Zecheng Zhang, Xinwei He, Jure Leskovec",
      "firstAuthor": "Joshua Robinson et al.",
      "venue": "NeurIPS D&B",
      "year": 2024,
      "category": "Evaluation, Benchmarks & Probabilistic Reliability",
      "categoryNum": "6",
      "subcategory": "Benchmarks & Living Leaderboards",
      "paperUrl": "https://doi.org/10.52202/079017-0672",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.52202/079017-0672",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/snap-stanford/relbench",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{robinson2024relbench,\n  author    = {Joshua Robinson and Rishabh Ranjan and Weihua Hu and Kexin Huang and Jiaqi Han and Alejandro Dobles and Matthias Fey and Jan Lenssen and Yiwen Yuan and Zecheng Zhang and Xinwei He and Jure Leskovec},\n  title     = {{RelBench}: A Benchmark for Deep Learning on Relational Databases},\n  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},\n  year      = {2024}\n}"
    },
    {
      "id": 149,
      "key": "aksu2024gifteval",
      "shortName": "GIFT-Eval",
      "title": "GIFT-Eval: A Benchmark For General Time Series Forecasting Model Evaluation",
      "authors": "Aksu, Taha, Woo, Gerald, Liu, Juncheng, Liu, Xu, Liu, Chenghao, Savarese, Silvio, Xiong, Caiming, Sahoo, Doyen",
      "firstAuthor": "Taha Aksu et al.",
      "venue": "arXiv",
      "year": 2024,
      "category": "Evaluation, Benchmarks & Probabilistic Reliability",
      "categoryNum": "6",
      "subcategory": "Benchmarks & Living Leaderboards",
      "paperUrl": "https://arxiv.org/abs/2410.10393",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2410.10393",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/SalesforceAIResearch/gift-eval",
          "type": "gh"
        }
      ],
      "bibtex": "@article{aksu2024gifteval,\n  author  = {Aksu, Taha and Woo, Gerald and Liu, Juncheng and Liu, Xu and Liu, Chenghao and Savarese, Silvio and Xiong, Caiming and Sahoo, Doyen},\n  title   = {{GIFT-Eval}: A Benchmark For General Time Series Forecasting Model Evaluation},\n  journal = {arXiv preprint arXiv:2410.10393},\n  year    = {2024}\n}"
    },
    {
      "id": 150,
      "key": "shchur2026fevbench",
      "shortName": "fev-bench",
      "title": "fev-bench: A Realistic Benchmark for Time Series Forecasting",
      "authors": "Shchur, Oleksandr, Ansari, Abdul Fatir, Turkmen, Caner, Stella, Lorenzo, Erickson, Nick, Guerron, Pablo, Bohlke-Schneider, Michael, Wang, Yuyang",
      "firstAuthor": "Oleksandr Shchur et al.",
      "venue": "NeurIPS",
      "year": 2026,
      "category": "Evaluation, Benchmarks & Probabilistic Reliability",
      "categoryNum": "6",
      "subcategory": "Benchmarks & Living Leaderboards",
      "paperUrl": "https://neurips.cc/virtual/2026/poster/139547",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://neurips.cc/virtual/2026/poster/139547",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/autogluon/fev",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{shchur2026fevbench,\n  author    = {Shchur, Oleksandr and Ansari, Abdul Fatir and Turkmen, Caner and Stella, Lorenzo and Erickson, Nick and Guerron, Pablo and Bohlke-Schneider, Michael and Wang, Yuyang},\n  title     = {fev-bench: A Realistic Benchmark for Time Series Forecasting},\n  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},\n  year      = {2026}\n}"
    },
    {
      "id": 151,
      "key": "grinsztajn2022grinsztajn",
      "shortName": "Tree vs. DL Benchmark",
      "title": "Why do tree-based models still outperform deep learning on tabular data?",
      "authors": "Grinsztajn, Léo, Oyallon, Edouard, Varoquaux, Gaël",
      "firstAuthor": "Léo Grinsztajn et al.",
      "venue": "NeurIPS D&B",
      "year": 2022,
      "category": "Evaluation, Benchmarks & Probabilistic Reliability",
      "categoryNum": "6",
      "subcategory": "Benchmarks & Living Leaderboards",
      "paperUrl": "https://proceedings.neurips.cc/paper_files/paper/2022/hash/0378c7692da36807bdec87ab043cdadc-Abstract-Datasets_and_Benchmarks.html",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.neurips.cc/paper_files/paper/2022/hash/0378c7692da36807bdec87ab043cdadc-Abstract-Datasets_and_Benchmarks.html",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{grinsztajn2022grinsztajn,\n  author    = {Grinsztajn, Léo and Oyallon, Edouard and Varoquaux, Gaël},\n  title     = {Why do tree-based models still outperform deep learning on tabular data?},\n  booktitle = {Advances in Neural Information Processing Systems (NeurIPS) Datasets and Benchmarks Track},\n  year      = {2022}\n}"
    },
    {
      "id": 152,
      "key": "duncan2023mcelfresh",
      "shortName": "When Do NNs Outperform GBDTs?",
      "title": "When Do Neural Nets Outperform Boosted Trees on Tabular Data?",
      "authors": "Duncan McElfresh, Sujay Khandagale, Jonathan Valverde, Vishak Prasad C, Ganesh Ramakrishnan, Micah Goldblum, Colin White",
      "firstAuthor": "Duncan McElfresh et al.",
      "venue": "NeurIPS",
      "year": 2023,
      "category": "Evaluation, Benchmarks & Probabilistic Reliability",
      "categoryNum": "6",
      "subcategory": "Benchmarks & Living Leaderboards",
      "paperUrl": "https://doi.org/10.52202/075280-3337",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.52202/075280-3337",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{duncan2023mcelfresh,\n  author    = {Duncan McElfresh and Sujay Khandagale and Jonathan Valverde and Vishak Prasad C and Ganesh Ramakrishnan and Micah Goldblum and Colin White},\n  title     = {When Do Neural Nets Outperform Boosted Trees on Tabular Data?},\n  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},\n  year      = {2023}\n}"
    },
    {
      "id": 153,
      "key": "gorla2026illusion",
      "shortName": "Illusion of Generalization",
      "title": "The Illusion of Generalization in Tabular Language Models",
      "authors": "Gorla, Aditya, Puduppully, Ratish",
      "firstAuthor": "Aditya Gorla et al.",
      "venue": "ICML",
      "year": 2026,
      "category": "Evaluation, Benchmarks & Probabilistic Reliability",
      "categoryNum": "6",
      "subcategory": "Empirical Analyses, Scaling & Contamination Audits",
      "paperUrl": "https://proceedings.mlr.press/v306/gorla26a.html",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v306/gorla26a.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/ratishsp/tlm-illusion",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{gorla2026illusion,\n  author    = {Gorla, Aditya and Puduppully, Ratish},\n  title     = {The Illusion of Generalization in Tabular Language Models},\n  booktitle = {Proceedings of the 43rd International Conference on Machine Learning (ICML)},\n  volume    = {306},\n  pages     = {36369--36396},\n  year      = {2026}\n}"
    },
    {
      "id": 154,
      "key": "zhang2025one",
      "shortName": "TabPFN: One Model to Rule Them All?",
      "title": "TabPFN: One Model to Rule Them All?",
      "authors": "Zhang, Qiong, Tan, Yan Shuo, Tian, Qinglong, Li, Pengfei",
      "firstAuthor": "Qiong Zhang et al.",
      "venue": "arXiv",
      "year": 2025,
      "category": "Evaluation, Benchmarks & Probabilistic Reliability",
      "categoryNum": "6",
      "subcategory": "Empirical Analyses, Scaling & Contamination Audits",
      "paperUrl": "https://arxiv.org/abs/2505.20003",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2505.20003",
          "type": "paper"
        }
      ],
      "bibtex": "@article{zhang2025one,\n  author  = {Zhang, Qiong and Tan, Yan Shuo and Tian, Qinglong and Li, Pengfei},\n  title   = {{TabPFN}: One Model to Rule Them All?},\n  journal = {arXiv preprint arXiv:2505.20003},\n  year    = {2025}\n}"
    },
    {
      "id": 155,
      "key": "schambach2026attention",
      "shortName": "Attention Benchmarking",
      "title": "Benchmarking Attention for Tabular Foundation Models",
      "authors": "Schambach, Maximilian, Biehl, Clemens, Thelin, Sam",
      "firstAuthor": "Maximilian Schambach et al.",
      "venue": "NeurIPS",
      "year": 2026,
      "category": "Evaluation, Benchmarks & Probabilistic Reliability",
      "categoryNum": "6",
      "subcategory": "Empirical Analyses, Scaling & Contamination Audits",
      "paperUrl": "https://neurips.cc/virtual/2026/poster/139839",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://neurips.cc/virtual/2026/poster/139839",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{schambach2026attention,\n  author    = {Schambach, Maximilian and Biehl, Clemens and Thelin, Sam},\n  title     = {Benchmarking Attention for Tabular Foundation Models},\n  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},\n  year      = {2026}\n}"
    },
    {
      "id": 156,
      "key": "loza2026ood",
      "shortName": "OOD Evaluation of TFMs",
      "title": "Empirical Evaluation of Out-Of-Distribution Performance of Tabular Foundation Models",
      "authors": "Loza, Malena, Chushig-Muzo, David, Milara, Eva, Bote-Curiel, Luis, Estrada-Petrocelli, Luis, Grijalva, Felipe",
      "firstAuthor": "Malena Loza et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Evaluation, Benchmarks & Probabilistic Reliability",
      "categoryNum": "6",
      "subcategory": "Empirical Analyses, Scaling & Contamination Audits",
      "paperUrl": "https://arxiv.org/abs/2607.26000",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2607.26000",
          "type": "paper"
        }
      ],
      "bibtex": "@article{loza2026ood,\n  author  = {Loza, Malena and Chushig-Muzo, David and Milara, Eva and Bote-Curiel, Luis and Estrada-Petrocelli, Luis and Grijalva, Felipe},\n  title   = {Empirical Evaluation of {Out-Of-Distribution} Performance of Tabular Foundation Models},\n  journal = {arXiv preprint arXiv:2607.26000},\n  year    = {2026}\n}"
    },
    {
      "id": 157,
      "key": "siyu2026where",
      "shortName": "Asymmetric Missingness",
      "title": "Where Missingness Occurs Matters: Context-Query Asymmetry in Tabular Foundation Models",
      "authors": "Siyu Cai",
      "firstAuthor": "Siyu Cai",
      "venue": "SSRN",
      "year": 2026,
      "category": "Evaluation, Benchmarks & Probabilistic Reliability",
      "categoryNum": "6",
      "subcategory": "Empirical Analyses, Scaling & Contamination Audits",
      "paperUrl": "https://doi.org/10.2139/ssrn.7545720",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.2139/ssrn.7545720",
          "type": "paper"
        }
      ],
      "bibtex": "@article{siyu2026where,\n  author  = {Siyu Cai},\n  title   = {Where Missingness Occurs Matters: {Context-Query} Asymmetry in Tabular Foundation Models},\n  journal = {SSRN Electronic Journal},\n  year    = {2026}\n}"
    },
    {
      "id": 158,
      "key": "liu2026repeated",
      "shortName": "Repeated Measurements",
      "title": "When Repeated Measurements Hurt Tabular Foundation Models",
      "authors": "Liu, Yixiang, Deng, Ruizhe, Chakraborty, Bibhas, Zhang, Qiong, Tan, Yan Shuo",
      "firstAuthor": "Yixiang Liu et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Evaluation, Benchmarks & Probabilistic Reliability",
      "categoryNum": "6",
      "subcategory": "Empirical Analyses, Scaling & Contamination Audits",
      "paperUrl": "https://arxiv.org/abs/2610.16801",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2610.16801",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/drizmiz/PFN-Repeated-Measurement-Supp",
          "type": "gh"
        }
      ],
      "bibtex": "@article{liu2026repeated,\n  author  = {Liu, Yixiang and Deng, Ruizhe and Chakraborty, Bibhas and Zhang, Qiong and Tan, Yan Shuo},\n  title   = {When Repeated Measurements Hurt Tabular Foundation Models},\n  journal = {arXiv preprint arXiv:2610.16801},\n  year    = {2026}\n}"
    },
    {
      "id": 159,
      "key": "gneiting2007strictly",
      "shortName": "Proper Scoring Rules",
      "title": "Strictly Proper Scoring Rules, Prediction, and Estimation",
      "authors": "Tilmann Gneiting, Adrian E. Raftery",
      "firstAuthor": "Tilmann Gneiting et al.",
      "venue": "JASA",
      "year": 2007,
      "category": "Evaluation, Benchmarks & Probabilistic Reliability",
      "categoryNum": "6",
      "subcategory": "Calibration, Uncertainty & Conformal Prediction",
      "paperUrl": "https://doi.org/10.1198/016214506000001437",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.1198/016214506000001437",
          "type": "paper"
        }
      ],
      "bibtex": "@article{gneiting2007strictly,\n  author  = {Tilmann Gneiting and Adrian E. Raftery},\n  title   = {Strictly Proper Scoring Rules, Prediction, and Estimation},\n  journal = {Journal of the American Statistical Association},\n  volume  = {102},\n  number  = {477},\n  pages   = {359--378},\n  year    = {2007}\n}"
    },
    {
      "id": 160,
      "key": "ebrahim2026calibration",
      "shortName": "Clinical Calibration Audit",
      "title": "Tabular foundation models are not a shortcut to calibrated clinical risk prediction: a pre-registered simulation against the true risk",
      "authors": "Ebrahim, Ebrahim Khaled",
      "firstAuthor": "Ebrahim Khaled Ebrahim",
      "venue": "arXiv",
      "year": 2026,
      "category": "Evaluation, Benchmarks & Probabilistic Reliability",
      "categoryNum": "6",
      "subcategory": "Calibration, Uncertainty & Conformal Prediction",
      "paperUrl": "https://arxiv.org/abs/2610.39065",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2610.39065",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/ebrahimkhaled/tfm-calibration-reproducibility",
          "type": "gh"
        }
      ],
      "bibtex": "@article{ebrahim2026calibration,\n  author  = {Ebrahim, Ebrahim Khaled},\n  title   = {Tabular foundation models are not a shortcut to calibrated clinical risk prediction: a pre-registered simulation against the true risk},\n  journal = {arXiv preprint arXiv:2610.39065},\n  year    = {2026}\n}"
    },
    {
      "id": 161,
      "key": "jos2026uncertainty",
      "shortName": "Uncertainty Benchmarking",
      "title": "High Performance, Low Reliability: Uncertainty Benchmarking for Tabular Foundation Models",
      "authors": "José Lucas De Melo Costa, Fabrice Popineau, Arpad Rimmel, Bich-Liên Doan",
      "firstAuthor": "José Lucas De Melo Costa et al.",
      "venue": "European Symposium on Ar.",
      "year": 2026,
      "category": "Evaluation, Benchmarks & Probabilistic Reliability",
      "categoryNum": "6",
      "subcategory": "Calibration, Uncertainty & Conformal Prediction",
      "paperUrl": "https://doi.org/10.14428/esann/2026.es2026-261",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.14428/esann/2026.es2026-261",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{jos2026uncertainty,\n  author    = {José Lucas De Melo Costa and Fabrice Popineau and Arpad Rimmel and Bich-Liên Doan},\n  title     = {High Performance, Low Reliability: Uncertainty Benchmarking for Tabular Foundation Models},\n  booktitle = {European Symposium on Artificial Neural Networks, Computational Intelligence and Machine Learning (ESANN)},\n  year      = {2026}\n}"
    },
    {
      "id": 162,
      "key": "izbicki2026density",
      "shortName": "Conditional Density Eval",
      "title": "Benchmarking Tabular Foundation Models for Conditional Density Estimation in Regression",
      "authors": "Izbicki, Rafael, Rodrigues, Pedro L. C.",
      "firstAuthor": "Rafael Izbicki et al.",
      "venue": "TMLR",
      "year": 2026,
      "category": "Evaluation, Benchmarks & Probabilistic Reliability",
      "categoryNum": "6",
      "subcategory": "Calibration, Uncertainty & Conformal Prediction",
      "paperUrl": "https://openreview.net/forum?id=KWsWHpp5Do",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://openreview.net/forum?id=KWsWHpp5Do",
          "type": "paper"
        }
      ],
      "bibtex": "@article{izbicki2026density,\n  author    = {Izbicki, Rafael and Rodrigues, Pedro L. C.},\n  title     = {Benchmarking Tabular Foundation Models for Conditional Density Estimation in Regression},\n  journal = {Transactions on Machine Learning Research},\n  year      = {2026}\n}"
    },
    {
      "id": 163,
      "key": "shi2026tabcuq",
      "shortName": "TabCUQ",
      "title": "TabCUQ: Context-Uncertainty Quantification for Tabular Foundation Models",
      "authors": "Shi, Yuebei, Liu, Molei, Guo, Zijian",
      "firstAuthor": "Yuebei Shi et al.",
      "venue": "arXiv",
      "year": 2026,
      "category": "Evaluation, Benchmarks & Probabilistic Reliability",
      "categoryNum": "6",
      "subcategory": "Calibration, Uncertainty & Conformal Prediction",
      "paperUrl": "https://arxiv.org/abs/2610.39558",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2610.39558",
          "type": "paper"
        }
      ],
      "bibtex": "@article{shi2026tabcuq,\n  author  = {Shi, Yuebei and Liu, Molei and Guo, Zijian},\n  title   = {{TabCUQ}: {Context-Uncertainty} Quantification for Tabular Foundation Models},\n  journal = {arXiv preprint arXiv:2610.39558},\n  year    = {2026}\n}"
    },
    {
      "id": 164,
      "key": "borisov2024deep",
      "shortName": "Borisov et al.",
      "title": "Deep Neural Networks and Tabular Data: A Survey",
      "authors": "Vadim Borisov, Tobias Leemann, Kathrin Se\\ssler, Johannes Haug, Martin Pawelczyk, Gjergji Kasneci",
      "firstAuthor": "Vadim Borisov et al.",
      "venue": "IEEE TNNLS",
      "year": 2024,
      "category": "Related Surveys & Classic Tabular Baselines",
      "categoryNum": "7",
      "subcategory": "Related Surveys & Methodology",
      "paperUrl": "https://ieeexplore.ieee.org/document/9998482",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://ieeexplore.ieee.org/document/9998482",
          "type": "paper"
        }
      ],
      "bibtex": "@article{borisov2024deep,\n  author  = {Vadim Borisov and Tobias Leemann and Kathrin Se{\\ss}ler and Johannes Haug and Martin Pawelczyk and Gjergji Kasneci},\n  title   = {Deep Neural Networks and Tabular Data: A Survey},\n  journal = {IEEE Transactions on Neural Networks and Learning Systems},\n  volume  = {35},\n  number  = {6},\n  pages   = {7499--7519},\n  year    = {2024}\n}"
    },
    {
      "id": 165,
      "key": "ren2025deeptabular",
      "shortName": "Deep Tabular Learning Survey",
      "title": "Deep Learning within Tabular Data: Foundations, Challenges, Advances and Future Directions",
      "authors": "Ren, Weijieying, Zhao, Tianxiang, Huang, Yuqing, Honavar, Vasant",
      "firstAuthor": "Weijieying Ren et al.",
      "venue": "arXiv",
      "year": 2025,
      "category": "Related Surveys & Classic Tabular Baselines",
      "categoryNum": "7",
      "subcategory": "Related Surveys & Methodology",
      "paperUrl": "https://arxiv.org/abs/2501.03540",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2501.03540",
          "type": "paper"
        }
      ],
      "bibtex": "@article{ren2025deeptabular,\n  author  = {Ren, Weijieying and Zhao, Tianxiang and Huang, Yuqing and Honavar, Vasant},\n  title   = {Deep Learning within Tabular Data: Foundations, Challenges, Advances and Future Directions},\n  journal = {arXiv preprint arXiv:2501.03540},\n  year    = {2025}\n}"
    },
    {
      "id": 166,
      "key": "wu2025tabularllm",
      "shortName": "Tabular LLM Survey",
      "title": "Tabular Data Understanding with LLMs: A Survey of Recent Advances and Challenges",
      "authors": "Wu, Xiaofeng, Ritter, Alan, Xu, Wei",
      "firstAuthor": "Xiaofeng Wu et al.",
      "venue": "arXiv",
      "year": 2025,
      "category": "Related Surveys & Classic Tabular Baselines",
      "categoryNum": "7",
      "subcategory": "Related Surveys & Methodology",
      "paperUrl": "https://arxiv.org/abs/2508.00217",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2508.00217",
          "type": "paper"
        }
      ],
      "bibtex": "@article{wu2025tabularllm,\n  author  = {Wu, Xiaofeng and Ritter, Alan and Xu, Wei},\n  title   = {Tabular Data Understanding with {LLMs}: A Survey of Recent Advances and Challenges},\n  journal = {arXiv preprint arXiv:2508.00217},\n  year    = {2025}\n}"
    },
    {
      "id": 167,
      "key": "jiang2026tabularrepresentation",
      "shortName": "Tabular Representation Survey",
      "title": "Representation Learning for Tabular Data: A Comprehensive Survey",
      "authors": "Jun-Peng Jiang, Si-Yang Liu, Hao-Run Cai, Qi-Le Zhou, Han-Jia Ye",
      "firstAuthor": "Jun-Peng Jiang et al.",
      "venue": "IEEE TNNLS",
      "year": 2026,
      "category": "Related Surveys & Classic Tabular Baselines",
      "categoryNum": "7",
      "subcategory": "Related Surveys & Methodology",
      "paperUrl": "https://doi.org/10.1109/tpami.2026.3657217",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.1109/tpami.2026.3657217",
          "type": "paper"
        }
      ],
      "bibtex": "@article{jiang2026tabularrepresentation,\n  author    = {Jun-Peng Jiang and Si-Yang Liu and Hao-Run Cai and Qi-Le Zhou and Han-Jia Ye},\n  title     = {Representation Learning for Tabular Data: A Comprehensive Survey},\n  journal = {IEEE Transactions on Pattern Analysis and Machine Intelligence},\n  volume    = {48},\n  number    = {6},\n  pages     = {6488--6508},\n  year      = {2026}\n}"
    },
    {
      "id": 168,
      "key": "manero2026tabularsurvey",
      "shortName": "TFM Architectures Survey",
      "title": "Tabular foundation models: A survey of architectures, pretraining strategies, benchmarks, and open challenges",
      "authors": "Jaume Manero, Darshana Upadhyay, Srinivas Sampalli",
      "firstAuthor": "Jaume Manero et al.",
      "venue": "Machine Learning with Ap.",
      "year": 2026,
      "category": "Related Surveys & Classic Tabular Baselines",
      "categoryNum": "7",
      "subcategory": "Related Surveys & Methodology",
      "paperUrl": "https://doi.org/10.1016/j.mlwa.2026.101054",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.1016/j.mlwa.2026.101054",
          "type": "paper"
        }
      ],
      "bibtex": "@article{manero2026tabularsurvey,\n  author    = {Jaume Manero and Darshana Upadhyay and Srinivas Sampalli},\n  title     = {Tabular foundation models: A survey of architectures, pretraining strategies, benchmarks, and open challenges},\n  journal = {Machine Learning with Applications},\n  volume    = {26},\n  pages     = {101054},\n  year      = {2026}\n}"
    },
    {
      "id": 169,
      "key": "alatawi2026regimes",
      "shortName": "Regime-Stratified Review",
      "title": "Tabular Foundation Models Versus Established Tabular Learners: A Regime-Stratified Critical Review",
      "authors": "Huda Ali Alatawi",
      "firstAuthor": "Huda Ali Alatawi",
      "venue": "Electronics",
      "year": 2026,
      "category": "Related Surveys & Classic Tabular Baselines",
      "categoryNum": "7",
      "subcategory": "Related Surveys & Methodology",
      "paperUrl": "https://doi.org/10.3390/electronics15215156",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.3390/electronics15215156",
          "type": "paper"
        }
      ],
      "bibtex": "@article{alatawi2026regimes,\n  author    = {Huda Ali Alatawi},\n  title     = {Tabular Foundation Models Versus Established Tabular Learners: A {Regime-Stratified} Critical Review},\n  journal = {Electronics},\n  volume    = {15},\n  number    = {21},\n  pages     = {5156},\n  year      = {2026}\n}"
    },
    {
      "id": 170,
      "key": "archetti2026systematic",
      "shortName": "Systematic TFM Survey",
      "title": "Tabular Foundation Models: A Systematic Survey",
      "authors": "Alberto Archetti, Marina Mastroleo, Mattia Sabella, Cinzia Cappiello, Matteo Matteucci",
      "firstAuthor": "Alberto Archetti et al.",
      "venue": "SSRN",
      "year": 2026,
      "category": "Related Surveys & Classic Tabular Baselines",
      "categoryNum": "7",
      "subcategory": "Related Surveys & Methodology",
      "paperUrl": "https://doi.org/10.2139/ssrn.7531718",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.2139/ssrn.7531718",
          "type": "paper"
        }
      ],
      "bibtex": "@article{archetti2026systematic,\n  author  = {Alberto Archetti and Marina Mastroleo and Mattia Sabella and Cinzia Cappiello and Matteo Matteucci},\n  title   = {Tabular Foundation Models: A Systematic Survey},\n  journal = {SSRN Electronic Journal},\n  year    = {2026}\n}"
    },
    {
      "id": 171,
      "key": "cai2026universal",
      "shortName": "FMSD Survey",
      "title": "From Universal Prediction to Universal Workflows: A Survey of Foundation Models for Tabular and Time Series Data",
      "authors": "Hao-Run Cai, Jun-Peng Jiang, Si-Yang Liu, Han-Jia Ye",
      "firstAuthor": "Hao-Run Cai et al.",
      "venue": "Frontiers of Computer Sc.",
      "year": 2026,
      "category": "Related Surveys & Classic Tabular Baselines",
      "categoryNum": "7",
      "subcategory": "Related Surveys & Methodology",
      "paperUrl": "https://journal.hep.com.cn/fcs/EN/10.1007/s11704-026-61367-2",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://journal.hep.com.cn/fcs/EN/10.1007/s11704-026-61367-2",
          "type": "paper"
        }
      ],
      "bibtex": "@article{cai2026universal,\n  author    = {Hao-Run Cai and Jun-Peng Jiang and Si-Yang Liu and Han-Jia Ye},\n  title     = {From Universal Prediction to Universal Workflows: A Survey of Foundation Models for Tabular and Time Series Data},\n  journal = {Frontiers of Computer Science},\n  year      = {2026}\n}"
    },
    {
      "id": 172,
      "key": "kurashkin2026currentgeneration",
      "shortName": "Current Generation TFM Review",
      "title": "The Current Generation of Tabular Foundation Models: A Critical Review",
      "authors": "Sergei O. Kurashkin, Vadim S. Tynchenko, Aleksei S. Borodulin, Vladimir A. Nelyub, Nikolay O. Kalutsky, Tee Connie",
      "firstAuthor": "Sergei O. Kurashkin et al.",
      "venue": "Machine Learning and Kno.",
      "year": 2026,
      "category": "Related Surveys & Classic Tabular Baselines",
      "categoryNum": "7",
      "subcategory": "Related Surveys & Methodology",
      "paperUrl": "https://www.mdpi.com/2504-4990/8/8/244",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://www.mdpi.com/2504-4990/8/8/244",
          "type": "paper"
        }
      ],
      "bibtex": "@article{kurashkin2026currentgeneration,\n  author    = {Sergei O. Kurashkin and Vadim S. Tynchenko and Aleksei S. Borodulin and Vladimir A. Nelyub and Nikolay O. Kalutsky and Tee Connie},\n  title     = {The Current Generation of Tabular Foundation Models: A Critical Review},\n  journal = {Machine Learning and Knowledge Extraction},\n  volume    = {8},\n  number    = {8},\n  pages     = {244},\n  year      = {2026}\n}"
    },
    {
      "id": 173,
      "key": "sun2026structuredsurvey",
      "shortName": "Structured-Data FM Survey",
      "title": "A Survey on Foundation Models for Structured Data: Tabular, Time Series, and Graphs",
      "authors": "Qingyun Sun, Haonan Yuan, Huang, Yi, Ziwei Zhang, Xingcheng Fu, Ruijie Wang, Haoyi Zhou, Wu, Jia, Jianxin Li, Yu, Philip S",
      "firstAuthor": "Qingyun Sun et al.",
      "venue": "IEEE TNNLS",
      "year": 2026,
      "category": "Related Surveys & Classic Tabular Baselines",
      "categoryNum": "7",
      "subcategory": "Related Surveys & Methodology",
      "paperUrl": "https://doi.org/10.1109/tkde.2026.3717198",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.1109/tkde.2026.3717198",
          "type": "paper"
        }
      ],
      "bibtex": "@article{sun2026structuredsurvey,\n  author    = {Qingyun Sun and Haonan Yuan and Huang, Yi and Ziwei Zhang and Xingcheng Fu and Ruijie Wang and Haoyi Zhou and Wu, Jia and Jianxin Li and Yu, Philip S},\n  title     = {A Survey on Foundation Models for Structured Data: Tabular, Time Series, and Graphs},\n  journal = {IEEE Transactions on Knowledge and Data Engineering},\n  volume    = {38},\n  number    = {10},\n  pages     = {6302--6320},\n  year      = {2026}\n}"
    },
    {
      "id": 174,
      "key": "tricco2018prismascr",
      "shortName": "PRISMA-ScR",
      "title": "PRISMA Extension for Scoping Reviews (PRISMA-ScR): Checklist and Explanation",
      "authors": "Andrea C. Tricco, Erin Lillie, Wasifa Zarin, Kelly K. O'Brien, Heather Colquhoun, Danielle Levac, David Moher, Micah D. J. Peters, Tanya Horsley, Laura Weeks, others",
      "firstAuthor": "Andrea C. Tricco et al.",
      "venue": "Annals of Internal Medic.",
      "year": 2018,
      "category": "Related Surveys & Classic Tabular Baselines",
      "categoryNum": "7",
      "subcategory": "Related Surveys & Methodology",
      "paperUrl": "https://doi.org/10.7326/M18-0850",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.7326/M18-0850",
          "type": "paper"
        }
      ],
      "bibtex": "@article{tricco2018prismascr,\n  author  = {Andrea C. Tricco and Erin Lillie and Wasifa Zarin and Kelly K. O'Brien and Heather Colquhoun and Danielle Levac and David Moher and Micah D. J. Peters and Tanya Horsley and Laura Weeks and others},\n  title   = {{PRISMA} Extension for Scoping Reviews ({PRISMA-ScR}): Checklist and Explanation},\n  journal = {Annals of Internal Medicine},\n  volume  = {169},\n  number  = {7},\n  pages   = {467--473},\n  year    = {2018}\n}"
    },
    {
      "id": 175,
      "key": "chen2016xgboost",
      "shortName": "XGBoost",
      "title": "XGBoost: A Scalable Tree Boosting System",
      "authors": "Chen, Tianqi, Guestrin, Carlos",
      "firstAuthor": "Tianqi Chen et al.",
      "venue": "KDD",
      "year": 2016,
      "category": "Related Surveys & Classic Tabular Baselines",
      "categoryNum": "7",
      "subcategory": "Classic Tabular Learners & Baselines",
      "paperUrl": "https://doi.org/10.1145/2939672.2939785",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.1145/2939672.2939785",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/dmlc/xgboost",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{chen2016xgboost,\n  author    = {Chen, Tianqi and Guestrin, Carlos},\n  title     = {{XGBoost}: A Scalable Tree Boosting System},\n  booktitle = {Proceedings of the ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD)},\n  year      = {2016}\n}"
    },
    {
      "id": 176,
      "key": "guolin2017lightgbm",
      "shortName": "LightGBM",
      "title": "LightGBM: A Highly Efficient Gradient Boosting Decision Tree",
      "authors": "Guolin Ke, Qi Meng, Thomas Finley, Taifeng Wang, Wei Chen, Weidong Ma, Qiwei Ye, Tie-Yan Liu",
      "firstAuthor": "Guolin Ke et al.",
      "venue": "NeurIPS",
      "year": 2017,
      "category": "Related Surveys & Classic Tabular Baselines",
      "categoryNum": "7",
      "subcategory": "Classic Tabular Learners & Baselines",
      "paperUrl": "https://proceedings.neurips.cc/paper_files/paper/2017/hash/6449f44a102fde848669bdd9eb6b76fa-Abstract.html",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.neurips.cc/paper_files/paper/2017/hash/6449f44a102fde848669bdd9eb6b76fa-Abstract.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/microsoft/LightGBM",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{guolin2017lightgbm,\n  author    = {Guolin Ke and Qi Meng and Thomas Finley and Taifeng Wang and Wei Chen and Weidong Ma and Qiwei Ye and Tie-Yan Liu},\n  title     = {{LightGBM}: A Highly Efficient Gradient Boosting Decision Tree},\n  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},\n  year      = {2017}\n}"
    },
    {
      "id": 177,
      "key": "prokhorenkova2018catboost",
      "shortName": "CatBoost",
      "title": "CatBoost: unbiased boosting with categorical features",
      "authors": "Prokhorenkova, Liudmila, Gusev, Gleb, Vorobev, Aleksandr, Dorogush, Anna Veronika, Gulin, Andrey",
      "firstAuthor": "Liudmila Prokhorenkova et al.",
      "venue": "NeurIPS",
      "year": 2018,
      "category": "Related Surveys & Classic Tabular Baselines",
      "categoryNum": "7",
      "subcategory": "Classic Tabular Learners & Baselines",
      "paperUrl": "https://proceedings.neurips.cc/paper_files/paper/2018/hash/14491b756b3a51daac41c24863285549-Abstract.html",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.neurips.cc/paper_files/paper/2018/hash/14491b756b3a51daac41c24863285549-Abstract.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/catboost/catboost",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{prokhorenkova2018catboost,\n  author    = {Prokhorenkova, Liudmila and Gusev, Gleb and Vorobev, Aleksandr and Dorogush, Anna Veronika and Gulin, Andrey},\n  title     = {{CatBoost}: unbiased boosting with categorical features},\n  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},\n  year      = {2018}\n}"
    },
    {
      "id": 178,
      "key": "erickson2020autogluontabul",
      "shortName": "AutoGluon-Tabular",
      "title": "AutoGluon-Tabular: Robust and Accurate AutoML for Structured Data",
      "authors": "Erickson, Nick, Mueller, Jonas, Shirkov, Alexander, Zhang, Hang, Larroy, Pedro, Li, Mu, Smola, Alexander",
      "firstAuthor": "Nick Erickson et al.",
      "venue": "arXiv",
      "year": 2020,
      "category": "Related Surveys & Classic Tabular Baselines",
      "categoryNum": "7",
      "subcategory": "Classic Tabular Learners & Baselines",
      "paperUrl": "https://arxiv.org/abs/2003.06505",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2003.06505",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/autogluon/autogluon",
          "type": "gh"
        }
      ],
      "bibtex": "@article{erickson2020autogluontabul,\n  author  = {Erickson, Nick and Mueller, Jonas and Shirkov, Alexander and Zhang, Hang and Larroy, Pedro and Li, Mu and Smola, Alexander},\n  title   = {{AutoGluon-Tabular}: Robust and Accurate {AutoML} for Structured Data},\n  journal = {arXiv preprint arXiv:2003.06505},\n  year    = {2020}\n}"
    },
    {
      "id": 179,
      "key": "gorishniy2021fttransformer",
      "shortName": "FT-Transformer",
      "title": "Revisiting Deep Learning Models for Tabular Data",
      "authors": "Gorishniy, Yury, Rubachev, Ivan, Khrulkov, Valentin, Babenko, Artem",
      "firstAuthor": "Yury Gorishniy et al.",
      "venue": "NeurIPS",
      "year": 2021,
      "category": "Related Surveys & Classic Tabular Baselines",
      "categoryNum": "7",
      "subcategory": "Classic Tabular Learners & Baselines",
      "paperUrl": "https://proceedings.neurips.cc/paper_files/paper/2021/hash/9d86d83f925f2149e9edb0ac3b49229c-Abstract.html",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.neurips.cc/paper_files/paper/2021/hash/9d86d83f925f2149e9edb0ac3b49229c-Abstract.html",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{gorishniy2021fttransformer,\n  author    = {Gorishniy, Yury and Rubachev, Ivan and Khrulkov, Valentin and Babenko, Artem},\n  title     = {Revisiting Deep Learning Models for Tabular Data},\n  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},\n  year      = {2021}\n}"
    },
    {
      "id": 180,
      "key": "somepalli2021saint",
      "shortName": "SAINT",
      "title": "SAINT: Improved Neural Networks for Tabular Data via Row Attention and Contrastive Pre-Training",
      "authors": "Somepalli, Gowthami, Goldblum, Micah, Schwarzschild, Avi, Bruss, C. Bayan, Goldstein, Tom",
      "firstAuthor": "Gowthami Somepalli et al.",
      "venue": "NeurIPS",
      "year": 2021,
      "category": "Related Surveys & Classic Tabular Baselines",
      "categoryNum": "7",
      "subcategory": "Classic Tabular Learners & Baselines",
      "paperUrl": "https://arxiv.org/abs/2106.01342",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2106.01342",
          "type": "paper"
        }
      ],
      "bibtex": "@inproceedings{somepalli2021saint,\n  author    = {Somepalli, Gowthami and Goldblum, Micah and Schwarzschild, Avi and Bruss, C. Bayan and Goldstein, Tom},\n  title     = {{SAINT}: Improved Neural Networks for Tabular Data via Row Attention and Contrastive {Pre-Training}},\n  booktitle = {NeurIPS Workshop on Table Representation Learning},\n  year      = {2021}\n}"
    },
    {
      "id": 181,
      "key": "shwartzziv2022tabular",
      "shortName": "DL Is Not All You Need",
      "title": "Tabular Data: Deep Learning is Not All You Need",
      "authors": "Ravid Shwartz-Ziv, Amitai Armon",
      "firstAuthor": "Ravid Shwartz-Ziv et al.",
      "venue": "Information Fusion",
      "year": 2022,
      "category": "Related Surveys & Classic Tabular Baselines",
      "categoryNum": "7",
      "subcategory": "Classic Tabular Learners & Baselines",
      "paperUrl": "https://arxiv.org/abs/2106.03253",
      "hasGithub": false,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2106.03253",
          "type": "paper"
        }
      ],
      "bibtex": "@article{shwartzziv2022tabular,\n  author  = {Ravid Shwartz-Ziv and Amitai Armon},\n  title   = {Tabular Data: Deep Learning is Not All You Need},\n  journal = {Information Fusion},\n  volume  = {81},\n  pages   = {84--90},\n  year    = {2022}\n}"
    },
    {
      "id": 182,
      "key": "gorishniy2024tabr",
      "shortName": "TabR",
      "title": "TabR: Tabular Deep Learning Meets Nearest Neighbors",
      "authors": "Yury Gorishniy, Ivan Rubachev, Nikolay Kartashev, Daniil Shlenskii, Akim Kotelnikov, Artem Babenko",
      "firstAuthor": "Yury Gorishniy et al.",
      "venue": "ICLR",
      "year": 2024,
      "category": "Related Surveys & Classic Tabular Baselines",
      "categoryNum": "7",
      "subcategory": "Classic Tabular Learners & Baselines",
      "paperUrl": "https://proceedings.iclr.cc/paper_files/paper/2024/hash/4ef594af0d9a519db8fb292452c461fa-Abstract-Conference.html",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.iclr.cc/paper_files/paper/2024/hash/4ef594af0d9a519db8fb292452c461fa-Abstract-Conference.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/yandex-research/tabular-dl-tabr",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{gorishniy2024tabr,\n  author    = {Yury Gorishniy and Ivan Rubachev and Nikolay Kartashev and Daniil Shlenskii and Akim Kotelnikov and Artem Babenko},\n  title     = {{TabR}: Tabular Deep Learning Meets Nearest Neighbors},\n  booktitle = {International Conference on Learning Representations (ICLR)},\n  year      = {2024}\n}"
    },
    {
      "id": 183,
      "key": "david2024realmlp",
      "shortName": "RealMLP",
      "title": "Better by default: Strong pre-tuned MLPs and boosted trees on tabular data",
      "authors": "David Holzmüller, Léo Grinsztajn, Ingo Steinwart",
      "firstAuthor": "David Holzmüller et al.",
      "venue": "NeurIPS",
      "year": 2024,
      "category": "Related Surveys & Classic Tabular Baselines",
      "categoryNum": "7",
      "subcategory": "Classic Tabular Learners & Baselines",
      "paperUrl": "https://doi.org/10.52202/079017-0837",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://doi.org/10.52202/079017-0837",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/dholzmueller/pytabkit",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{david2024realmlp,\n  author    = {David Holzmüller and Léo Grinsztajn and Ingo Steinwart},\n  title     = {Better by default: Strong pre-tuned {MLPs} and boosted trees on tabular data},\n  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},\n  year      = {2024}\n}"
    },
    {
      "id": 184,
      "key": "gorishniy2025tabm",
      "shortName": "TabM",
      "title": "TabM: Advancing Tabular Deep Learning with Parameter-Efficient Ensembling",
      "authors": "Gorishniy, Yury, Kotelnikov, Akim, Babenko, Artem",
      "firstAuthor": "Yury Gorishniy et al.",
      "venue": "ICLR",
      "year": 2025,
      "category": "Related Surveys & Classic Tabular Baselines",
      "categoryNum": "7",
      "subcategory": "Classic Tabular Learners & Baselines",
      "paperUrl": "https://proceedings.iclr.cc/paper_files/paper/2025/hash/c1ba41c694834aeef91ae161711d4939-Abstract-Conference.html",
      "hasGithub": true,
      "hasHF": false,
      "links": [
        {
          "label": "Paper",
          "url": "https://proceedings.iclr.cc/paper_files/paper/2025/hash/c1ba41c694834aeef91ae161711d4939-Abstract-Conference.html",
          "type": "paper"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/yandex-research/tabm",
          "type": "gh"
        }
      ],
      "bibtex": "@inproceedings{gorishniy2025tabm,\n  author    = {Gorishniy, Yury and Kotelnikov, Akim and Babenko, Artem},\n  title     = {{TabM}: Advancing Tabular Deep Learning with {Parameter-Efficient} Ensembling},\n  booktitle = {International Conference on Learning Representations (ICLR)},\n  year      = {2025}\n}"
    }
  ]
};
