'use client';

import { Mail } from "lucide-react";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <main className="bg-gradient-to-br from-[#050B20] via-[#0A102A] to-[#101D46] min-h-screen flex flex-col items-center justify-center px-6 py-12 text-white">
      <motion.div
        className="max-w-2xl text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          AlignMe — Your AI-Powered <span className="text-blue-400">Thinking Partner</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-300 mb-8">
          AlignMe isn’t just a productivity tool. It’s your mirror, coach, and compass — guiding you to live with purpose, one decision at a time.
        </p>
        {/* <form
          className="flex flex-col sm:flex-row gap-3 items-center justify-center"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-3 rounded-full bg-white text-black w-72 max-w-full focus:outline-none"
            required
          />
          <button
            type="submit"
            className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-5 py-3 rounded-full transition"
          >
            <Mail className="w-4 h-4" /> Join Waitlist
          </button>
        </form> */}
         {/* Embed Tally form */}
      <iframe
        src="https://tally.so/r/meWkME"
        width="100%"
        height="450"
        frameBorder="0"
        marginHeight={0}
        marginWidth={0}
        title="AlignMe Waitlist Form"
        className="max-w-lg rounded-lg shadow-lg mx-auto"
      ></iframe>
        <p className="text-sm text-gray-400 mt-4">
          🚀 Be the first to access the future of intentional living.
        </p>
      </motion.div>

      <motion.section
        className="mt-20 max-w-4xl text-left space-y-10"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <FeatureBlock
          title="🎯 Goal Discovery"
          description="Not sure what your life goal is? AlignMe learns from your reflections and helps you define an authentic vision."
        />
        <FeatureBlock
          title="📓 Daily Alignment Check"
          description="Each day, AlignMe shows you if your tasks and thoughts align with your purpose — so you can focus on what matters."
        />
        <FeatureBlock
          title="🧠 AI Insight Engine"
          description="Get personalized prompts and clarity-reflecting feedback on your decisions, tasks, and thoughts."
        />
        <FeatureBlock
          title="🗺️ Life Map Visualization"
          description="See a visual journey of how your habits and thoughts shape your long-term vision — and where you need course correction."
        />
        <FeatureBlock
          title="🧘‍♀️ Minimal, Reflective Design"
          description="Built to calm your mind, not distract it. A clean interface designed to help you reflect deeply, not scroll endlessly."
        />
      </motion.section>
    </main>
  );
}

function FeatureBlock({ title, description }: { title: string; description: string }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-6">
      <h2 className="text-2xl font-semibold text-blue-300 mb-2">{title}</h2>
      <p className="text-gray-300">{description}</p>
    </div>
  );
}
