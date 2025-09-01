"use client"
import React from "react";
import { useRouter } from "next/navigation";
const Pricing = () => {
const router = useRouter();

    const handleNavigate = () => {
        router.push("/contact");
    };

    const pricingPlans = [
        {
            name: "Starter",
            description: "Perfect for up to 30 users.",
            price: "$499/month",
            features: [
                "Up to 30 users",
                "Basic mentoring features",
                "Email support",
                "Monthly reports"
            ]
        },
        {
            name: "Growth",
            description: "Perfect for up to 100 users",
            price: "$1,499/month",
            features: [
                "Up to 100 users",
                "Advanced matching algorithms",
                "Priority support",
                "Custom integrations",
                "Analytics dashboard"
            ],
            popular: true
        },
        {
            name: "Enterprise",
            description: "Best for more than 100 users",
            price: "Get in touch",
            features: [
                "Unlimited users",
                "Custom features",
                "Dedicated support",
                "Advanced analytics",
                "White-label options"
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-primary text-[#FCFCFC] flex flex-col">
            <main className="flex-grow flex flex-col items-center justify-center py-16 px-4">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">Pricing Plans</h1>
                    <p className="text-lg text-gray-200 max-w-2xl mx-auto">
                        Choose the plan that fits your needs. Upgrade, downgrade, or cancel anytime.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
                    {pricingPlans.map((plan, index) => (
                        <div 
                            key={index}
                            className={`bg-white text-black rounded-xl shadow-lg p-8 flex flex-col relative transform transition-all duration-300 hover:scale-105 hover:shadow-xl ${
                                plan.popular ? 'ring-4 ring-blue-500 ring-opacity-50' : ''
                            }`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                                    <span className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                                        Most Popular
                                    </span>
                                </div>
                            )}

                            <div className="flex-grow">
                                <h2 className="text-2xl font-bold mb-4 text-center">{plan.name}</h2>
                                <p className="text-gray-600 mb-6 text-center">{plan.description}</p>
                                
                                <div className="text-center mb-8">
                                    <span className="text-4xl font-bold text-primary">
                                        {plan.price}
                                    </span>
                                </div>

                                <ul className="space-y-3 mb-8">
                                    {plan.features.map((feature, featureIndex) => (
                                        <li key={featureIndex} className="flex items-center">
                                            <svg 
                                                className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" 
                                                fill="currentColor" 
                                                viewBox="0 0 20 20"
                                            >
                                                <path 
                                                    fillRule="evenodd" 
                                                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" 
                                                    clipRule="evenodd" 
                                                />
                                            </svg>
                                            <span className="text-gray-700">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <button 
                                onClick={handleNavigate} 
                                className={`w-full py-3 px-6 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${
                                    plan.popular 
                                        ? 'bg-blue-500 hover:bg-blue-600 text-white' 
                                        : 'bg-button hover:bg-opacity-90 text-white'
                                }`}
                            >
                                Choose Plan
                            </button>
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <p className="text-gray-300 mb-4">
                        Need a custom solution? We're here to help.
                    </p>
                    <button 
                        onClick={() => router.push("/contact")}
                        className="text-blue-400 hover:text-blue-300 underline font-semibold"
                    >
                        Contact our sales team
                    </button>
                </div>
            </main>
        </div>
    );
};

export default Pricing;