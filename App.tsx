import React, { useState, useEffect, FormEvent } from "react";
import {
  Apple,
  Smartphone,
  Laptop,
  TrendingUp,
  Users,
  Target,
  ShieldAlert,
  Sparkles,
  Layers,
  Heart,
  Compass,
  Award,
  Zap,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
  Calendar,
  ArrowRight,
  BarChart2,
  Settings,
  RefreshCw,
  FileText,
  Sliders,
  ThumbsUp,
  Check,
  Loader2,
  HelpCircle,
  TrendingDown,
  Info,
  Maximize2,
  Download,
  Printer,
  X,
  Plus,
  Trash2,
  Lock,
  Compass as JourneyIcon
} from "lucide-react";
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { motion, AnimatePresence } from "motion/react";
import {
  DecisionMetrics,
  CustomerPersona,
  CrossSellRecommendation,
  LoyaltyPredictionResult,
  StrategicRecommendation,
  RoadmapMilestone,
  ExecutiveReportResult,
  SentimentAnalysisResult
} from "./types";

// ------------------------------------------------------------------
// PERSONA DATA & PRESETS
// ------------------------------------------------------------------
const CUSTOMER_PERSONAS: CustomerPersona[] = [
  {
    id: "student",
    name: "Alex (Student)",
    role: "Undergrad Student",
    icon: "🎓",
    description: "Entry-tier user who owns an iPhone SE but is highly price-sensitive and frequently tempted by cheaper accessory alternatives.",
    coreDevice: "iPhone SE",
    ecosystemProducts: ["iPhone SE", "iCloud Free (5GB)"],
    painPoints: [
      "Accessory premium price barrier (Apple Watch/AirPods cost too much)",
      "Lacks integrated student-centric subscription bundles",
      "Perceives high replacement costs for repairs (AppleCare+)"
    ],
    opportunity: "Introduce dynamic micro-bundle subscriptions linking Fitness+ or Arcade to grade metrics and student cards.",
    defaultMetrics: {
      brandTrust: 88,
      customerSatisfaction: 76,
      personalization: 58,
      digitalExperience: 80,
      communityEngagement: 48,
      servicesUsage: 30,
      crossProductAdoption: 15,
      emotionalConnection: 72
    }
  },
  {
    id: "professional",
    name: "Sarah (Professional)",
    role: "Business Analyst",
    icon: "💼",
    description: "Mid-tier office worker using iPhone and Mac, but splits her digital suite with competitor apps like Spotify and Google Drive.",
    coreDevice: "iPhone 15 Pro & MacBook Air",
    ecosystemProducts: ["iPhone", "MacBook Air", "iCloud (200GB)"],
    painPoints: [
      "Finds standalone service pricing redundant (Spotify + iCloud + Netflix)",
      "Minimal guidance on multi-device workflows (Sidecar, Universal Control)",
      "Mac-Office interoperability friction"
    ],
    opportunity: "Targeted 'Apple One Worklife' upgrades and context-aware macOS prompts demonstrating Continuity features.",
    defaultMetrics: {
      brandTrust: 84,
      customerSatisfaction: 82,
      personalization: 72,
      digitalExperience: 85,
      communityEngagement: 42,
      servicesUsage: 55,
      crossProductAdoption: 50,
      emotionalConnection: 65
    }
  },
  {
    id: "creative",
    name: "Kai (Creative)",
    role: "Visual Designer & Artist",
    icon: "🎨",
    description: "Power user who relies heavily on Mac and iPad, but doesn't actively engage with core watch wearable accessories or music services.",
    coreDevice: "MacBook Pro & iPad Pro",
    ecosystemProducts: ["iPhone", "MacBook Pro", "iPad Pro", "Apple Pencil", "iCloud (2TB)"],
    painPoints: [
      "Software subscription costs accumulate heavily outside of Apple",
      "Accessories lack unified creativity hub pricing",
      "Wants tactile/analog accessory integrations"
    ],
    opportunity: "Create creative bundle credits giving iPad Pro accessories free with Apple One annual agreements.",
    defaultMetrics: {
      brandTrust: 94,
      customerSatisfaction: 90,
      personalization: 82,
      digitalExperience: 92,
      communityEngagement: 70,
      servicesUsage: 45,
      crossProductAdoption: 70,
      emotionalConnection: 86
    }
  },
  {
    id: "executive",
    name: "Marcus (Executive)",
    role: "Corporate Director",
    icon: "👔",
    description: "High-net-worth individual who owns almost every Apple product but seeks absolute security, VIP luxury curation, and frictionless family sharing.",
    coreDevice: "iPhone Pro Max & Mac Studio",
    ecosystemProducts: ["iPhone", "MacBook", "Apple Watch Ultra", "AirPods Max", "iCloud (2TB)", "Apple One Premier", "Apple TV+"],
    painPoints: [
      "Friction in secure device handoffs for large family accounts",
      "Seeks bespoke concierge-level hardware upgrade support",
      "Overwhelmed by notifications across duplicate active screens"
    ],
    opportunity: "Establish an invite-only Apple VIP Concierge program offering customized home security and instant device diagnostics.",
    defaultMetrics: {
      brandTrust: 96,
      customerSatisfaction: 94,
      personalization: 88,
      digitalExperience: 95,
      communityEngagement: 58,
      servicesUsage: 94,
      crossProductAdoption: 92,
      emotionalConnection: 92
    }
  },
  {
    id: "fitness",
    name: "Emma (Fitness)",
    role: "Athletic Trainer",
    icon: "🏃‍♀️",
    description: "Active lifestyle brand advocate using Apple Watch and AirPods, but completely bypasses Apple TV+, Music, or productivity services.",
    coreDevice: "iPhone & Apple Watch Series 9",
    ecosystemProducts: ["iPhone", "Apple Watch", "AirPods Pro", "Fitness+"],
    painPoints: [
      "Wearable health metrics do not translate to any retail benefits or loyalty perks",
      "Splits music experience with other dedicated running audio apps",
      "Feels Fitness+ workouts could benefit from more physical gym integrations"
    ],
    opportunity: "Pioneering 'Fit-to-Earn' hardware store loyalty points and joint premium insurance discount packages.",
    defaultMetrics: {
      brandTrust: 86,
      customerSatisfaction: 88,
      personalization: 78,
      digitalExperience: 82,
      communityEngagement: 60,
      servicesUsage: 50,
      crossProductAdoption: 68,
      emotionalConnection: 78
    }
  }
];

// ------------------------------------------------------------------
// COMPETITOR DATA
// ------------------------------------------------------------------
const COMPETITOR_METRICS = [
  { subject: "Ecosystem Integration", Apple: 96, Samsung: 78, Nike: 45 },
  { subject: "Brand Prestige", Apple: 98, Samsung: 72, Nike: 90 },
  { subject: "Price Accessibility", Apple: 40, Samsung: 85, Nike: 75 },
  { subject: "AI Personalization", Apple: 72, Samsung: 80, Nike: 78 },
  { subject: "Community Tribalism", Apple: 92, Samsung: 60, Nike: 95 },
  { subject: "Customer Loyalty", Apple: 94, Samsung: 74, Nike: 88 }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<"executive" | "strategy" | "intelligence">("executive");
  const [selectedPersona, setSelectedPersona] = useState<CustomerPersona>(CUSTOMER_PERSONAS[1]); // Professional
  const [sliders, setSliders] = useState<DecisionMetrics>({ ...CUSTOMER_PERSONAS[1].defaultMetrics });

  // Custom Challenge input for AI report simulation
  const [customChallenge, setCustomChallenge] = useState(
    "Despite Apple's robust hardware lock-in, customers frequently buy other-brand accessories or opt out of recurring Apple One service subscriptions due to cost barriers."
  );

  // Focus Group SWOT Quadrant Detail
  const [selectedSwotQuadrant, setSelectedSwotQuadrant] = useState<"strengths" | "weaknesses" | "opportunities" | "threats">("opportunities");
  const [swotData, setSwotData] = useState({
    strengths: [
      "Industry-leading hardware-software Continuity and iCloud integration",
      "Massive brand prestige and high customer loyalty index (94%)",
      "Vast global footprint with premium experiential retail flagship stores"
    ],
    weaknesses: [
      "Accessories carry high standalone pricing friction (AirPods/Watch premium)",
      "Unbundled services trigger subscription fatigue and cancel reviews",
      "Single-device owners have weak incentives to engage the broader ecosystem"
    ],
    opportunities: [
      "Hardware-as-a-Service (HaaS) models wrapping device upgrades in Apple One",
      "Unified cross-device loyalty program passport ('Apple Nexus Brand Pass')",
      "Insurance integrations offering hardware discounts for active fitness metrics"
    ],
    threats: [
      "Aggressive price undercutting by competitors bundling smart wearables",
      "Regulatory and antitrust scrutiny over the ecosystem's 'walled-garden' walls",
      "Slowing global smartphone replacement cycle"
    ]
  });
  const [newSwotItem, setNewSwotItem] = useState("");

  // Customer Journey Active Segment Map
  const [activeJourneyStep, setActiveJourneyStep] = useState<number>(3); // "Apple Services" step
  const journeySteps = [
    { name: "Awareness", icon: "🔍", goal: "Initial Device Purchase", action: "Optimize targeted social media ads showing iPhone SE camera value." },
    { name: "Purchase", icon: "🛒", goal: "Frictionless Setup", action: "Leverage standard eSIM activation with immediate AppleCare+ promo." },
    { name: "Usage", icon: "📱", goal: "Daily Device Interaction", action: "Prompt users with tips to configure widgets and focus states." },
    { name: "Apple Services", icon: "☁️", goal: "First Subscription Entry", action: "Provide a 3-month family trial bundle of Apple One." },
    { name: "Community", icon: "👥", goal: "Brand Interaction", action: "Invite customer to physical 'Today at Apple' tech setup workshops." },
    { name: "Repeat Purchase", icon: "⌚", goal: "Multi-device Expansion", action: "Offer dynamic trade-in credits towards Apple Watch or AirPods." },
    { name: "Advocate", icon: "🌟", goal: "Ecosystem Lock-in", action: "Bespoke reward passport providing premium event and product preview invites." }
  ];

  // AI API Integration States
  const [isAiSimulating, setIsAiSimulating] = useState(false);
  const [aiPredictResult, setAiPredictResult] = useState<LoyaltyPredictionResult | null>(null);

  const [isGeneratingStrategy, setIsGeneratingStrategy] = useState(false);
  const [aiStrategyResult, setAiStrategyResult] = useState<ExecutiveReportResult | null>(null);
  const [showStrategyModal, setShowStrategyModal] = useState(false);

  const [isAnalyzingSentiment, setIsAnalyzingSentiment] = useState(false);
  const [sentimentResult, setSentimentResult] = useState<SentimentAnalysisResult | null>(null);

  // Time Tracker state
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    // Format timezone elegantly for corporate display
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleString("en-US", {
        timeZone: "America/Los_Angeles",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        timeZoneName: "short"
      }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Update sliders whenever customer persona changes
  const handlePersonaChange = (persona: CustomerPersona) => {
    setSelectedPersona(persona);
    setSliders({ ...persona.defaultMetrics });
  };

  const handleSliderChange = (key: keyof DecisionMetrics, value: number) => {
    setSliders(prev => ({
      ...prev,
      [key]: value
    }));
  };

  // ------------------------------------------------------------------
  // MATHEMATICAL SIMULATOR: Instant Client-Side Approximation
  // ------------------------------------------------------------------
  const calculateClientPredictions = () => {
    const {
      brandTrust,
      customerSatisfaction,
      personalization,
      digitalExperience,
      communityEngagement,
      servicesUsage,
      crossProductAdoption,
      emotionalConnection
    } = sliders;

    const loyaltyScore = Math.round(
      brandTrust * 0.25 +
      customerSatisfaction * 0.25 +
      personalization * 0.15 +
      digitalExperience * 0.1 +
      communityEngagement * 0.1 +
      servicesUsage * 0.05 +
      crossProductAdoption * 0.05 +
      emotionalConnection * 0.05
    );

    const ecosystemScore = Math.round(
      servicesUsage * 0.35 +
      crossProductAdoption * 0.45 +
      digitalExperience * 0.2
    );

    const clvForecast = Math.round(1400 + (ecosystemScore * 48) + (loyaltyScore * 32) + (brandTrust * 20));
    const npsScore = Math.min(100, Math.max(-100, Math.round((customerSatisfaction * 0.6 + brandTrust * 0.4) * 1.5 - 50)));
    const brandHealth = Math.round(brandTrust * 0.3 + customerSatisfaction * 0.3 + emotionalConnection * 0.2 + digitalExperience * 0.2);
    const engagementScore = Math.round(digitalExperience * 0.3 + communityEngagement * 0.3 + servicesUsage * 0.4);

    return {
      loyaltyScore,
      ecosystemScore,
      clvForecast,
      npsScore,
      brandHealth,
      engagementScore
    };
  };

  const clientMetrics = calculateClientPredictions();

  // ------------------------------------------------------------------
  // ACTION: Call Backend `/api/loyalty-predict` to run AI Analysis
  // ------------------------------------------------------------------
  const runAiSimulation = async () => {
    setIsAiSimulating(true);
    try {
      const response = await fetch("/api/loyalty-predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...sliders,
          segment: selectedPersona.name
        })
      });
      if (!response.ok) throw new Error("Server error, using fallback predictions.");
      const data = await response.json();
      setAiPredictResult(data);
    } catch (error) {
      console.error(error);
      // Fallback prediction if API fails or lacks key
      setAiPredictResult({
        loyaltyScore: clientMetrics.loyaltyScore,
        ecosystemScore: clientMetrics.ecosystemScore,
        clvForecast: clientMetrics.clvForecast,
        sentimentScore: Math.round(sliders.customerSatisfaction * 0.8 + sliders.emotionalConnection * 0.2),
        riskLevel: clientMetrics.loyaltyScore > 80 ? "Low" : clientMetrics.loyaltyScore > 55 ? "Medium" : "High",
        keyDrivers: [
          `Friction in multi-product cross-selling is capping the current Ecosystem adoption.`,
          `Services Usage is running below target levels, limiting high-margin ARR.`,
          `Strong Brand Trust acts as a safe core anchor for future lock-in plans.`
        ],
        crossSellRecommendations: [
          {
            product: "Apple Watch & Fit Integration",
            strategyName: "Retail Health Passport",
            currentAdoption: sliders.crossProductAdoption,
            targetAdoption: Math.min(100, Math.round(sliders.crossProductAdoption * 1.3)),
            pitch: "Provide instant store rewards for achieving activity streaks.",
            expectedClvBoost: 290
          },
          {
            product: "Apple One Family Tiers",
            strategyName: "Storage Continuity Hook",
            currentAdoption: sliders.servicesUsage,
            targetAdoption: Math.min(100, Math.round(sliders.servicesUsage * 1.4)),
            pitch: "Incorporate auto-backups with unique photo-sharing perks for parents.",
            expectedClvBoost: 420
          },
          {
            product: "MacBook-iPad Continuity Pack",
            strategyName: "Creative Workspace Suite",
            currentAdoption: sliders.crossProductAdoption,
            targetAdoption: Math.min(100, Math.round(sliders.crossProductAdoption * 1.25)),
            pitch: "Provide Apple Pencil accessory credits with multi-device configurations.",
            expectedClvBoost: 680
          }
        ]
      });
    } finally {
      setIsAiSimulating(false);
    }
  };

  // Run AI Simulation initially or on major preset changes
  useEffect(() => {
    runAiSimulation();
  }, [selectedPersona]);

  // ------------------------------------------------------------------
  // ACTION: Call Backend `/api/generate-strategy` to build Executive Report
  // ------------------------------------------------------------------
  const triggerStrategyReport = async () => {
    setIsGeneratingStrategy(true);
    setShowStrategyModal(true);
    try {
      const response = await fetch("/api/generate-strategy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          metrics: sliders,
          customChallenge,
          segment: selectedPersona.name
        })
      });
      if (!response.ok) throw new Error("API call failed.");
      const data = await response.json();
      setAiStrategyResult(data);
    } catch (error) {
      console.error(error);
      // Fallback Strategy
      setAiStrategyResult({
        executiveSummary: `Apple's ${selectedPersona.name} segment currently suffers from high-friction accessory upgrades and standalone service price resistance. Strategic analysis recommends initiating a unified digital brand passport called 'Apple Nexus Brand Pass' that translates active device setup metrics and health streaks into hardware credits. This can safely boost cross-product adoption by 22% over 12 months.`,
        topIssues: [
          "Unbundled Pricing Friction: Standalone accessory purchases (AirPods, Apple Watch) feel punitive to entry-tier users.",
          "Subscription fatigue: Standalone iCloud, TV+, Arcade and Music charges trigger cancelation reviews.",
          "Under-optimized post-purchase experience: First-time iPhone owners lack guided onboarding to trigger Continuity features."
        ],
        recommendations: [
          {
            title: "Launch 'Apple Nexus' Loyalty Program",
            description: "An internal digital wallet loyalty passport where hardware purchases trigger dynamic subscription credits.",
            priority: "High",
            impact: "Critical",
            cost: "Medium",
            roi: "4.8x",
            status: "Proposed"
          },
          {
            title: "Hardware-as-a-Service (HaaS) Apple One Bundling",
            description: "Subscribers get annual hardware upgrades paired automatically with iCloud and Apple TV+ tiers.",
            priority: "High",
            impact: "High",
            cost: "High",
            roi: "3.2x",
            status: "Reviewing"
          },
          {
            title: "Community Creator Workshops & Seamless Hubs",
            description: "Targeted student hubs in major cities combining premium physical workspaces with Apple Studio gear previews.",
            priority: "Medium",
            impact: "High",
            cost: "Low",
            roi: "5.5x",
            status: "Planned"
          }
        ],
        timeline: [
          { quarter: "Q1", title: "Unified Loyalty Protocol", focus: "Architecture", deliverable: "Release iOS-level Brand Pass Integration Blueprint." },
          { quarter: "Q2", title: "Omnichannel Bundling Pilot", focus: "Sales", deliverable: "Trial Apple One Hardware+Software subscription in select Flagship Stores." },
          { quarter: "Q3", title: "Seamless Continuity Play", focus: "UX Design", deliverable: "Auto-prompts inside macOS and iPadOS showing ecosystem sync tips." },
          { quarter: "Q4", title: "Physical Community Hubs", focus: "Brand Experience", deliverable: "Launch 15 localized 'BrandIQ Innovation Hubs' for elite customers." }
        ],
        financialProjection: "Targeting a $1.2B revenue lift via standard 8.5% ecosystem churn reduction and 14% improvement in multi-device ownership ratios."
      });
    } finally {
      setIsGeneratingStrategy(false);
    }
  };

  // ------------------------------------------------------------------
  // ACTION: Call Backend `/api/sentiment-analysis` for Focus Groups
  // ------------------------------------------------------------------
  const runSentimentAnalysis = async () => {
    setIsAnalyzingSentiment(true);
    try {
      const response = await fetch("/api/sentiment-analysis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          metrics: sliders,
          segment: selectedPersona.name
        })
      });
      if (!response.ok) throw new Error("API call failed.");
      const data = await response.json();
      setSentimentResult(data);
    } catch (error) {
      console.error(error);
      setSentimentResult({
        positiveSentiment: 68,
        neutralSentiment: 20,
        negativeSentiment: 12,
        topicFrequencies: [
          { topic: "Hardware Reliability", frequency: 85, sentiment: "Highly Positive" },
          { topic: "Accessory Prices", frequency: 92, sentiment: "Highly Negative" },
          { topic: "iCloud Sync Speed", frequency: 54, sentiment: "Neutral" },
          { topic: "Multi-Device Setup", frequency: 40, sentiment: "Slightly Negative" },
          { topic: "Workplace Interoperability", frequency: 62, sentiment: "Positive" }
        ],
        aiSentimentInsight: "Customers praise the reliability and physical craftsmanship of core Apple hardware, but express vocal frustration with high cross-sell pricing and lack of unified entry-level loyalty credits."
      });
    } finally {
      setIsAnalyzingSentiment(false);
    }
  };

  useEffect(() => {
    runSentimentAnalysis();
  }, [selectedPersona]);

  // Handle adding custom SWOT elements
  const handleAddSwot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSwotItem.trim()) return;
    setSwotData(prev => ({
      ...prev,
      [selectedSwotQuadrant]: [...prev[selectedSwotQuadrant], newSwotItem.trim()]
    }));
    setNewSwotItem("");
  };

  // Handle removing a SWOT item
  const handleRemoveSwot = (quadrant: "strengths" | "weaknesses" | "opportunities" | "threats", index: number) => {
    setSwotData(prev => ({
      ...prev,
      [quadrant]: prev[quadrant].filter((_, idx) => idx !== index)
    }));
  };

  // Projected Decision Matrix targets and details
  const [decisionMatrix, setDecisionMatrix] = useState([
    { id: 1, objective: "Increase Cross-Device Accessories Adoption", current: sliders.crossProductAdoption, target: 80, priority: "High", impact: "Critical", roi: "4.8x", status: "Proposed" },
    { id: 2, objective: "Scale Apple One Recurring Services", current: sliders.servicesUsage, target: 75, priority: "High", impact: "High", roi: "3.2x", status: "Reviewing" },
    { id: 3, objective: "Optimize Student Digital Onboarding Plan", current: sliders.personalization, target: 85, priority: "Medium", impact: "High", roi: "5.5x", status: "Planned" },
    { id: 4, objective: "Boost Brand Community Engagement", current: sliders.communityEngagement, target: 70, priority: "Medium", impact: "Medium", roi: "2.8x", status: "Active" },
    { id: 5, objective: "Enhance Post-Purchase Emotional Continuity", current: sliders.emotionalConnection, target: 90, priority: "High", impact: "Critical", roi: "6.2x", status: "Proposed" }
  ]);

  // Sync current value in decision matrix when sliders change
  useEffect(() => {
    setDecisionMatrix(prev => prev.map(item => {
      if (item.id === 1) return { ...item, current: sliders.crossProductAdoption };
      if (item.id === 2) return { ...item, current: sliders.servicesUsage };
      if (item.id === 3) return { ...item, current: sliders.personalization };
      if (item.id === 4) return { ...item, current: sliders.communityEngagement };
      if (item.id === 5) return { ...item, current: sliders.emotionalConnection };
      return item;
    }));
  }, [sliders]);

  const updateMatrixTarget = (id: number, val: number) => {
    setDecisionMatrix(prev => prev.map(item => item.id === id ? { ...item, target: val } : item));
  };

  const updateMatrixPriority = (id: number, val: string) => {
    setDecisionMatrix(prev => prev.map(item => item.id === id ? { ...item, priority: val } : item));
  };

  const updateMatrixStatus = (id: number, val: string) => {
    setDecisionMatrix(prev => prev.map(item => item.id === id ? { ...item, status: val } : item));
  };

  return (
    <div className="min-h-screen bg-[#F5F7FF] text-[#1a1a1a] flex flex-col antialiased">
      
      {/* ------------------------------------------------------------------
          FIXED TOP NAVBAR
          ------------------------------------------------------------------ */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-[#C026D3]/10 px-6 py-3 flex.items-center justify-between shadow-sm flex shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#1E40AF] to-[#C026D3] flex items-center justify-center text-white shadow-md">
            <Apple className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-[#1E40AF] to-[#C026D3] bg-clip-text text-transparent">
                Apple BrandIQ
              </span>
              <span className="text-xs bg-[#1E40AF]/10 text-[#1E40AF] px-2 py-0.5 rounded-full font-semibold font-mono tracking-wider">
                V3.5 ACTIVE
              </span>
            </div>
            <p className="text-xs text-neutral-500 font-medium">Ecosystem Adoption & loyalty Optimization Suite</p>
          </div>
        </div>

        {/* Global Time & Quick Simulator Controls */}
        <div className="flex items-center space-x-6">
          <div className="hidden lg:flex flex-col text-right">
            <span className="text-xs text-neutral-400 uppercase font-mono font-bold tracking-wider">Boardroom Terminal Time</span>
            <span className="text-sm font-semibold font-mono text-[#1E40AF]">{currentTime || "00:00:00 UTC-7"}</span>
          </div>

          <div className="h-8 w-px bg-neutral-200" />

          {/* Quick simulator stats */}
          <div className="flex items-center space-x-3 bg-[#1E40AF]/5 px-3 py-1.5 rounded-lg border border-[#1E40AF]/10">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono font-semibold text-[#1E40AF] uppercase tracking-wider">
              Simulation Stream: <span className="text-[#C026D3] font-bold">{selectedPersona.role}</span>
            </span>
          </div>
        </div>
      </header>

      {/* ------------------------------------------------------------------
          MAIN CONTENT AREA (Left Sidebar + Responsive Right Content Panel)
          ------------------------------------------------------------------ */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* LEFT SIDEBAR NAVIGATION */}
        <aside className="w-64 bg-white border-r border-[#C026D3]/10 flex flex-col justify-between p-4 shrink-0 overflow-y-auto">
          <div className="space-y-6">
            
            {/* Nav Tabs */}
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest px-3">Strategic Suites</span>
              
              <button
                onClick={() => setActiveTab("executive")}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  activeTab === "executive"
                    ? "bg-gradient-to-r from-[#1E40AF] to-[#C026D3] text-white shadow-md shadow-[#1E40AF]/15"
                    : "text-neutral-600 hover:bg-[#F5F7FF] hover:text-[#1E40AF]"
                }`}
                id="btn-nav-executive"
              >
                <div className="flex items-center space-x-3">
                  <BarChart2 className="w-4.5 h-4.5" />
                  <span>Executive Suite</span>
                </div>
                <ChevronRight className="w-4 h-4 opacity-70" />
              </button>

              <button
                onClick={() => setActiveTab("strategy")}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  activeTab === "strategy"
                    ? "bg-gradient-to-r from-[#1E40AF] to-[#C026D3] text-white shadow-md shadow-[#1E40AF]/15"
                    : "text-neutral-600 hover:bg-[#F5F7FF] hover:text-[#1E40AF]"
                }`}
                id="btn-nav-strategy"
              >
                <div className="flex items-center space-x-3">
                  <FileText className="w-4.5 h-4.5" />
                  <span>Strategic Audit</span>
                </div>
                <ChevronRight className="w-4 h-4 opacity-70" />
              </button>

              <button
                onClick={() => setActiveTab("intelligence")}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  activeTab === "intelligence"
                    ? "bg-gradient-to-r from-[#1E40AF] to-[#C026D3] text-white shadow-md shadow-[#1E40AF]/15"
                    : "text-neutral-600 hover:bg-[#F5F7FF] hover:text-[#1E40AF]"
                }`}
                id="btn-nav-intelligence"
              >
                <div className="flex items-center space-x-3">
                  <Users className="w-4.5 h-4.5" />
                  <span>Intelligence Hub</span>
                </div>
                <ChevronRight className="w-4 h-4 opacity-70" />
              </button>
            </div>

            {/* Persona Preset Selection Panel */}
            <div className="space-y-3 pt-4 border-t border-neutral-100">
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest px-3">Ecosystem Segments</span>
              <div className="space-y-1">
                {CUSTOMER_PERSONAS.map(p => (
                  <button
                    key={p.id}
                    onClick={() => handlePersonaChange(p)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center space-x-2 transition-all ${
                      selectedPersona.id === p.id
                        ? "bg-[#1E40AF]/10 text-[#1E40AF] border border-[#1E40AF]/20"
                        : "text-neutral-600 hover:bg-neutral-50 border border-transparent"
                    }`}
                  >
                    <span className="text-base">{p.icon}</span>
                    <span className="truncate">{p.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Scenario Builder (Dynamic Challenge) */}
            <div className="pt-4 border-t border-neutral-100 space-y-2">
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest px-3">Scenario Simulation</span>
              <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-100">
                <label className="text-[10px] text-neutral-400 font-bold block mb-1">Corporate Scenario Text</label>
                <textarea
                  value={customChallenge}
                  onChange={(e) => setCustomChallenge(e.target.value)}
                  className="w-full text-xs bg-white border border-neutral-200 rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-[#1E40AF] text-neutral-700 resize-none h-24 font-medium"
                  placeholder="Define your specific corporate blocker..."
                />
                <button
                  onClick={triggerStrategyReport}
                  disabled={isGeneratingStrategy}
                  className="w-full mt-2 bg-gradient-to-r from-[#1E40AF] to-[#C026D3] text-white rounded-lg py-1.5 text-xs font-bold shadow hover:opacity-90 transition-all flex items-center justify-center space-x-1.5"
                >
                  {isGeneratingStrategy ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Synthesizing Strategy...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Generate Executive Strategy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

          </div>

          {/* Institutional Credit Footer */}
          <div className="pt-4 border-t border-neutral-100 space-y-2 text-[10px] text-neutral-400 font-semibold font-mono">
            <div className="flex items-center justify-between">
              <span>CLIENT ID:</span>
              <span className="text-neutral-600">AAPL-BRAND-MGMT</span>
            </div>
            <div className="flex items-center justify-between">
              <span>PLATFORM:</span>
              <span className="text-[#1E40AF]">Deloitte Certified</span>
            </div>
          </div>
        </aside>

        {/* ------------------------------------------------------------------
            RIGHT CONTENT WORKSPACE (Tab Router)
            ------------------------------------------------------------------ */}
        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* ------------------------------------------------------------------
              MODULE 1: PERSISTENT KPI ROW
              ------------------------------------------------------------------ */}
          <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            
            {/* KPI 1: LOYALTY SCORE */}
            <div className="bg-white p-4 rounded-2xl border border-[#C026D3]/10 card-shadow flex flex-col justify-between">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-neutral-500 font-bold uppercase tracking-wider">Loyalty Score</span>
                <div className="w-7 h-7 rounded-lg bg-[#1E40AF]/5 flex items-center justify-center text-[#1E40AF]">
                  <Heart className="w-4 h-4" />
                </div>
              </div>
              <div>
                <span className="text-2xl font-extrabold tracking-tight text-[#1E40AF]">
                  {clientMetrics.loyaltyScore}%
                </span>
                <div className="flex items-center space-x-1 mt-1">
                  <span className="text-[10px] bg-emerald-50 text-emerald-600 px-1.5 py-0.5 rounded font-bold font-mono">
                    +{Math.round(clientMetrics.loyaltyScore - 60)}% vs Base
                  </span>
                </div>
              </div>
            </div>

            {/* KPI 2: ECOSYSTEM ADOPTION */}
            <div className="bg-white p-4 rounded-2xl border border-[#C026D3]/10 card-shadow flex flex-col justify-between">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-neutral-500 font-bold uppercase tracking-wider">Ecosystem Score</span>
                <div className="w-7 h-7 rounded-lg bg-[#1E40AF]/5 flex items-center justify-center text-[#1E40AF]">
                  <Layers className="w-4 h-4" />
                </div>
              </div>
              <div>
                <span className="text-2xl font-extrabold tracking-tight text-[#1E40AF]">
                  {clientMetrics.ecosystemScore}%
                </span>
                <div className="flex items-center space-x-1 mt-1">
                  <span className="text-[10px] bg-emerald-50 text-emerald-600 px-1.5 py-0.5 rounded font-bold font-mono">
                    +{Math.round(clientMetrics.ecosystemScore - 40)}% vs Target
                  </span>
                </div>
              </div>
            </div>

            {/* KPI 3: CUSTOMER LIFETIME VALUE */}
            <div className="bg-white p-4 rounded-2xl border border-[#C026D3]/10 card-shadow flex flex-col justify-between">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-neutral-500 font-bold uppercase tracking-wider">CLV Forecast</span>
                <div className="w-7 h-7 rounded-lg bg-[#1E40AF]/5 flex items-center justify-center text-[#1E40AF]">
                  <TrendingUp className="w-4 h-4" />
                </div>
              </div>
              <div>
                <span className="text-2xl font-extrabold tracking-tight text-[#1E40AF]">
                  ${clientMetrics.clvForecast.toLocaleString()}
                </span>
                <p className="text-[10px] text-neutral-400 font-semibold mt-1">Projected Lifecycle Cap</p>
              </div>
            </div>

            {/* KPI 4: NPS (NET PROMOTER SCORE) */}
            <div className="bg-white p-4 rounded-2xl border border-[#C026D3]/10 card-shadow flex flex-col justify-between">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-neutral-500 font-bold uppercase tracking-wider">Projected NPS</span>
                <div className="w-7 h-7 rounded-lg bg-[#1E40AF]/5 flex items-center justify-center text-[#1E40AF]">
                  <ThumbsUp className="w-4 h-4" />
                </div>
              </div>
              <div>
                <span className="text-2xl font-extrabold tracking-tight text-[#1E40AF]">
                  +{clientMetrics.npsScore}
                </span>
                <p className="text-[10px] text-neutral-400 font-semibold mt-1">Relational Sentiment Proxy</p>
              </div>
            </div>

            {/* KPI 5: BRAND HEALTH INDEX */}
            <div className="bg-white p-4 rounded-2xl border border-[#C026D3]/10 card-shadow flex flex-col justify-between">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-neutral-500 font-bold uppercase tracking-wider">Brand Health</span>
                <div className="w-7 h-7 rounded-lg bg-[#1E40AF]/5 flex items-center justify-center text-[#1E40AF]">
                  <Award className="w-4 h-4" />
                </div>
              </div>
              <div>
                <span className="text-2xl font-extrabold tracking-tight text-[#1E40AF]">
                  {clientMetrics.brandHealth}/100
                </span>
                <span className="text-[10px] text-emerald-600 font-bold block mt-1">Excellent Range</span>
              </div>
            </div>

            {/* KPI 6: ENGAGEMENT COMPOSITE */}
            <div className="bg-white p-4 rounded-2xl border border-[#C026D3]/10 card-shadow flex flex-col justify-between">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-neutral-500 font-bold uppercase tracking-wider">Engagement</span>
                <div className="w-7 h-7 rounded-lg bg-[#1E40AF]/5 flex items-center justify-center text-[#1E40AF]">
                  <Zap className="w-4 h-4" />
                </div>
              </div>
              <div>
                <span className="text-2xl font-extrabold tracking-tight text-[#1E40AF]">
                  {clientMetrics.engagementScore}%
                </span>
                <span className="text-[10px] text-neutral-400 font-semibold block mt-1">Composite Activity</span>
              </div>
            </div>

          </section>

          {/* ------------------------------------------------------------------
              TAB 1: EXECUTIVE WORKSPACE (Main Suite)
              ------------------------------------------------------------------ */}
          <AnimatePresence mode="wait">
            {activeTab === "executive" && (
              <motion.div
                key="executive-workspace"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                {/* Sliders & Recommendations Split Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  
                  {/* MODULE 4: ECOSYSTEM DECISION MODEL (Sliders) */}
                  <div className="lg:col-span-5 bg-white p-5 rounded-2xl border border-[#C026D3]/10 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4 pb-2 border-b border-neutral-100">
                        <div className="flex items-center space-x-2">
                          <Sliders className="w-4.5 h-4.5 text-[#1E40AF]" />
                          <h3 className="font-extrabold text-sm uppercase tracking-wider text-[#1E40AF]">
                            Decision Model Parameters
                          </h3>
                        </div>
                        <span className="text-[10px] text-neutral-400 font-bold font-mono">ADJUST TARGETS</span>
                      </div>

                      {/* Informative description */}
                      <p className="text-xs text-neutral-500 mb-4 font-medium leading-relaxed">
                        Tweak the organizational sliders below to instantly simulate corporate strategic realignments and evaluate ecosystem locks.
                      </p>

                      <div className="space-y-3">
                        {/* SLIDER 1: Brand Trust */}
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <label className="text-xs font-bold text-neutral-600">Brand Trust</label>
                            <span className="text-xs font-mono font-bold text-[#1E40AF]">{sliders.brandTrust}%</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={sliders.brandTrust}
                            onChange={(e) => handleSliderChange("brandTrust", parseInt(e.target.value))}
                            className="w-full accent-[#1E40AF] cursor-pointer h-1.5 bg-neutral-100 rounded-lg appearance-none"
                          />
                        </div>

                        {/* SLIDER 2: Customer Satisfaction */}
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <label className="text-xs font-bold text-neutral-600">Customer Satisfaction (CSAT)</label>
                            <span className="text-xs font-mono font-bold text-[#1E40AF]">{sliders.customerSatisfaction}%</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={sliders.customerSatisfaction}
                            onChange={(e) => handleSliderChange("customerSatisfaction", parseInt(e.target.value))}
                            className="w-full accent-[#1E40AF] cursor-pointer h-1.5 bg-neutral-100 rounded-lg appearance-none"
                          />
                        </div>

                        {/* SLIDER 3: Personalization */}
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <label className="text-xs font-bold text-neutral-600">AI Personalization</label>
                            <span className="text-xs font-mono font-bold text-[#1E40AF]">{sliders.personalization}%</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={sliders.personalization}
                            onChange={(e) => handleSliderChange("personalization", parseInt(e.target.value))}
                            className="w-full accent-[#1E40AF] cursor-pointer h-1.5 bg-neutral-100 rounded-lg appearance-none"
                          />
                        </div>

                        {/* SLIDER 4: Digital Experience */}
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <label className="text-xs font-bold text-neutral-600">Digital Experience</label>
                            <span className="text-xs font-mono font-bold text-[#1E40AF]">{sliders.digitalExperience}%</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={sliders.digitalExperience}
                            onChange={(e) => handleSliderChange("digitalExperience", parseInt(e.target.value))}
                            className="w-full accent-[#1E40AF] cursor-pointer h-1.5 bg-neutral-100 rounded-lg appearance-none"
                          />
                        </div>

                        {/* SLIDER 5: Community Engagement */}
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <label className="text-xs font-bold text-neutral-600">Community Engagement</label>
                            <span className="text-xs font-mono font-bold text-[#1E40AF]">{sliders.communityEngagement}%</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={sliders.communityEngagement}
                            onChange={(e) => handleSliderChange("communityEngagement", parseInt(e.target.value))}
                            className="w-full accent-[#1E40AF] cursor-pointer h-1.5 bg-neutral-100 rounded-lg appearance-none"
                          />
                        </div>

                        {/* SLIDER 6: Services Usage */}
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <label className="text-xs font-bold text-neutral-600">Apple Services Usage</label>
                            <span className="text-xs font-mono font-bold text-[#1E40AF]">{sliders.servicesUsage}%</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={sliders.servicesUsage}
                            onChange={(e) => handleSliderChange("servicesUsage", parseInt(e.target.value))}
                            className="w-full accent-[#1E40AF] cursor-pointer h-1.5 bg-neutral-100 rounded-lg appearance-none"
                          />
                        </div>

                        {/* SLIDER 7: Cross Product Adoption */}
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <label className="text-xs font-bold text-neutral-600">Cross-Product Adoption</label>
                            <span className="text-xs font-mono font-bold text-[#1E40AF]">{sliders.crossProductAdoption}%</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={sliders.crossProductAdoption}
                            onChange={(e) => handleSliderChange("crossProductAdoption", parseInt(e.target.value))}
                            className="w-full accent-[#1E40AF] cursor-pointer h-1.5 bg-neutral-100 rounded-lg appearance-none"
                          />
                        </div>

                        {/* SLIDER 8: Emotional Connection */}
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <label className="text-xs font-bold text-neutral-600">Emotional Connection</label>
                            <span className="text-xs font-mono font-bold text-[#1E40AF]">{sliders.emotionalConnection}%</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={sliders.emotionalConnection}
                            onChange={(e) => handleSliderChange("emotionalConnection", parseInt(e.target.value))}
                            className="w-full accent-[#1E40AF] cursor-pointer h-1.5 bg-neutral-100 rounded-lg appearance-none"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Reset Button */}
                    <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
                      <span className="text-[10px] text-neutral-400 font-bold">ACTIVE PRESET: {selectedPersona.name}</span>
                      <button
                        onClick={() => setSliders({ ...selectedPersona.defaultMetrics })}
                        className="flex items-center space-x-1 text-xs text-[#1E40AF] hover:underline font-bold"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Reset Parameters</span>
                      </button>
                    </div>
                  </div>

                  {/* MODULE 5: AI RECOMMENDATION ENGINE & DRIVERS */}
                  <div className="lg:col-span-7 bg-white p-5 rounded-2xl border border-[#C026D3]/10 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4 pb-2 border-b border-neutral-100">
                        <div className="flex items-center space-x-2">
                          <Sparkles className="w-4.5 h-4.5 text-[#1E40AF]" />
                          <h3 className="font-extrabold text-sm uppercase tracking-wider text-[#1E40AF]">
                            AI Prediction Engine Output
                          </h3>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          {isAiSimulating && <Loader2 className="w-4 h-4 text-[#1E40AF] animate-spin" />}
                          <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                            aiPredictResult?.riskLevel === "Low" ? "bg-emerald-50 text-emerald-600" :
                            aiPredictResult?.riskLevel === "Medium" ? "bg-amber-50 text-amber-600" :
                            "bg-rose-50 text-rose-600"
                          }`}>
                            CHURN RISK: {aiPredictResult?.riskLevel || "MEDIUM"}
                          </span>
                        </div>
                      </div>

                      {/* Forecast details */}
                      <div className="grid grid-cols-3 gap-4 mb-5 bg-[#F5F7FF] p-3 rounded-xl border border-[#C026D3]/5">
                        <div className="text-center border-r border-[#C026D3]/10">
                          <span className="text-[10px] font-bold text-neutral-400 block uppercase">Simulated CSAT</span>
                          <span className="text-lg font-extrabold text-[#1E40AF]">{sliders.customerSatisfaction}%</span>
                        </div>
                        <div className="text-center border-r border-[#C026D3]/10">
                          <span className="text-[10px] font-bold text-neutral-400 block uppercase">AI Brand Affinity</span>
                          <span className="text-lg font-extrabold text-[#1E40AF]">
                            {aiPredictResult?.sentimentScore || Math.round(sliders.emotionalConnection * 0.9)}%
                          </span>
                        </div>
                        <div className="text-center">
                          <span className="text-[10px] font-bold text-neutral-400 block uppercase">Projected ROI Max</span>
                          <span className="text-lg font-extrabold text-[#1E40AF]">5.2x</span>
                        </div>
                      </div>

                      {/* AI KEY DRIVERS */}
                      <div className="space-y-2 mb-5">
                        <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">Executive Drivers</span>
                        <div className="space-y-1.5">
                          {aiPredictResult?.keyDrivers.map((driver, idx) => (
                            <div key={idx} className="flex items-start space-x-2 text-xs font-semibold text-neutral-700">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{driver}</span>
                            </div>
                          )) || (
                            <div className="text-xs text-neutral-400 italic">No drivers fetched. Adjust model metrics.</div>
                          )}
                        </div>
                      </div>

                      {/* SPECIFIC CROSS SELL PITCHES */}
                      <div className="space-y-3">
                        <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">Ecosystem Cross-Sell Plays</span>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          {(aiPredictResult?.crossSellRecommendations || []).map((rec, idx) => (
                            <div key={idx} className="bg-white p-3 rounded-xl border border-neutral-100 hover:border-[#1E40AF]/20 transition-all flex flex-col justify-between space-y-2 card-shadow">
                              <div>
                                <span className="text-[10px] font-mono font-extrabold text-[#1E40AF] block uppercase">{rec.strategyName}</span>
                                <h4 className="text-xs font-extrabold text-neutral-800 line-clamp-1">{rec.product}</h4>
                                <p className="text-[10px] text-neutral-500 font-medium leading-normal mt-1 line-clamp-2">{rec.pitch}</p>
                              </div>
                              <div className="flex items-center justify-between border-t border-neutral-50 pt-2 text-[9px] font-mono font-bold">
                                <span className="text-neutral-400">CLV boost:</span>
                                <span className="text-emerald-600">+${rec.expectedClvBoost}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>

                    <div className="pt-4 border-t border-neutral-100 flex justify-between items-center">
                      <span className="text-[10px] text-neutral-400 font-semibold font-mono">MODEL RUN VIA GEMINI-3.5-FLASH</span>
                      <button
                        onClick={runAiSimulation}
                        disabled={isAiSimulating}
                        className="bg-[#1E40AF] hover:bg-[#C026D3] text-white font-bold text-xs py-1.5 px-3 rounded-xl shadow-md flex items-center space-x-1.5 transition-all"
                      >
                        {isAiSimulating ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            <span>Recalculating...</span>
                          </>
                        ) : (
                          <>
                            <RefreshCw className="w-3.5 h-3.5" />
                            <span>Force AI Forecast</span>
                          </>
                        )}
                      </button>
                    </div>

                  </div>
                </div>

                {/* MODULE 7: CUSTOMER JOURNEY TRACKER */}
                <div className="bg-white p-5 rounded-2xl border border-[#C026D3]/10 shadow-sm">
                  <div className="flex items-center justify-between mb-4 pb-2 border-b border-neutral-100">
                    <div className="flex items-center space-x-2">
                      <JourneyIcon className="w-4.5 h-4.5 text-[#1E40AF]" />
                      <h3 className="font-extrabold text-sm uppercase tracking-wider text-[#1E40AF]">
                        Apple Ecosystem Customer Journey
                      </h3>
                    </div>
                    <span className="text-[10px] text-neutral-400 font-bold font-mono">CONVERSION PROTOCOL</span>
                  </div>

                  <p className="text-xs text-neutral-500 mb-6 font-medium leading-relaxed">
                    Click along the conversion funnel to explore highly tailored corporate actions designed to graduate customers to full multi-device advocates.
                  </p>

                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
                    {journeySteps.map((step, idx) => {
                      const isActive = activeJourneyStep === idx;
                      const isCompleted = idx < activeJourneyStep;
                      return (
                        <button
                          key={step.name}
                          onClick={() => setActiveJourneyStep(idx)}
                          className={`p-3 rounded-xl text-left border transition-all flex flex-col justify-between space-y-2 relative ${
                            isActive
                              ? "bg-[#1E40AF] text-white border-[#1E40AF] shadow-md shadow-[#1E40AF]/20 scale-102 z-10"
                              : isCompleted
                              ? "bg-white text-neutral-800 border-[#1E40AF]/20 hover:border-[#1E40AF]/40"
                              : "bg-neutral-50 text-neutral-500 border-neutral-200 opacity-70 hover:opacity-100"
                          }`}
                        >
                          {/* Completion Dot Indicator */}
                          {isCompleted && !isActive && (
                            <span className="absolute top-2 right-2 text-[10px] text-[#1E40AF]">✓</span>
                          )}

                          <div>
                            <div className="flex items-center justify-between">
                              <span className="text-xl">{step.icon}</span>
                              <span className="text-[9px] font-mono font-extrabold opacity-60">0{idx + 1}</span>
                            </div>
                            <h4 className="text-xs font-extrabold mt-2 leading-tight">{step.name}</h4>
                          </div>

                          <div className={`text-[9px] font-mono font-bold leading-tight ${isActive ? "text-rose-200" : "text-[#1E40AF]"}`}>
                            {step.goal}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Journey Active Step Detail Overlay */}
                  <div className="mt-4 bg-[#F5F7FF] p-4 rounded-xl border border-[#C026D3]/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">
                        Tactical Conversion Lever for: {journeySteps[activeJourneyStep].name}
                      </span>
                      <h4 className="text-sm font-extrabold text-[#1E40AF]">{journeySteps[activeJourneyStep].goal}</h4>
                      <p className="text-xs text-neutral-700 font-semibold leading-relaxed">
                        {journeySteps[activeJourneyStep].action}
                      </p>
                    </div>
                    <div className="bg-white px-3 py-2 rounded-lg border border-neutral-100 flex items-center space-x-3 shrink-0 shadow-sm">
                      <div className="text-center pr-3 border-r border-neutral-100">
                        <span className="text-[9px] font-bold text-neutral-400 uppercase block">Drop-off risk</span>
                        <span className="text-xs font-mono font-bold text-rose-600">
                          {activeJourneyStep === 0 ? "2%" : activeJourneyStep === 3 ? "42%" : "15%"}
                        </span>
                      </div>
                      <div className="text-center">
                        <span className="text-[9px] font-bold text-neutral-400 uppercase block">Est Revenue lift</span>
                        <span className="text-xs font-mono font-bold text-emerald-600">+$240m</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* MODULE 6: DECISION MATRIX TABLE */}
                <div className="bg-white p-5 rounded-2xl border border-[#C026D3]/10 shadow-sm overflow-x-auto">
                  <div className="flex items-center justify-between mb-4 pb-2 border-b border-neutral-100">
                    <div className="flex items-center space-x-2">
                      <Target className="w-4.5 h-4.5 text-[#1E40AF]" />
                      <h3 className="font-extrabold text-sm uppercase tracking-wider text-[#1E40AF]">
                        Enterprise BrandIQ Decision Matrix
                      </h3>
                    </div>
                    <span className="text-[10px] text-neutral-400 font-bold font-mono">BOARDROOM TARGETS</span>
                  </div>

                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-neutral-100 text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                        <th className="pb-2">Strategic Corporate Objective</th>
                        <th className="pb-2 text-center">Active Score</th>
                        <th className="pb-2 text-center">Target Score</th>
                        <th className="pb-2 text-center">Priority</th>
                        <th className="pb-2 text-center">Business Impact</th>
                        <th className="pb-2 text-center">Projected ROI</th>
                        <th className="pb-2 text-center">Implementation Status</th>
                      </tr>
                    </thead>
                    <tbody className="text-xs">
                      {decisionMatrix.map(item => (
                        <tr key={item.id} className="border-b border-neutral-50 hover:bg-neutral-50/50 transition-colors">
                          <td className="py-3 font-extrabold text-neutral-800">{item.objective}</td>
                          <td className="py-3 text-center">
                            <span className="font-mono font-bold text-[#1E40AF] bg-[#1E40AF]/5 px-2 py-0.5 rounded">
                              {item.current}%
                            </span>
                          </td>
                          <td className="py-3 text-center">
                            <div className="flex items-center justify-center space-x-1.5">
                              <input
                                type="number"
                                min={item.current}
                                max="100"
                                value={item.target}
                                onChange={(e) => updateMatrixTarget(item.id, parseInt(e.target.value) || item.current)}
                                className="w-12 text-center font-mono font-bold border border-neutral-200 rounded p-1 focus:outline-none focus:border-[#1E40AF]"
                              />
                              <span className="text-neutral-400 font-mono text-[10px]">%</span>
                            </div>
                          </td>
                          <td className="py-3 text-center">
                            <select
                              value={item.priority}
                              onChange={(e) => updateMatrixPriority(item.id, e.target.value)}
                              className="font-bold border border-neutral-200 rounded p-1 bg-white text-xs text-neutral-700 focus:outline-none focus:border-[#1E40AF]"
                            >
                              <option value="High">High</option>
                              <option value="Medium">Medium</option>
                              <option value="Low">Low</option>
                            </select>
                          </td>
                          <td className="py-3 text-center">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              item.impact === "Critical" ? "bg-rose-50 text-rose-700" :
                              item.impact === "High" ? "bg-amber-50 text-amber-700" :
                              "bg-neutral-100 text-neutral-700"
                            }`}>
                              {item.impact}
                            </span>
                          </td>
                          <td className="py-3 text-center font-mono font-bold text-neutral-800">{item.roi}</td>
                          <td className="py-3 text-center">
                            <select
                              value={item.status}
                              onChange={(e) => updateMatrixStatus(item.id, e.target.value)}
                              className="font-bold border border-neutral-200 rounded p-1 bg-white text-xs text-neutral-700 focus:outline-none focus:border-[#1E40AF]"
                            >
                              <option value="Proposed">Proposed</option>
                              <option value="Reviewing">Reviewing</option>
                              <option value="Planned">Planned</option>
                              <option value="Active">Active</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

              </motion.div>
            )}

            {/* ------------------------------------------------------------------
                TAB 2: STRATEGIC ALIGNMENT (SWOT & ROADMAP)
                ------------------------------------------------------------------ */}
            {activeTab === "strategy" && (
              <motion.div
                key="strategy-workspace"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                
                {/* Challenges & Opportunity definition */}
                <div className="bg-white p-5 rounded-2xl border border-[#C026D3]/10 shadow-sm">
                  <div className="flex items-center space-x-2 mb-3">
                    <AlertCircle className="w-4.5 h-4.5 text-[#1E40AF]" />
                    <h3 className="font-extrabold text-sm uppercase tracking-wider text-[#1E40AF]">
                      Organizational Obstacle & Scenario Parameters
                    </h3>
                  </div>
                  <p className="text-xs text-neutral-500 font-medium leading-relaxed mb-4">
                    The active business blockers defined here directly feed our Generative AI consulting server to deliver precise, tailored roadmap timelines and impact statistics.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-neutral-50 p-4 rounded-xl border border-neutral-100 space-y-2">
                      <span className="text-[10px] font-bold text-rose-700 uppercase tracking-widest block">Core Brand Challenge</span>
                      <p className="text-xs font-semibold text-neutral-700 leading-relaxed">
                        {customChallenge}
                      </p>
                    </div>
                    <div className="bg-[#F5F7FF] p-4 rounded-xl border border-[#C026D3]/5 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest block">Strategic Lever Objective</span>
                        <p className="text-xs font-semibold text-neutral-700 leading-relaxed mt-1">
                          Graduate single-device owner cohorts by establishing friction-free family bundles, trade-in passports, and active health motivation programs.
                        </p>
                      </div>
                      <div className="pt-2 border-t border-neutral-100 flex items-center justify-between text-[10px] font-bold text-neutral-400">
                        <span>METRIC SHIFT TARGET:</span>
                        <span className="text-emerald-600">+22.5% ECOSYSTEM INDEX</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* SWOT & Roadmap Timeline Split Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  
                  {/* MODULE 9: INTERACTIVE SWOT ANALYSIS GRID */}
                  <div className="lg:col-span-6 bg-white p-5 rounded-2xl border border-[#C026D3]/10 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4 pb-2 border-b border-neutral-100">
                        <div className="flex items-center space-x-2">
                          <Target className="w-4.5 h-4.5 text-[#1E40AF]" />
                          <h3 className="font-extrabold text-sm uppercase tracking-wider text-[#1E40AF]">
                            Interactive SWOT Strategy Grid
                          </h3>
                        </div>
                        <span className="text-[10px] text-neutral-400 font-bold font-mono">CLICK TO FOCUS</span>
                      </div>

                      {/* SWOT Grid quadrants */}
                      <div className="grid grid-cols-2 gap-3 mb-4">
                        
                        {/* STRENGTHS */}
                        <button
                          onClick={() => setSelectedSwotQuadrant("strengths")}
                          className={`p-3 rounded-xl text-left transition-all border ${
                            selectedSwotQuadrant === "strengths"
                              ? "bg-emerald-50/70 border-emerald-500/30 scale-102"
                              : "bg-neutral-50/50 border-neutral-200 opacity-85 hover:opacity-100"
                          }`}
                        >
                          <span className="text-[10px] font-mono font-extrabold text-emerald-700 block uppercase">S - STRENGTHS</span>
                          <span className="text-xs font-bold text-neutral-800 line-clamp-2">High Brand Continuity, Premium Hardware Margins, Customer Affluence</span>
                        </button>

                        {/* WEAKNESSES */}
                        <button
                          onClick={() => setSelectedSwotQuadrant("weaknesses")}
                          className={`p-3 rounded-xl text-left transition-all border ${
                            selectedSwotQuadrant === "weaknesses"
                              ? "bg-rose-50/70 border-rose-500/30 scale-102"
                              : "bg-neutral-50/50 border-neutral-200 opacity-85 hover:opacity-100"
                          }`}
                        >
                          <span className="text-[10px] font-mono font-extrabold text-rose-700 block uppercase">W - WEAKNESSES</span>
                          <span className="text-xs font-bold text-neutral-800 line-clamp-2">High Entry Barriers, Subscription Fatigue, Fragmented Services Packaging</span>
                        </button>

                        {/* OPPORTUNITIES */}
                        <button
                          onClick={() => setSelectedSwotQuadrant("opportunities")}
                          className={`p-3 rounded-xl text-left transition-all border ${
                            selectedSwotQuadrant === "opportunities"
                              ? "bg-amber-50/70 border-amber-500/30 scale-102"
                              : "bg-neutral-50/50 border-neutral-200 opacity-85 hover:opacity-100"
                          }`}
                        >
                          <span className="text-[10px] font-mono font-extrabold text-amber-700 block uppercase">O - OPPORTUNITIES</span>
                          <span className="text-xs font-bold text-neutral-800 line-clamp-2">Hardware-as-a-Service, Custom Wellness Programs, Multi-Tier Family Pass</span>
                        </button>

                        {/* THREATS */}
                        <button
                          onClick={() => setSelectedSwotQuadrant("threats")}
                          className={`p-3 rounded-xl text-left transition-all border ${
                            selectedSwotQuadrant === "threats"
                              ? "bg-neutral-100 border-neutral-400 scale-102"
                              : "bg-neutral-50/50 border-neutral-200 opacity-85 hover:opacity-100"
                          }`}
                        >
                          <span className="text-[10px] font-mono font-extrabold text-neutral-700 block uppercase">T - THREATS</span>
                          <span className="text-xs font-bold text-neutral-800 line-clamp-2">Antitrust Regulation, Competitor wearable pricing, Cyclical Replacement delays</span>
                        </button>

                      </div>

                      {/* Selected Quadrant Detail Editor */}
                      <div className="bg-neutral-50 p-4 rounded-xl border border-neutral-200 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-extrabold text-neutral-800 uppercase tracking-wide">
                            Focusing on: {selectedSwotQuadrant.toUpperCase()}
                          </span>
                          <span className="text-[10px] bg-white border border-neutral-200 text-neutral-500 px-1.5 py-0.5 rounded font-mono font-bold">
                            {swotData[selectedSwotQuadrant].length} Active Factors
                          </span>
                        </div>

                        <ul className="space-y-1.5 text-xs text-neutral-700 font-semibold leading-relaxed">
                          {swotData[selectedSwotQuadrant].map((item, index) => (
                            <li key={index} className="flex items-start justify-between space-x-2 bg-white p-2 rounded border border-neutral-100">
                              <span className="flex-1">{item}</span>
                              <button
                                onClick={() => handleRemoveSwot(selectedSwotQuadrant, index)}
                                className="text-neutral-300 hover:text-rose-600 transition-colors shrink-0 mt-0.5"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </li>
                          ))}
                        </ul>

                        {/* Add SWOT Factor form */}
                        <form onSubmit={handleAddSwot} className="flex items-center space-x-2 mt-2">
                          <input
                            type="text"
                            value={newSwotItem}
                            onChange={(e) => setNewSwotItem(e.target.value)}
                            className="flex-1 text-xs bg-white border border-neutral-200 rounded p-1.5 focus:outline-none focus:border-[#1E40AF] text-neutral-700 font-medium"
                            placeholder={`Add a custom strategic ${selectedSwotQuadrant.slice(0, -1)}...`}
                          />
                          <button
                            type="submit"
                            className="bg-[#1E40AF] hover:bg-[#C026D3] text-white rounded p-1.5 font-bold text-xs shadow transition-all"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </form>
                      </div>

                    </div>

                    <p className="text-[10px] text-neutral-400 italic pt-4">
                      *Tweak SWOT factors above to immediately feed the generative logic when creating report sheets.
                    </p>
                  </div>

                  {/* MODULE 10: STRATEGY ROADMAP */}
                  <div className="lg:col-span-6 bg-white p-5 rounded-2xl border border-[#C026D3]/10 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4 pb-2 border-b border-neutral-100">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4.5 h-4.5 text-[#1E40AF]" />
                          <h3 className="font-extrabold text-sm uppercase tracking-wider text-[#1E40AF]">
                            4-Quarter Strategic Roadmap
                          </h3>
                        </div>
                        <span className="text-[10px] text-neutral-400 font-bold font-mono">TIMELINE</span>
                      </div>

                      {/* Interactive roadmap nodes */}
                      <div className="space-y-4">
                        
                        {/* Q1 */}
                        <div className="relative pl-6 pb-2 border-l-2 border-[#1E40AF]/20">
                          <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-[#1E40AF]" />
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-mono font-extrabold text-[#1E40AF]">Q1 MILESTONE</span>
                            <span className="text-[10px] bg-[#1E40AF]/5 text-[#1E40AF] font-bold px-1.5 py-0.5 rounded uppercase">Continuity Audit</span>
                          </div>
                          <h4 className="text-xs font-extrabold text-neutral-800">Unified Apple Nexus Wallet Pass Integration</h4>
                          <p className="text-xs text-neutral-500 font-medium leading-normal mt-0.5">
                            Roll out iOS-level digital health and device status telemetry metrics inside unified wallet passport.
                          </p>
                        </div>

                        {/* Q2 */}
                        <div className="relative pl-6 pb-2 border-l-2 border-[#1E40AF]/20">
                          <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-[#1E40AF]" />
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-mono font-extrabold text-[#1E40AF]">Q2 MILESTONE</span>
                            <span className="text-[10px] bg-[#1E40AF]/5 text-[#1E40AF] font-bold px-1.5 py-0.5 rounded uppercase">Sales Bundling</span>
                          </div>
                          <h4 className="text-xs font-extrabold text-neutral-800">Hardware + Apple One Subscription Pilot</h4>
                          <p className="text-xs text-neutral-500 font-medium leading-normal mt-0.5">
                            Launch subscription tiers combining flagship device lease plans directly inside the standard Apple One plan.
                          </p>
                        </div>

                        {/* Q3 */}
                        <div className="relative pl-6 pb-2 border-l-2 border-[#1E40AF]/20">
                          <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-[#1E40AF]" />
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-mono font-extrabold text-[#1E40AF]">Q3 MILESTONE</span>
                            <span className="text-[10px] bg-[#1E40AF]/5 text-[#1E40AF] font-bold px-1.5 py-0.5 rounded uppercase">UX Prompts</span>
                          </div>
                          <h4 className="text-xs font-extrabold text-neutral-800">Context-Aware macOS / iPadOS Hand-off Coaching</h4>
                          <p className="text-xs text-neutral-500 font-medium leading-normal mt-0.5">
                            Introduce discrete notification prompts demonstrating cross-device Continuity features to single-device owners.
                          </p>
                        </div>

                        {/* Q4 */}
                        <div className="relative pl-6">
                          <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-[#1E40AF]" />
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-mono font-extrabold text-[#1E40AF]">Q4 MILESTONE</span>
                            <span className="text-[10px] bg-[#1E40AF]/5 text-[#1E40AF] font-bold px-1.5 py-0.5 rounded uppercase">Communities</span>
                          </div>
                          <h4 className="text-xs font-extrabold text-neutral-800">15 Localized 'Today at Apple' Collaboration Spaces</h4>
                          <p className="text-xs text-neutral-500 font-medium leading-normal mt-0.5">
                            Deploy high-end creative work stations inside select metros to drive community lock-in.
                          </p>
                        </div>

                      </div>
                    </div>

                    <div className="pt-4 border-t border-neutral-100 flex justify-end">
                      <button
                        onClick={triggerStrategyReport}
                        className="bg-gradient-to-r from-[#1E40AF] to-[#C026D3] text-white font-bold text-xs py-2 px-4 rounded-xl shadow-md hover:opacity-95 transition-all flex items-center space-x-1.5"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>Run AI Strategy Generation</span>
                      </button>
                    </div>

                  </div>
                </div>

              </motion.div>
            )}

            {/* ------------------------------------------------------------------
                TAB 3: MARKET INTELLIGENCE (Personas & Competitor analysis)
                ------------------------------------------------------------------ */}
            {activeTab === "intelligence" && (
              <motion.div
                key="intelligence-workspace"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                {/* Personas & Competitors Split Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  
                  {/* MODULE 3: ACTIVE CUSTOMER PERSONA DETAIL PROFILE */}
                  <div className="lg:col-span-5 bg-white p-5 rounded-2xl border border-[#C026D3]/10 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4 pb-2 border-b border-neutral-100">
                        <div className="flex items-center space-x-2">
                          <Users className="w-4.5 h-4.5 text-[#1E40AF]" />
                          <h3 className="font-extrabold text-sm uppercase tracking-wider text-[#1E40AF]">
                            Customer Segment Profile
                          </h3>
                        </div>
                        <span className="text-[10px] text-neutral-400 font-bold font-mono">PERSONA CARD</span>
                      </div>

                      <div className="flex items-center space-x-3 mb-4 bg-[#F5F7FF] p-3 rounded-xl border border-[#C026D3]/5">
                        <span className="text-3xl p-1.5 bg-white rounded-lg border border-neutral-100 shadow-sm">
                          {selectedPersona.icon}
                        </span>
                        <div>
                          <h4 className="text-sm font-extrabold text-[#1E40AF]">{selectedPersona.name}</h4>
                          <p className="text-xs text-neutral-500 font-medium">{selectedPersona.role}</p>
                        </div>
                      </div>

                      {/* Persona Bio Details */}
                      <div className="space-y-4 text-xs">
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">Executive Summary</span>
                          <p className="text-neutral-700 font-semibold leading-relaxed">
                            {selectedPersona.description}
                          </p>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">Ecosystem Anchor Hardware</span>
                          <div className="flex items-center space-x-2 bg-neutral-50 p-2 rounded border border-neutral-100">
                            <Smartphone className="w-4 h-4 text-[#1E40AF]" />
                            <span className="font-bold text-neutral-800">{selectedPersona.coreDevice}</span>
                          </div>
                        </div>

                        {/* Active Owned Products */}
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">Owned Ecosystem Products</span>
                          <div className="flex flex-wrap gap-1.5 pt-0.5">
                            {selectedPersona.ecosystemProducts.map(prod => (
                              <span key={prod} className="bg-white border border-neutral-200 text-neutral-600 px-2 py-0.5 rounded font-bold text-[10px]">
                                {prod}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Pain Points */}
                        <div className="space-y-1.5">
                          <span className="text-[10px] font-bold text-rose-700 uppercase tracking-widest block">Ecosystem Leak Pain Points</span>
                          <div className="space-y-1">
                            {selectedPersona.painPoints.map((pain, idx) => (
                              <div key={idx} className="flex items-start space-x-1.5 font-semibold text-neutral-600 leading-normal">
                                <span className="text-rose-500 font-bold shrink-0">•</span>
                                <span>{pain}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Opportunity lever */}
                        <div className="space-y-1 bg-[#F5F7FF] p-3 rounded-xl border border-[#C026D3]/5">
                          <span className="text-[10px] font-bold text-[#1E40AF] uppercase tracking-widest block">Ecosystem Opportunity Lever</span>
                          <p className="text-[#1E40AF] font-extrabold leading-relaxed mt-0.5">
                            {selectedPersona.opportunity}
                          </p>
                        </div>
                      </div>

                    </div>

                    <div className="pt-4 border-t border-neutral-100 flex items-center justify-between text-[10px] font-bold text-neutral-400">
                      <span>LOAD METRIC PRESETS:</span>
                      <div className="flex items-center space-x-2">
                        {CUSTOMER_PERSONAS.map(p => (
                          <button
                            key={p.id}
                            onClick={() => handlePersonaChange(p)}
                            className={`w-6 h-6 rounded flex items-center justify-center border text-xs ${
                              selectedPersona.id === p.id ? "bg-[#1E40AF] text-white border-[#1E40AF]" : "bg-white border-neutral-200 hover:bg-neutral-50"
                            }`}
                          >
                            {p.icon}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* MODULE 8: COMPETITOR INDEX ANALYSIS */}
                  <div className="lg:col-span-7 bg-white p-5 rounded-2xl border border-[#C026D3]/10 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4 pb-2 border-b border-neutral-100">
                        <div className="flex items-center space-x-2">
                          <BarChart2 className="w-4.5 h-4.5 text-[#1E40AF]" />
                          <h3 className="font-extrabold text-sm uppercase tracking-wider text-[#1E40AF]">
                            Competitor Index Intelligence
                          </h3>
                        </div>
                        <span className="text-[10px] text-neutral-400 font-bold font-mono">MARKET COMPARE</span>
                      </div>

                      {/* Radar Chart */}
                      <div className="w-full h-64 flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                          <RadarChart cx="50%" cy="50%" outerRadius="75%" data={COMPETITOR_METRICS}>
                            <PolarGrid stroke="#f3f4f6" />
                            <PolarAngleAxis dataKey="subject" tick={{ fill: '#4b5563', fontSize: 10, fontWeight: 'bold' }} />
                            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#9ca3af', fontSize: 9 }} />
                            <Radar name="Apple" dataKey="Apple" stroke="#1E40AF" fill="#1E40AF" fillOpacity={0.15} strokeWidth={2} />
                            <Radar name="Samsung" dataKey="Samsung" stroke="#2563eb" fill="#2563eb" fillOpacity={0.05} strokeWidth={1} />
                            <Radar name="Nike" dataKey="Nike" stroke="#171717" fill="#171717" fillOpacity={0.05} strokeWidth={1} />
                            <Tooltip />
                            <Legend wrapperStyle={{ fontSize: '11px', fontWeight: 'bold' }} />
                          </RadarChart>
                        </ResponsiveContainer>
                      </div>

                      {/* Comparison Progress bars & Gaps Table */}
                      <div className="space-y-3 mt-4">
                        <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">Strategic Gaps Matrix</span>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                          <div className="bg-neutral-50 p-2.5 rounded-lg border border-neutral-100 space-y-1.5">
                            <div className="flex items-center justify-between font-bold text-neutral-700">
                              <span>Apple Lock-in Index</span>
                              <span className="font-mono text-[#1E40AF]">96%</span>
                            </div>
                            <div className="w-full bg-neutral-200 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-[#1E40AF] h-full rounded-full" style={{ width: "96%" }} />
                            </div>
                          </div>

                          <div className="bg-neutral-50 p-2.5 rounded-lg border border-neutral-100 space-y-1.5">
                            <div className="flex items-center justify-between font-bold text-neutral-700">
                              <span>Samsung Price Score</span>
                              <span className="font-mono text-blue-600">85%</span>
                            </div>
                            <div className="w-full bg-neutral-200 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-blue-600 h-full rounded-full" style={{ width: "85%" }} />
                            </div>
                          </div>

                          <div className="bg-neutral-50 p-2.5 rounded-lg border border-neutral-100 space-y-1.5">
                            <div className="flex items-center justify-between font-bold text-neutral-700">
                              <span>Nike Community Score</span>
                              <span className="font-mono text-neutral-900">95%</span>
                            </div>
                            <div className="w-full bg-neutral-200 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-neutral-900 h-full rounded-full" style={{ width: "95%" }} />
                            </div>
                          </div>
                        </div>

                      </div>

                    </div>

                    <p className="text-[10px] text-neutral-400 font-semibold font-mono pt-4 border-t border-neutral-100">
                      *DATA GENERATED ON INTEGRATIVE INDUSTRY INDEX MODELLING (DELOITTE 2026 AUDIT)
                    </p>
                  </div>
                </div>

                {/* MODULE 7: AI SENTIMENT ANALYSIS & FOCUS GROUPS */}
                <div className="bg-white p-5 rounded-2xl border border-[#C026D3]/10 shadow-sm">
                  <div className="flex items-center justify-between mb-4 pb-2 border-b border-neutral-100">
                    <div className="flex items-center space-x-2">
                      <Sparkles className="w-4.5 h-4.5 text-[#1E40AF]" />
                      <h3 className="font-extrabold text-sm uppercase tracking-wider text-[#1E40AF]">
                        AI Sentiment Analysis & Focus Group Audit
                      </h3>
                    </div>
                    <span className="text-[10px] text-neutral-400 font-bold font-mono">SOCIAL TELEMETRY</span>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    
                    {/* Sentiment breakdown donut */}
                    <div className="lg:col-span-4 bg-neutral-50 p-4 rounded-xl border border-neutral-100 flex flex-col items-center justify-center">
                      <span className="text-xs font-bold text-neutral-500 mb-2 uppercase tracking-wide">Brand Net Sentiment</span>
                      <div className="w-full h-40 flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={[
                                { name: "Positive", value: sentimentResult?.positiveSentiment || 68, color: "#10b981" },
                                { name: "Neutral", value: sentimentResult?.neutralSentiment || 20, color: "#9ca3af" },
                                { name: "Negative", value: sentimentResult?.negativeSentiment || 12, color: "#ef4444" }
                              ]}
                              innerRadius={45}
                              outerRadius={65}
                              paddingAngle={4}
                              dataKey="value"
                            >
                              <Cell fill="#10b981" />
                              <Cell fill="#9ca3af" />
                              <Cell fill="#ef4444" />
                            </Pie>
                            <Tooltip />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="flex items-center space-x-4 text-[10px] font-bold mt-2">
                        <span className="text-emerald-600">● Positive: {sentimentResult?.positiveSentiment || 68}%</span>
                        <span className="text-neutral-500">● Neutral: {sentimentResult?.neutralSentiment || 20}%</span>
                        <span className="text-rose-600">● Negative: {sentimentResult?.negativeSentiment || 12}%</span>
                      </div>
                    </div>

                    {/* Topic frequencies and sentiment insights */}
                    <div className="lg:col-span-8 flex flex-col justify-between space-y-4">
                      
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">Hot Discussion Topics</span>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                          {(sentimentResult?.topicFrequencies || []).map((topic, idx) => (
                            <div key={idx} className="bg-white p-2.5 rounded-lg border border-neutral-100 flex items-center justify-between">
                              <span className="font-bold text-neutral-800">{topic.topic}</span>
                              <div className="flex items-center space-x-2">
                                <span className="font-mono text-neutral-500 font-bold">{topic.frequency} focus</span>
                                <span className={`px-1.5 py-0.5 rounded text-[9px] font-extrabold ${
                                  topic.sentiment.includes("Positive") ? "bg-emerald-50 text-emerald-600" :
                                  topic.sentiment.includes("Negative") ? "bg-rose-50 text-rose-600" :
                                  "bg-neutral-100 text-neutral-600"
                                }`}>
                                  {topic.sentiment}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="bg-[#F5F7FF] p-4 rounded-xl border border-[#C026D3]/5 space-y-1">
                        <span className="text-[10px] font-bold text-[#1E40AF] uppercase tracking-widest block">AI Sentiment Analyst Insight</span>
                        <p className="text-xs text-[#1E40AF] font-semibold leading-relaxed">
                          {sentimentResult?.aiSentimentInsight || "No analysis available. Run metrics."}
                        </p>
                      </div>

                    </div>
                  </div>
                </div>

              </motion.div>
            )}
          </AnimatePresence>

        </main>
      </div>

      {/* ------------------------------------------------------------------
          MODULE 11: AI STRATEGY REPORT OVERLAY / MODAL
          ------------------------------------------------------------------ */}
      <AnimatePresence>
        {showStrategyModal && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-900/40 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#F5F7FF] rounded-2xl w-full max-w-4xl shadow-2xl border border-[#C026D3]/20 flex flex-col overflow-hidden max-h-[90vh]"
            >
              
              {/* Report Header */}
              <div className="bg-gradient-to-r from-[#1E40AF] to-[#C026D3] text-white p-6 flex items-center justify-between shrink-0">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                    <Apple className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-widest opacity-80 block font-bold">Confidential Strategy Document</span>
                    <h3 className="text-lg font-black tracking-tight">Apple BrandIQ Boardroom Strategic Report</h3>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => {
                      // Simulated PDF Print
                      window.print();
                    }}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all text-white"
                    title="Print Strategic Audit"
                  >
                    <Printer className="w-4.5 h-4.5" />
                  </button>
                  <button
                    onClick={() => {
                      // Simulated Download File
                      const element = document.createElement("a");
                      const file = new Blob([JSON.stringify(aiStrategyResult, null, 2)], { type: 'text/plain' });
                      element.href = URL.createObjectURL(file);
                      element.download = "Apple_BrandIQ_Executive_Strategy.json";
                      document.body.appendChild(element);
                      element.click();
                      document.body.removeChild(element);
                    }}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all text-white"
                    title="Download Data"
                  >
                    <Download className="w-4.5 h-4.5" />
                  </button>
                  <button
                    onClick={() => setShowStrategyModal(false)}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Report Document Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                
                {isGeneratingStrategy ? (
                  <div className="h-64 flex flex-col items-center justify-center space-y-3">
                    <Loader2 className="w-8 h-8 text-[#1E40AF] animate-spin" />
                    <span className="text-sm font-bold text-[#1E40AF] uppercase tracking-wider animate-pulse">
                      Synthesizing Strategy via McKinsey / Deloitte AI Assistant...
                    </span>
                    <p className="text-xs text-neutral-500 max-w-sm text-center font-medium leading-relaxed">
                      Please wait. We are optimizing Apple One pricing parameters, ecosystem trade-in passports, and active health metric conversion funnels.
                    </p>
                  </div>
                ) : aiStrategyResult ? (
                  <div className="space-y-6 font-sans text-neutral-800">
                    
                    {/* Executive Summary Card */}
                    <div className="bg-white p-5 rounded-xl border border-[#C026D3]/10 shadow-sm space-y-2">
                      <span className="text-[10px] font-bold text-[#1E40AF] uppercase tracking-widest block border-b border-neutral-100 pb-1">
                        I. Executive Strategic Summary
                      </span>
                      <p className="text-xs font-semibold text-neutral-700 leading-relaxed">
                        {aiStrategyResult.executiveSummary}
                      </p>
                    </div>

                    {/* Identified Top Issues */}
                    <div className="space-y-3">
                      <span className="text-[10px] font-bold text-rose-700 uppercase tracking-widest block border-b border-neutral-100 pb-1">
                        II. Core Ecosystem Friction Blocker Points
                      </span>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {aiStrategyResult.topIssues.map((issue, idx) => (
                          <div key={idx} className="bg-white p-4 rounded-xl border border-neutral-100 shadow-sm space-y-1.5">
                            <div className="w-6 h-6 rounded-full bg-rose-50 text-rose-700 font-mono font-bold flex items-center justify-center text-xs">
                              {idx + 1}
                            </div>
                            <p className="text-xs font-bold text-neutral-800 leading-relaxed">
                              {issue}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Strategic Recommendations table */}
                    <div className="space-y-3">
                      <span className="text-[10px] font-bold text-[#1E40AF] uppercase tracking-widest block border-b border-neutral-100 pb-1">
                        III. Customized Brand & Adoption Recommendations
                      </span>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {aiStrategyResult.recommendations.map((rec, idx) => (
                          <div key={idx} className="bg-white p-4 rounded-xl border border-neutral-100 shadow-sm flex flex-col justify-between space-y-3 card-shadow">
                            <div className="space-y-1">
                              <span className="text-[9px] font-mono font-bold text-[#1E40AF] uppercase tracking-wider block">Rec 0{idx + 1}</span>
                              <h4 className="text-xs font-black text-neutral-800 leading-tight">{rec.title}</h4>
                              <p className="text-[11px] text-neutral-500 font-medium leading-relaxed">{rec.description}</p>
                            </div>
                            <div className="border-t border-neutral-50 pt-2 flex items-center justify-between text-[10px] font-mono font-bold">
                              <span className="text-neutral-400">Projected ROI:</span>
                              <span className="text-emerald-600">{rec.roi}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Quarter-by-Quarter Roadmap */}
                    <div className="space-y-3">
                      <span className="text-[10px] font-bold text-[#1E40AF] uppercase tracking-widest block border-b border-neutral-100 pb-1">
                        IV. Actionable Implementation Timeline
                      </span>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                        {aiStrategyResult.timeline.map((item, idx) => (
                          <div key={idx} className="bg-white p-3.5 rounded-xl border border-[#C026D3]/5 shadow-sm space-y-1 relative">
                            <span className="text-lg font-black text-[#1E40AF] absolute top-2 right-3 opacity-15">{item.quarter}</span>
                            <span className="text-[9px] font-mono font-extrabold text-[#1E40AF] block">{item.focus.toUpperCase()}</span>
                            <h4 className="text-xs font-bold text-neutral-800 leading-tight">{item.title}</h4>
                            <p className="text-[10px] text-neutral-500 font-medium leading-normal pt-1">{item.deliverable}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Projections Card */}
                    <div className="bg-[#F5F7FF] p-4 rounded-xl border border-[#C026D3]/10 space-y-1">
                      <span className="text-[10px] font-bold text-[#1E40AF] uppercase tracking-widest block">
                        V. Projected Financial Churn Mitigation Impact
                      </span>
                      <p className="text-xs font-black text-[#1E40AF] leading-relaxed">
                        {aiStrategyResult.financialProjection}
                      </p>
                    </div>

                  </div>
                ) : (
                  <div className="text-center py-12 text-neutral-500">
                    No strategic report data fetched. Click "Run AI Strategy Generation" to evaluate metrics.
                  </div>
                )}

              </div>

              {/* Report Footer */}
              <div className="bg-neutral-50 p-4 border-t border-neutral-100 flex justify-between items-center shrink-0">
                <span className="text-[9px] font-mono text-neutral-400">SYSTEM STENCIL ID: AAPL-CORP-INTEL-2026</span>
                <button
                  onClick={() => setShowStrategyModal(false)}
                  className="bg-[#1E40AF] hover:bg-[#C026D3] text-white font-bold text-xs py-1.5 px-4 rounded-xl shadow-md transition-all"
                >
                  Close Document
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
