import { PricingPlan, formatPrice } from "@/utils/pricing";

interface PricingCardProps {
  plan: PricingPlan;
  isPopular?: boolean;
}

export default function PricingCard({ plan, isPopular }: PricingCardProps) {
  const displayPrice = formatPrice(plan.basePrice);

  return (
    <div
      id={`pricing-card-${plan.id}`}
      className={`relative rounded-2xl p-8 ${
        isPopular
          ? "bg-gradient-to-b from-blue-600 to-blue-700 text-white scale-105 shadow-2xl"
          : "bg-white border border-gray-200 shadow-lg"
      }`}
    >
      {isPopular && (
        <span
          id="popular-badge"
          className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-black text-sm font-bold px-4 py-1 rounded-full"
        >
          Most Popular
        </span>
      )}

      <h3
        id={`plan-name-${plan.id}`}
        className={`text-2xl font-bold mb-2 ${isPopular ? "text-white" : "text-gray-900"}`}
      >
        {plan.name}
      </h3>

      <div id={`plan-price-${plan.id}`} className="mb-6">
        <span className="text-5xl font-extrabold">{displayPrice}</span>
        <span className={`text-lg ${isPopular ? "text-blue-200" : "text-gray-500"}`}>/month</span>
      </div>

      <ul id={`plan-features-${plan.id}`} className="space-y-3 mb-8">
        {plan.features.map((feature, index) => (
          <li key={index} className="flex items-center gap-2">
            <svg
              className={`w-5 h-5 ${isPopular ? "text-blue-200" : "text-green-500"}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className={isPopular ? "text-blue-100" : "text-gray-600"}>{feature}</span>
          </li>
        ))}
      </ul>

      <button
        id={`plan-cta-${plan.id}`}
        className={`w-full py-3 px-6 rounded-xl font-semibold transition-all ${
          isPopular
            ? "bg-white text-blue-600 hover:bg-blue-50"
            : "bg-blue-600 text-white hover:bg-blue-700"
        }`}
      >
        Get Started
      </button>
    </div>
  );
}
