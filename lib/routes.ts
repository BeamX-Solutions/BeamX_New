// Every page that belongs in the sitemap. Add new pages here.
// Pages left out on purpose: /404 and any noindex page (none yet).
export const ROUTES: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/orbit", priority: 0.9, changeFrequency: "monthly" },
  { path: "/consulting", priority: 0.9, changeFrequency: "monthly" },
  { path: "/consulting/business-reporting", priority: 0.8, changeFrequency: "monthly" },
  { path: "/consulting/marketing-plan-workshop", priority: 0.7, changeFrequency: "monthly" },
  { path: "/platform", priority: 0.9, changeFrequency: "monthly" },
  { path: "/platform/beacon", priority: 0.8, changeFrequency: "monthly" },
  { path: "/platform/beacon/assessment", priority: 0.7, changeFrequency: "monthly" },
  { path: "/platform/beacon/pro", priority: 0.7, changeFrequency: "monthly" },
  { path: "/platform/loan-approval-model", priority: 0.6, changeFrequency: "monthly" },
  { path: "/work", priority: 0.8, changeFrequency: "monthly" },
  { path: "/foundation", priority: 0.7, changeFrequency: "monthly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/whitepaper", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
];
