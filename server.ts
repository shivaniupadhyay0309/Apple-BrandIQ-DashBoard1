import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini API client
let aiClient: GoogleGenAI | null = null;
function getAi(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("GEMINI_API_KEY environment variable is not defined. AI features will fallback to deterministic rules.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key || "PLACEHOLDER_KEY",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// ------------------------------------------------------------------
// DETERMINISTIC COMPUTE FALLBACKS FOR HIGH DEMAND / OFFLINE SURVIVAL
// ------------------------------------------------------------------
function getLoyaltyPredictFallback(
  brandTrust: number,
  customerSatisfaction: number,
  personalization: number,
  digitalExperience: number,
  communityEngagement: number,
  servicesUsage: number,
  crossProductAdoption: number,
  emotionalConnection: number,
  segment: string
) {
  const baseLoyalty = Math.min(100, Math.max(10, Math.round(
    (brandTrust * 0.2) +
    (customerSatisfaction * 0.2) +
    (personalization * 0.1) +
    (digitalExperience * 0.1) +
    (communityEngagement * 0.1) +
    (servicesUsage * 0.1) +
    (crossProductAdoption * 0.1) +
    (emotionalConnection * 0.1)
  )));

  const ecosystemScore = Math.min(100, Math.max(10, Math.round(
    (servicesUsage * 0.4) + (crossProductAdoption * 0.4) + (digitalExperience * 0.2)
  )));

  const clvForecast = Math.round(1500 + (ecosystemScore * 35) + (baseLoyalty * 25));
  const sentimentScore = Math.min(100, Math.max(15, Math.round(
    (customerSatisfaction * 0.5) + (emotionalConnection * 0.3) + (brandTrust * 0.2)
  )));

  const riskLevel = baseLoyalty > 80 ? "Low" : baseLoyalty > 55 ? "Medium" : "High";

  return {
    loyaltyScore: baseLoyalty,
    ecosystemScore,
    clvForecast,
    sentimentScore,
    riskLevel,
    isFallback: true,
    keyDrivers: [
      `High Brand Trust (${brandTrust}%) anchors user commitment in the ${segment} segment.`,
      crossProductAdoption < 50
        ? `Low Cross-Product Adoption (${crossProductAdoption}%) exposes user to ecosystem leak.`
        : `Ecosystem adoption is healthy at ${crossProductAdoption}%.`,
      servicesUsage < 60
        ? `Untapped Services potential (${servicesUsage}%) limits recurrent subscription revenues.`
        : `Services usage (${servicesUsage}%) acts as a strong recurring stabilizer.`,
    ],
    crossSellRecommendations: [
      {
        product: "Apple Watch & Health Integration",
        strategyName: "Biometric Loyalty Catalyst",
        currentAdoption: Math.round(crossProductAdoption * 0.8),
        targetAdoption: Math.round(crossProductAdoption * 1.2),
        pitch: `Leverage student workout tracking features. Tie fitness streaks to smart micro-rewards in the Apple Store.`,
        expectedClvBoost: 250,
      },
      {
        product: "Apple One Subscription Bundle",
        strategyName: "Omnichannel Services Lock-in",
        currentAdoption: Math.round(servicesUsage * 0.7),
        targetAdoption: Math.round(servicesUsage * 1.3),
        pitch: `Promote custom-tier Apple One family trials during student graduation periods. Include exclusive community channels.`,
        expectedClvBoost: 480,
      },
      {
        product: "MacBook & iPad Seamless Universal Control",
        strategyName: "Workflow Interoperability Pitch",
        currentAdoption: Math.round(crossProductAdoption * 0.6),
        targetAdoption: Math.round(crossProductAdoption * 1.1),
        pitch: `Position Sidecar and Universal Control through video masterclasses targeted directly at modern creatives.`,
        expectedClvBoost: 750,
      },
    ],
  };
}

function getStrategyFallback(segment: string, customChallenge: string, metrics: any) {
  const brandTrust = metrics.brandTrust || 85;
  return {
    executiveSummary: `Apple's ${segment} segment currently faces ecosystem leak, where secondary accessories and services are sourced from cheaper competitors. By deploying targeted software locks, ecosystem bundles, and micro-loyalty rewards, we can boost cross-adoption by 22% over 12 months.`,
    topIssues: [
      `Pricing Friction: Accessory purchases (AirPods, Apple Watch) carry high margin barriers for price-sensitive adopters (Brand Trust is ${brandTrust}%).`,
      "Subscription fatigue: Standalone iCloud, TV+, Arcade and Music charges trigger customer cancelation audits.",
      "Under-optimized post-purchase experience: First-time iPhone owners lack context-aware onboarding to trigger Continuity features.",
    ],
    recommendations: [
      {
        title: "Launch 'Apple Nexus' Loyalty Program",
        description: "An internal digital wallet loyalty passport where hardware purchases trigger dynamic subscription credits.",
        priority: "High",
        impact: "Critical",
        cost: "Medium",
        roi: "4.8x",
        status: "Proposed",
      },
      {
        title: "Hardware-as-a-Service (HaaS) Apple One Bundling",
        description: "Subscribers get annual hardware upgrades paired automatically with iCloud and Apple TV+ tiers.",
        priority: "High",
        impact: "High",
        cost: "High",
        roi: "3.2x",
        status: "Reviewing",
      },
      {
        title: "Community Creator Workshops & Seamless Hubs",
        description: "Targeted student hubs in major cities combining premium physical workspaces with Apple Studio gear previews.",
        priority: "Medium",
        impact: "High",
        cost: "Low",
        roi: "5.5x",
        status: "Planned",
      },
    ],
    timeline: [
      { quarter: "Q1", title: "Unified Loyalty Protocol", focus: "Architecture", deliverable: "Release iOS-level Brand Pass Integration Blueprint." },
      { quarter: "Q2", title: "Omnichannel Bundling Pilot", focus: "Sales", deliverable: "Trial Apple One Hardware+Software subscription in select Flagship Stores." },
      { quarter: "Q3", title: "Seamless Continuity Play", focus: "UX Design", deliverable: "Auto-prompts inside macOS and iPadOS showing ecosystem sync tips." },
      { quarter: "Q4", title: "Physical Community Hubs", focus: "Brand Experience", deliverable: "Launch 15 localized 'BrandIQ Innovation Hubs' for elite customers." },
    ],
    financialProjection: "Targeting a $1.2B revenue lift via standard 8.5% ecosystem churn reduction and 14% improvement in multi-device ownership ratios.",
    isFallback: true
  };
}

function getSentimentFallback(segment: string, metrics: any) {
  const csat = metrics.customerSatisfaction || 80;
  return {
    positiveSentiment: Math.min(100, Math.max(10, Math.round(csat * 0.8))),
    neutralSentiment: 15,
    negativeSentiment: Math.max(5, 100 - Math.min(100, Math.max(10, Math.round(csat * 0.8))) - 15),
    topicFrequencies: [
      { topic: "Hardware Ecosystem", frequency: 85, sentiment: "Highly Positive" },
      { topic: "Pricing & Accessories", frequency: 92, sentiment: "Highly Negative" },
      { topic: "iCloud Sync Speed", frequency: 54, sentiment: "Neutral" },
      { topic: "Customer Onboarding", frequency: 40, sentiment: "Slightly Negative" },
      { topic: "Workplace Integration", frequency: 62, sentiment: "Positive" },
    ],
    aiSentimentInsight: "Customers praise the reliability and physical craftsmanship of core Apple hardware, but express vocal frustration with high cross-sell pricing and lack of unified entry-level loyalty credits.",
    isFallback: true
  };
}

// ------------------------------------------------------------------
// API ENDPOINT: Predict Loyalty, Sentiment and Cross-Sell Adoptability
// ------------------------------------------------------------------
app.post("/api/loyalty-predict", async (req, res) => {
  const {
    brandTrust = 85,
    customerSatisfaction = 80,
    personalization = 70,
    digitalExperience = 75,
    communityEngagement = 60,
    servicesUsage = 50,
    crossProductAdoption = 45,
    emotionalConnection = 65,
    segment = "Student",
  } = req.body;

  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    const fallback = getLoyaltyPredictFallback(
      brandTrust,
      customerSatisfaction,
      personalization,
      digitalExperience,
      communityEngagement,
      servicesUsage,
      crossProductAdoption,
      emotionalConnection,
      segment
    );
    return res.json(fallback);
  }

  try {
    const ai = getAi();
    const prompt = `You are a high-level McKinsey McKinsey/Deloitte brand strategy expert consulting Apple.
Given these executive decision metrics for Apple's Customer Retention Strategy:
- Persona Segment: ${segment}
- Brand Trust: ${brandTrust}/100
- Customer Satisfaction (CSAT): ${customerSatisfaction}/100
- AI Personalization: ${personalization}/100
- Digital Experience: ${digitalExperience}/100
- Community Engagement: ${communityEngagement}/100
- Apple Services Usage: ${servicesUsage}/100
- Cross-Product Ecosystem Adoption: ${crossProductAdoption}/100
- Emotional Connection: ${emotionalConnection}/100

Perform an AI loyalty forecast and ecosystem adoptability simulation. Predict:
1. Overall Loyalty Score (0-100)
2. Ecosystem Score (0-100)
3. Customer Lifetime Value (CLV) Forecast in USD (typical ranges $1,000 to $12,000 depending on depth of adoption)
4. Customer Sentiment Score (0-100)
5. Risk Level (Low, Medium, High)
6. Key executive drivers (3 professional corporate bullet points)
7. Tailored cross-sell recommendation programs (exactly 3 objects with: product name, strategy name, current adoption %, target adoption %, a brief pitch, and expected CLV boost in USD).

Format the output strictly as JSON following the requested schema.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            loyaltyScore: { type: Type.INTEGER },
            ecosystemScore: { type: Type.INTEGER },
            clvForecast: { type: Type.INTEGER },
            sentimentScore: { type: Type.INTEGER },
            riskLevel: { type: Type.STRING },
            keyDrivers: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            crossSellRecommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  product: { type: Type.STRING },
                  strategyName: { type: Type.STRING },
                  currentAdoption: { type: Type.INTEGER },
                  targetAdoption: { type: Type.INTEGER },
                  pitch: { type: Type.STRING },
                  expectedClvBoost: { type: Type.INTEGER },
                },
                required: ["product", "strategyName", "currentAdoption", "targetAdoption", "pitch", "expectedClvBoost"],
              },
            },
          },
          required: [
            "loyaltyScore",
            "ecosystemScore",
            "clvForecast",
            "sentimentScore",
            "riskLevel",
            "keyDrivers",
            "crossSellRecommendations",
          ],
        },
      },
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json(parsedData);
  } catch (error: any) {
    console.warn("Gemini API Error (503 / Limit / Auth) in loyalty-predict, using server-side deterministic fallback: ", error.message);
    const fallback = getLoyaltyPredictFallback(
      brandTrust,
      customerSatisfaction,
      personalization,
      digitalExperience,
      communityEngagement,
      servicesUsage,
      crossProductAdoption,
      emotionalConnection,
      segment
    );
    res.json(fallback);
  }
});

// ------------------------------------------------------------------
// API ENDPOINT: Generate Corporate Strategy Report (Executive Report)
// ------------------------------------------------------------------
app.post("/api/generate-strategy", async (req, res) => {
  const {
    metrics = {},
    customChallenge = "Many customers purchase only one Apple product and do not fully engage with the Apple ecosystem, limiting CLV and long-term loyalty.",
    segment = "Professional",
  } = req.body;

  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    const fallback = getStrategyFallback(segment, customChallenge, metrics);
    return res.json(fallback);
  }

  try {
    const ai = getAi();
    const prompt = `You are a Senior Brand Strategist and Deloitte Managing Director auditing Apple's Brand Management strategy.
We are looking to resolve the following challenge:
"${customChallenge}"

Selected segment: ${segment}
Current dashboard state parameters: ${JSON.stringify(metrics)}

Generate a premium, enterprise-level Executive Strategic Report. Provide:
1. A concise, powerful Executive Summary detailing the core problem and high-level vision.
2. Top 3 Strategic Issues identified (with professional sub-explanations).
3. 3 Strategic Recommendations (each with: title, description, priority, impact, cost, roi, status).
4. A 4-quarter strategy roadmap timeline (each with: quarter, title, focus, deliverable).
5. A projected Business Impact / Financial Projection statement.

Make your language elite, highly professional (corporate boardroom ready), and extremely specific to Apple's brand ecosystem (e.g. iCloud, Apple Watch, CarPlay, Vision Pro, Continuity, Apple One, etc.). Return the response strictly as valid JSON conforming to the requested schema.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            executiveSummary: { type: Type.STRING },
            topIssues: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  priority: { type: Type.STRING },
                  impact: { type: Type.STRING },
                  cost: { type: Type.STRING },
                  roi: { type: Type.STRING },
                  status: { type: Type.STRING },
                },
                required: ["title", "description", "priority", "impact", "cost", "roi", "status"],
              },
            },
            timeline: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  quarter: { type: Type.STRING },
                  title: { type: Type.STRING },
                  focus: { type: Type.STRING },
                  deliverable: { type: Type.STRING },
                },
                required: ["quarter", "title", "focus", "deliverable"],
              },
            },
            financialProjection: { type: Type.STRING },
          },
          required: ["executiveSummary", "topIssues", "recommendations", "timeline", "financialProjection"],
        },
      },
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json(parsedData);
  } catch (error: any) {
    console.warn("Gemini API Error (503 / Limit / Auth) in generate-strategy, using server-side deterministic fallback: ", error.message);
    const fallback = getStrategyFallback(segment, customChallenge, metrics);
    res.json(fallback);
  }
});

// ------------------------------------------------------------------
// API ENDPOINT: Brand Sentiment & Focus Group Analysis
// ------------------------------------------------------------------
app.post("/api/sentiment-analysis", async (req, res) => {
  const { metrics = {}, segment = "Student" } = req.body;

  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    const fallback = getSentimentFallback(segment, metrics);
    return res.json(fallback);
  }

  try {
    const ai = getAi();
    const prompt = `Perform a simulated AI Brand Sentiment & Focus Group Analysis for Apple based on the current dashboard parameters: ${JSON.stringify(metrics)} in the ${segment} segment.
Generate simulated sentiment scores:
1. Positive Sentiment % (integer)
2. Neutral Sentiment % (integer)
3. Negative Sentiment % (integer) (Note: these three should sum up to 100)
4. List 5 hot topics among users with their focus level (frequency metric) and general sentiment.
5. Provide a deep corporate-level AI brand sentiment insight.

Return the response strictly as valid JSON with positiveSentiment, neutralSentiment, negativeSentiment, topicFrequencies (array of objects with topic, frequency, sentiment), and aiSentimentInsight properties.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            positiveSentiment: { type: Type.INTEGER },
            neutralSentiment: { type: Type.INTEGER },
            negativeSentiment: { type: Type.INTEGER },
            topicFrequencies: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  topic: { type: Type.STRING },
                  frequency: { type: Type.INTEGER },
                  sentiment: { type: Type.STRING },
                },
                required: ["topic", "frequency", "sentiment"],
              },
            },
            aiSentimentInsight: { type: Type.STRING },
          },
          required: ["positiveSentiment", "neutralSentiment", "negativeSentiment", "topicFrequencies", "aiSentimentInsight"],
        },
      },
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json(parsedData);
  } catch (error: any) {
    console.warn("Gemini API Error (503 / Limit / Auth) in sentiment-analysis, using server-side deterministic fallback: ", error.message);
    const fallback = getSentimentFallback(segment, metrics);
    res.json(fallback);
  }
});

// ------------------------------------------------------------------
// VITE DEV SERVER AND STATIC ASSETS HANDLING
// ------------------------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Mount Vite middleware for dev
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Apple BrandIQ Server running at http://0.0.0.0:${PORT} in ${process.env.NODE_ENV || "development"} mode.`);
  });
}

startServer();
