import PricingCard from "@/components/PricingCard";
import { plans } from "@/utils/pricing";

export default function Home() {
  return (
    <div id="app-container" className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <header id="header" className="py-6 px-8">
        <nav id="nav" className="max-w-6xl mx-auto flex items-center justify-between">
          <div id="logo" className="text-2xl font-bold text-blue-600">
            CloudFlow
          </div>
          <div id="nav-links" className="flex gap-6 text-gray-600">
            <a href="#" className="hover:text-blue-600">Features</a>
            <a href="#" className="hover:text-blue-600">Pricing</a>
            <a href="#" className="hover:text-blue-600">Docs</a>
          </div>
        </nav>
      </header>

      <main id="main" className="max-w-6xl mx-auto px-8 py-16">
        <section id="hero" className="text-center mb-20">
          <h1 id="hero-title" className="text-5xl font-extrabold text-gray-900 mb-4">
            Scale Your Business with CloudFlow
          </h1>
          <p id="hero-subtitle" className="text-xl text-gray-600 max-w-2xl mx-auto">
            The all-in-one platform for teams who want to ship faster
          </p>
        </section>

        <section id="pricing-section" className="mb-20">
          <h2 id="pricing-title" className="text-3xl font-bold text-center text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p id="pricing-subtitle" className="text-gray-600 text-center mb-12">
            Choose the plan that works for you
          </p>

          <div id="pricing-grid" className="grid md:grid-cols-3 gap-8 items-center">
            {plans.map((plan) => (
              <PricingCard
                key={plan.id}
                plan={plan}
                isPopular={plan.id === "pro"}
              />
            ))}
          </div>
        </section>
      </main>

      <footer id="footer" className="py-8 text-center text-gray-500">
        <p id="footer-text">&copy; 2024 CloudFlow. All rights reserved.</p>
      </footer>
    </div>
  );
}
