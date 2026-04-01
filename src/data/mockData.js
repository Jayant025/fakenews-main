export const featureCards = [
  {
    title: "Multimodal Trust Pipeline",
    description:
      "Evaluate articles, social claims, and page-level metadata in one investigation flow with confidence-aware reasoning.",
    stat: "94.7%",
    label: "model confidence on benchmark runs",
  },
  {
    title: "Explainable Signals",
    description:
      "Highlight emotional language, suspicious phrasing, source quality, and entity references so analysts know why a flag was raised.",
    stat: "12+",
    label: "signal layers surfaced in the dashboard",
  },
  {
    title: "Extension-Ready Monitoring",
    description:
      "Prototype a Chrome extension popup and trust overlay for real-time browser workflows used by journalists and researchers.",
    stat: "< 2s",
    label: "mock scan response time",
  },
];

export const emptyAnalysis = {
  id: "empty-state",
  status: "idle",
};

export const initialAnalysisState = {
  id: "starter-analysis",
  status: "ready",
  headline: "Election rumor claiming sudden policy reversal",
  source: "Daily Chronicle Mirror",
  summary:
    "The model identifies strong sensational framing and low source transparency. Several claims are unsupported or presented without verifiable attribution.",
  trustScore: 34,
  fakeLikelihood: 72,
  realLikelihood: 28,
  sourceCredibility: 29,
  bias: {
    label: "Right Leaning",
    score: 68,
  },
  sentiment: {
    label: "High Emotional Intensity",
    score: 81,
  },
  suspiciousTags: [
    "clickbait headline",
    "unverified source",
    "missing context",
    "fear appeal",
  ],
  explanation: [
    "The headline uses emotionally loaded phrasing and creates urgency without citing a primary source.",
    "Named individuals are referenced, but the article preview does not expose any direct statement or official document.",
    "The publishing domain has inconsistent authorship metadata and weak outlet credibility signals in the mock registry.",
  ],
  timeline: [
    { name: "Source credibility", value: 29 },
    { name: "Claim consistency", value: 42 },
    { name: "Language neutrality", value: 18 },
    { name: "Entity verification", value: 47 },
    { name: "Context completeness", value: 31 },
  ],
  indicators: [
    { subject: "Trust", score: 34, fullMark: 100 },
    { subject: "Bias", score: 68, fullMark: 100 },
    { subject: "Emotion", score: 81, fullMark: 100 },
    { subject: "Credibility", score: 29, fullMark: 100 },
    { subject: "Evidence", score: 37, fullMark: 100 },
  ],
  highlightedText: [
    { text: "Senator Maya Brooks", type: "people" },
    { text: " allegedly confirmed that ", type: "plain" },
    { text: "the National Voting Council", type: "org" },
    { text: " secretly reversed its policy on ", type: "plain" },
    { text: "March 29, 2026", type: "date" },
    { text: " in ", type: "plain" },
    { text: "Atlanta", type: "location" },
    { text: ", claiming millions of ballots are now invalid.", type: "claim" },
  ],
};

export const mockPreviewPool = [
  {
    headline: "Researchers question viral report on emergency public health order",
    author: "Alina Torres",
    source: "Global Wire Desk",
    image:
      "https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1200&q=80",
    date: "April 2, 2026",
    excerpt:
      "Independent reviewers say the article amplifies a partial memo and frames speculation as a confirmed policy shift.",
  },
  {
    headline: "Viral post claims city blackout was planned to hide protests",
    author: "Marcus Bell",
    source: "Metro Signal News",
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80",
    date: "April 1, 2026",
    excerpt:
      "The post has spread across multiple platforms despite limited evidence, anonymous sourcing, and edited screenshots.",
  },
  {
    headline: "Fact-checkers dispute quote attributed to central bank chair",
    author: "Priya Raman",
    source: "Veritas Financial Post",
    image:
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80",
    date: "March 31, 2026",
    excerpt:
      "The statement appears to be stitched together from an old interview and a recent press release.",
  },
];
