import { useState } from "react";
import { motion } from "framer-motion";

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  const plans = [
    {
      name: "Basic",
      monthly: 999,
      yearly: 7999,
      features: ["Gym Access", "1 Trainer Support", "Basic Equipment"],
    },
    {
      name: "Standard",
      monthly: 1999,
      yearly: 15999,
      features: [
        "All Basic Features",
        "Personal Trainer",
        "Diet Plan",
        "Cardio Program",
      ],
      popular: true,
    },
    {
      name: "Premium",
      monthly: 2999,
      yearly: 24999,
      features: [
        "All Standard Features",
        "24/7 Access",
        "Advanced Equipment",
        "1-on-1 Coaching",
      ],
    },
  ];

  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-4xl font-bold mb-4">Membership Plans</h2>
        <p className="text-gray-400 mb-8">
          Choose the plan that fits your fitness journey
        </p>

        {/* Toggle */}
        <div className="flex justify-center mb-12">
          <div className="bg-gray-800 p-1 rounded-full flex">
            <button
              onClick={() => setYearly(false)}
              className={`px-6 py-2 rounded-full transition ${
                !yearly ? "bg-sky-500 text-white" : "text-gray-300"
              }`}
            >
              Monthly
            </button>

            <button
              onClick={() => setYearly(true)}
              className={`px-6 py-2 rounded-full transition ${
                yearly ? "bg-indigo-600 text-white" : "text-gray-300"
              }`}
            >
              Yearly
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid gap-10 md:grid-cols-3">
          {plans.map((plan, index) => {
            const price = yearly ? plan.yearly : plan.monthly;

            return (
              <motion.div
                key={index}
                className={`relative p-8 rounded-2xl transition-all duration-300
                ${
                  plan.popular
                    ? "bg-gradient-to-b from-sky-500 to-indigo-600 scale-105 shadow-2xl"
                    : "bg-gray-900 hover:scale-105 hover:shadow-sky-500/40 shadow-lg"
                }`}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.07 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <span className="absolute top-4 right-4 bg-white text-black text-xs px-3 py-1 rounded-full font-semibold">
                    Most Popular
                  </span>
                )}

                <h3 className="text-2xl font-semibold mb-4">{plan.name}</h3>

                <p className="text-4xl font-bold mb-6">
                  ₹{price}
                  <span className="text-sm text-gray-200">
                    {yearly ? " /year" : " /month"}
                  </span>
                </p>

                <ul className="space-y-3 mb-6">
                  {plan.features.map((item, i) => (
                    <li key={i} className="text-sm">
                      ✔ {item}
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 
                  cursor-pointer active:scale-95
                  ${
                    plan.popular
                      ? "bg-black text-white hover:bg-gray-800"
                      : "bg-sky-500 hover:bg-sky-600"
                  }`}
                >
                  Join Now
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
