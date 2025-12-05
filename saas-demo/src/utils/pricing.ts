export interface PricingPlan {
  id: string;
  name: string;
  basePrice: number;
  features: string[];
}

export const plans: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    basePrice: 29,
    features: ["5 Projects", "10GB Storage", "Email Support"],
  },
  {
    id: "pro",
    name: "Pro",
    basePrice: 79,
    features: ["Unlimited Projects", "100GB Storage", "Priority Support", "API Access"],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    basePrice: 199,
    features: ["Everything in Pro", "Dedicated Account Manager", "Custom Integrations", "SLA"],
  },
];

// ❌ BROKEN: This function has a bug - returns undefined
export function formatPrice(price: number): string {
  return undefined as unknown as string;
}

// ✅ FIXED VERSION (uncomment to fix):
// export function formatPrice(price: number): string {
//   return `$${price}`;
// }
