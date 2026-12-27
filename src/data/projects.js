import lorenz from "../assets/lorenz.png";
import deep from "../assets/deep.png";
import council from "../assets/council.png";

// Public projects only (every link must open for a logged-out visitor). The S2S research code is a
// private lab repo, so that work lives under Research on the home page, not here.
// Wording mirrors the private resume source data; update both together.
export const projects = [
  {
    title: "4D-Var Data Assimilation with a Learned Inverse Operator",
    year: "2026",
    figure: { image: lorenz, plot: true, alt: "Lorenz-96 error for sliding-window and single-window 4D-Var. Sliding windows help most with 48 steps of noisy observations. Forecast errors converge at longer lead times." },
    paper: { label: "Frerix et al.", url: "https://arxiv.org/abs/2102.11192" },
    summary:
      "(ICML 2021) trained a model to estimate a system's initial state from observations. I learned data assimilation by rebuilding their method with four teammates, and I wrote most of our PyTorch port of their JAX code. I also studied how gradients blow up over long assimilation windows and ran our sliding-window tests. On Lorenz-96, carrying estimates from one window to the next helped most with a long history of noisy observations. The gain faded at longer forecast lead times.",
    description:
      "AM 170B capstone, team of 5. Frerix et al. (ICML 2021) learn an inverse observation operator to make 4D-Var easier to optimize. I wrote most of our PyTorch port of their JAX code and reproduced the Lorenz-96 results. We then extended the paper with the full 4D-Var cost, noisy observations, and sliding-window cycling; I studied gradient blow-up over long assimilation windows and ran the sliding-window experiments on Lorenz-96 and 2D Kolmogorov flow. On Lorenz-96, carrying estimates forward reduced analysis error most clearly with noisy observations and longer histories. The advantage faded at longer forecast horizons.",
    links: [
      { label: "Code", url: "https://github.com/ericxu1070/invobs-data-assimilation" },
    ],
  },
  {
    title: "Cross-Species Transfer Learning with DeepSEA",
    year: "2026",
    figure: { image: deep, plot: true, alt: "DeepSEA training curves on mouse data. Validation loss reaches its minimum at epoch 5 with transfer learning and epoch 12 from scratch." },
    paper: { label: "DeepSEA", url: "https://pubmed.ncbi.nlm.nih.gov/26301843/" },
    summary:
      "converged sooner on mouse ENCODE data when we started with weights learned from human DNA. Validation loss reached its minimum at epoch 5 with fine-tuning and epoch 12 with training from scratch.",
    description:
      "We fine-tuned DeepSEA on mouse ENCODE data using weights learned from human DNA. Validation loss reached its minimum at epoch 5 with fine-tuning and epoch 12 with training from scratch. Fine-tuning also beat training from scratch on 115 of 133 chromatin features (median AUROC 0.877 vs 0.865).",
    links: [{ label: "Code", url: "https://github.com/ericxu1070/DeepSEA-Transfer-Learning" }],
  },
  {
    title: "Council of Sumer",
    year: "2026",
    figure: { image: council, alt: "Screenshot of Council of Sumer. Five advisors sit in a circle between the fields and the city homes, with the granary below them." },
    summary:
      "A hackathon project with a team of four. It was an experiment to see how one AI agent's decisions differ from those of several agents with different personalities. Five advisors debate and vote on how to run a city in Hamurabi, a 1968 computer game. I co-wrote the voting system and the benchmark. On average, 27% fewer people starved per game under the council than under a single model.",
    description:
      "A hackathon experiment to see how one LLM agent's decisions differ from those of several agents with different personalities. It is a council of five LLM agents with conflicting goals, built at the UCSC AI Hackathon @ SF Tech Week (team of 4). The agents run as separate processes, debate over AGNTCY SLIM, and vote on each year's plan in the 1968 city-management game Hamurabi, with runoffs and a human tie-break on deadlock. I co-wrote the voting system and the benchmark; over 16 seeded games, the council survived 11 of 15 scored reigns, against 9 of 16 for a single LLM, and starved 27% fewer people.",
    links: [{ label: "Code", url: "https://github.com/ericxu1070/council-of-sumer" }],
  },
];
