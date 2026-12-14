"use client";

import { useEffect, useState } from "react";

// The site is static, so the build year is baked into the HTML. This swaps in
// the visitor's current year once the page loads, so it never goes stale.
export function Year({ built }: { built: number }) {
  const [year, setYear] = useState(built);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <>{year}</>;
}
