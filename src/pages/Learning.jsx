import React from "react";
import { Lightbulb, Rocket, ShoppingBag, DollarSign, Globe } from "lucide-react"; 
// npm install lucide-react

const Learning = () => {
  const topics = [
    {
      id: 1,
      icon: <Lightbulb className="text-blue-600 w-10 h-10 mb-3" />,
      title: "Startup Fundamentals",
      desc: "Learn the essential steps to plan, launch, and manage your own business successfully.",
    },
    {
      id: 2,
      icon: <Rocket className="text-green-600 w-10 h-10 mb-3" />,
      title: "Branding & Marketing",
      desc: "Master creative strategies to grow your audience and build a powerful brand presence.",
    },
    {
      id: 3,
      icon: <ShoppingBag className="text-orange-600 w-10 h-10 mb-3" />,
      title: "Product Development & Sourcing",
      desc: "Understand how to develop, source, and design products for your market efficiently.",
    },
    {
      id: 4,
      icon: <DollarSign className="text-purple-600 w-10 h-10 mb-3" />,
      title: "Financial Management",
      desc: "Get confident in managing finances, pricing, and profitability for your business.",
    },
    {
      id: 5,
      icon: <Globe className="text-red-600 w-10 h-10 mb-3" />,
      title: "Scaling & Global Trade",
      desc: "Explore how to expand your business internationally and access new markets.",
    },
  ];

  return (
    <div className="pt-24 px-4 py-16 max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4 text-gray-800">Learning Opportunities</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Gain practical knowledge on starting, managing, and growing your business through curated resources and modern strategies.
        </p>
      </div>

      {/* Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {topics.map((topic) => (
          <div
            key={topic.id}
            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-1 p-6 flex flex-col items-center text-center"
          >
            {topic.icon}
            <h3 className="text-xl font-semibold mb-2 text-gray-800">{topic.title}</h3>
            <p className="text-gray-600">{topic.desc}</p>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div className="text-center mt-16">
        <button className="bg-blue-500 text-green px-8 py-3 rounded-full hover:bg-blue-100 transition transform hover:scale-105">
          Explore More Resources
        </button>
      </div>
    </div>
  );
};

export default Learning;
