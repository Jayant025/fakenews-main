import axios from "axios";
import { initialAnalysisState, mockPreviewPool } from "../data/mockData";

const api = axios.create({
  baseURL: "/mock-api",
  timeout: 1200,
});

api.defaults.adapter = async (config) => {
  await wait(250);

  return {
    config,
    data: { ok: true, endpoint: config.url },
    headers: {},
    status: 200,
    statusText: "OK",
  };
};

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const hashString = (value) =>
  value.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);

export async function getArticlePreview(url) {
  await wait(900);

  if (!url.includes(".")) {
    throw new Error("That URL looks incomplete. Try a full article link.");
  }

  if (url.toLowerCase().includes("error")) {
    throw new Error("Preview fetch failed for this domain in the mock service.");
  }

  const picked = mockPreviewPool[hashString(url) % mockPreviewPool.length];

  return {
    ...picked,
    url,
    hostname: url.replace(/^https?:\/\//, "").split("/")[0],
  };
}

export async function getAnalysis({ mode, url, preview, text }) {
  await api.get("/analysis-simulated");
  await wait(1200);

  const seed = hashString(`${mode}-${url || text || "baseline"}`);
  const trustScore = 24 + (seed % 52);
  const fakeLikelihood = Math.min(92, 100 - trustScore + 12);
  const realLikelihood = 100 - fakeLikelihood;
  const sourceCredibility = 22 + (seed % 55);
  const biasScore = 35 + (seed % 51);
  const sentimentScore = 40 + ((seed * 3) % 58);

  return {
    ...initialAnalysisState,
    id: `${mode}-${seed}`,
    headline:
      mode === "url"
        ? preview?.headline || "Linked article analysis"
        : "Direct claim analysis",
    source: mode === "url" ? preview?.source || "Unknown outlet" : "User submitted text",
    summary:
      mode === "url"
        ? "The pipeline detected outlet-level credibility concerns and a high emotional framing score before content verification."
        : "The model found unsupported statements, elevated certainty language, and entity references that should be verified against primary sources.",
    trustScore,
    fakeLikelihood,
    realLikelihood,
    sourceCredibility,
    bias: {
      label: biasScore > 60 ? "Right Leaning" : biasScore < 45 ? "Left Leaning" : "Mixed / Center",
      score: biasScore,
    },
    sentiment: {
      label: sentimentScore > 70 ? "High Emotional Intensity" : "Moderate Emotional Language",
      score: sentimentScore,
    },
    suspiciousTags:
      mode === "url"
        ? ["sensational framing", "thin sourcing", "metadata gaps", "amplified claim"]
        : ["viral rumor", "unsupported certainty", "missing citation", "context collapse"],
    explanation: [
      "Cross-signal scoring found a mismatch between the article's certainty level and the evidence surfaced in metadata.",
      "Entity references appear authoritative, but the narrative does not provide direct corroboration or a source document.",
      "The model lowers trust when emotionally intense phrasing appears alongside incomplete attribution.",
    ],
    highlightedText:
      mode === "url"
        ? initialAnalysisState.highlightedText
        : [
            { text: "A widely shared post states that ", type: "plain" },
            { text: "World Civic Alliance", type: "org" },
            { text: " will suspend local elections in ", type: "plain" },
            { text: "New Delhi", type: "location" },
            { text: " on ", type: "plain" },
            { text: "April 4, 2026", type: "date" },
            { text: ", even though no official filing or press release is provided.", type: "claim" },
          ],
    timeline: [
      { name: "Source credibility", value: sourceCredibility },
      { name: "Claim consistency", value: Math.max(24, trustScore - 4) },
      { name: "Language neutrality", value: Math.max(14, 100 - sentimentScore) },
      { name: "Entity verification", value: Math.min(94, trustScore + 11) },
      { name: "Context completeness", value: Math.max(16, trustScore - 7) },
    ],
    indicators: [
      { subject: "Trust", score: trustScore, fullMark: 100 },
      { subject: "Bias", score: biasScore, fullMark: 100 },
      { subject: "Emotion", score: sentimentScore, fullMark: 100 },
      { subject: "Credibility", score: sourceCredibility, fullMark: 100 },
      { subject: "Evidence", score: Math.max(20, trustScore - 3), fullMark: 100 },
    ],
  };
}
