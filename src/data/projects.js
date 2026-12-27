import lorenz from "../assets/lorenz.png";
import deep from "../assets/deep.png";
import council from "../assets/council.jpg";

// Public projects only (every link must open for a logged-out visitor). The S2S research code is a
// private lab repo, so that work lives under Research on the home page, not here.
// Wording mirrors the private resume source data; update both together.
export const projects = [
  {
    title: "4D-Var Data Assimilation with a Learned Inverse Operator",
    year: "2026",
    figure: { image: lorenz, plot: true, alt: "Lorenz-96 error for sliding-window and single-window 4D-Var. Sliding windows help most with 48 steps of noisy observations. Forecast errors converge at longer lead times." },
    paper: { before: "We re-implemented ", label: "Frerix et al.", url: "https://arxiv.org/abs/2102.11192" },
    summary:
      " in PyTorch from JAX and added noise to simulate observation errors. We used the port to study how gradients blow up over long assimilation windows on Lorenz-96. To mitigate this, we extended the paper with sliding windows, which we tested on both Lorenz-96 and 2D Kolmogorov flow.",
    description:
      "We re-implemented Frerix et al. in PyTorch from JAX and added noise to simulate observation errors. We used the port to study how gradients blow up over long assimilation windows on Lorenz-96. To mitigate this, we extended the paper with sliding windows, which we tested on both Lorenz-96 and 2D Kolmogorov flow.",
    links: [
      { label: "Code", url: "https://github.com/ericxu1070/invobs-data-assimilation" },
    ],
  },
  {
    title: "Cross-Species Transfer Learning with DeepSEA",
    year: "2026",
    figure: { image: deep, plot: true, alt: "DeepSEA training curves on mouse data. Validation loss reaches its minimum at epoch 5 with transfer learning and epoch 12 from scratch." },
    paper: { before: "We used transfer learning to fine-tune ", label: "DeepSEA", url: "https://pubmed.ncbi.nlm.nih.gov/26301843/" },
    summary:
      ", which was trained on human DNA, to predict chromatin features in mouse DNA using mouse ENCODE data. Transfer learning converged in fewer training steps than learning from scratch.",
    description:
      "We used transfer learning to fine-tune DeepSEA, which was trained on human DNA, to predict chromatin features in mouse DNA using mouse ENCODE data. Transfer learning converged in fewer training steps than learning from scratch. Fine-tuning also beat training from scratch on 115 of 133 chromatin features (median AUROC 0.877 vs 0.865).",
    links: [{ label: "Code", url: "https://github.com/ericxu1070/DeepSEA-Transfer-Learning" }],
  },
  {
    title: "Council of Sumer",
    year: "2026",
    figure: { image: council, alt: "Screenshot of a debate in Council of Sumer. Five advisors sit in a circle between the fields and the city homes. Geme-Utu the Merchant answers Nin-nam the Provider about how much grain to give out, with two competing plans above and the transcript at the right." },
    summary:
      "A hackathon project using an agent-to-agent messaging framework. We wanted to see how decisions differ between a single agent with one goal and several agents with the same goal broken into parts. The agents debate each other to get the most for their own part. We used the computer game Hamurabi as a simulator to test those decisions.",
    description:
      "A hackathon project using an agent-to-agent messaging framework. We wanted to see how decisions differ between a single agent with one goal and several agents with the same goal broken into parts. The agents debate each other to get the most for their own part. We used the computer game Hamurabi as a simulator to test those decisions.",
    links: [{ label: "Code", url: "https://github.com/ericxu1070/council-of-sumer" }],
  },
];
