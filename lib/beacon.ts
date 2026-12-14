// Beacon: the questions, and what the scoring backends send back.
// Both Beacon (free) and Beacon Pro ask exactly the same questions; the answer
// strings are the backend's contract, so don't reword the options.

export type Variant = "free" | "pro";

export const BACKEND: Record<Variant, string> = {
  free: "https://beamx-scorecard.onrender.com",
  pro: "https://beamx-scorecard-v2.onrender.com",
};
export const WAKE: Record<Variant, string> = {
  free: "/api/wake-scorecard-backend",
  pro: "/api/wake-scorecard-v2-backend",
};

export type Question = { name: string; label: string; options: string[]; help?: string };
export type Step = { title: string; intro: string; questions: Question[] };

export const PROFILE_QUESTIONS: Question[] = [
  {
    name: "industry",
    label: "Industry",
    options: ["Retail/Trade", "Food & Beverage", "Professional Services", "Beauty & Personal Care", "Logistics & Transportation", "Manufacturing/Production", "Hospitality", "Construction/Trades", "Healthcare Services", "Education/Training", "Agriculture", "Other"],
  },
  { name: "yearsInBusiness", label: "Years in business", options: ["Less than 1 year", "1-3 years", "3-5 years", "5-10 years", "10+ years"] },
];

export const STEPS: Step[] = [
  {
    title: "Financial health",
    intro: "How your business manages cash, profit and getting paid.",
    questions: [
      { name: "cashFlow", label: "What's your cash flow like?", options: ["Consistent surplus", "Breaking even", "Unpredictable (some surplus, some deficit)", "Burning cash consistently", "Don't know"] },
      { name: "profitMargin", label: "What's your profit margin?", options: ["30%+", "20-30%", "10-20%", "5-10%", "Less than 5% or negative", "Don't know"] },
      { name: "cashRunway", label: "If revenue stopped today, how long could you keep going?", options: ["6+ months", "3-6 months", "1-3 months", "Less than 1 month", "Would close immediately"] },
      { name: "paymentSpeed", label: "How fast do customers pay you?", options: ["Same day (cash/instant)", "1-7 days", "8-30 days", "31-60 days", "60+ days"] },
    ],
  },
  {
    title: "Customer strength",
    intro: "Loyalty, how customers find you, and pricing power.",
    questions: [
      { name: "repeatCustomerRate", label: "What share of customers come back?", options: ["70%+ repeat customers", "50-70% repeat", "30-50% repeat", "10-30% repeat", "Less than 10% repeat"] },
      { name: "acquisitionChannel", label: "How do most customers find you?", options: ["Referrals/word-of-mouth", "Walk-ins/location visibility", "Organic social media", "Repeat business relationships", "Paid advertising", "Cold outreach", "Don't know"] },
      { name: "pricingPower", label: "If you raised prices 10% today, what would happen?", options: ["Tested increases successfully", "Most customers would stay", "Some would leave but still profitable", "Would lose most customers", "Don't know"] },
    ],
  },
  {
    title: "Operations",
    intro: "How well the business runs when you're not in the room.",
    questions: [
      { name: "founderDependency", label: "How long can the business run without you?", options: ["Runs 2+ weeks without me", "Can step away 1 week", "2-3 days max", "Can't miss even 1 day", "Must be there daily"] },
      { name: "processDocumentation", label: "How are your processes documented?", options: ["Comprehensive written processes", "Some key processes documented", "Trained others, mostly in my head", "Everything in my head only", "No consistent processes"] },
      { name: "inventoryTracking", label: "How do you track inventory?", options: ["Digital real-time system", "Regular manual/spreadsheet", "Weekly physical count", "Only when running low", "Don't track", "Not applicable (service business)"] },
    ],
  },
  {
    title: "Knowing your numbers",
    intro: "How well you understand the money behind the business.",
    questions: [
      { name: "expenseAwareness", label: "How well do you know your monthly expenses?", options: ["Know exact amounts and percentages", "Know roughly", "General idea", "Would have to look up", "No idea"] },
      { name: "profitPerProduct", label: "Do you know which products or services make the most profit?", options: ["Know margins on each offering", "Good sense of what's profitable", "Know revenue only, not profit", "Haven't analyzed", "All seem about the same"] },
      { name: "pricingStrategy", label: "How do you set your prices?", options: ["Cost + margin + market research", "Match competitors", "Cost + markup (no market analysis)", "What feels right", "No strategy"] },
    ],
  },
  {
    title: "Growth and resilience",
    intro: "Where the business is heading, and what it's exposed to.",
    questions: [
      { name: "businessTrajectory", label: "How is revenue trending year on year?", options: ["Growing 20%+", "Growing 5-20%", "Stable (±5%)", "Declining 5-20%", "Declining 20%+", "Less than 1 year old"] },
      { name: "revenueDiversification", label: "How many income streams do you have?", options: ["4+ streams/customer types", "2-3 streams", "Primary + side income", "Single product/customer type", "Dependent on 1-2 major customers"] },
      { name: "digitalPayments", label: "What share of payments are digital?", options: ["80%+ digital", "50-80% digital", "20-50% digital", "Less than 20% digital"] },
      { name: "formalRegistration", label: "Is the business formally registered?", options: ["Fully registered and tax compliant", "Registered, behind on taxes", "In process of registering", "Not registered"] },
      { name: "infrastructure", label: "How reliable are your power, internet and supplies?", options: ["Consistent power/internet/supply", "Mostly reliable with backups", "Frequent disruptions", "Major challenges daily"] },
      { name: "bankingRelationship", label: "What's your relationship with banks?", options: ["Strong, accessed loans/credit", "Accounts but no credit", "Minimal interaction", "No bank relationship"] },
    ],
  },
  {
    title: "Your biggest challenge",
    intro: "This shapes the advice you get, so pick what matters most right now.",
    questions: [
      { name: "primaryPainPoint", label: "What's your biggest challenge right now?", options: ["Getting more customers/sales", "Managing cash flow/getting paid", "Hiring or managing staff", "Keeping costs under control", "Too busy/overwhelmed", "Inconsistent quality/delivery", "Don't know where to focus", "Competition/market changes", "Actually doing well, want to optimize"] },
    ],
  },
];

export const ALL_FIELDS = ["fullName", "email", "businessName", ...PROFILE_QUESTIONS.map((q) => q.name), ...STEPS.flatMap((s) => s.questions.map((q) => q.name))];

export type CategoryResult = { score: number; max: number; grade: string; percentage: number; insights?: string[] };
export type CategoryKey = "financial_health" | "customer_strength" | "operational_maturity" | "financial_intelligence" | "growth_resilience";

export const CATEGORIES: { key: CategoryKey; label: string }[] = [
  { key: "financial_health", label: "Financial health" },
  { key: "customer_strength", label: "Customer strength" },
  { key: "operational_maturity", label: "Operations" },
  { key: "financial_intelligence", label: "Knowing your numbers" },
  { key: "growth_resilience", label: "Growth and resilience" },
];

export type BeaconResult = {
  total_score: number;
  readiness_level: string;
  breakdown: Record<CategoryKey, CategoryResult>;
  flags: { critical: string[]; opportunities: string[] };
  advisory: string;
  context: { industry: string; yearsInBusiness: string; primaryPainPoint: string; businessName: string };
  email_sent?: boolean;
};
