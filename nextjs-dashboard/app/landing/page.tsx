"use client";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-50 to-white flex flex-col items-center justify-center text-center p-8">
      <motion.h1
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-6xl font-bold text-slate-800 mb-4"
      >
        Empower Your Outreach with <span className="text-indigo-600">AURA</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="text-lg text-slate-600 mb-8 max-w-2xl"
      >
        Intelligent campaign automation that helps your business connect, engage,
        and convert with AI-driven insights.
      </motion.p>

      <motion.a
        href="#features"
        whileHover={{ scale: 1.05 }}
        className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium shadow-soft"
      >
        Get Started →
      </motion.a>

      <motion.div
        className="mt-16 w-full h-64 bg-[url('/hero-bg.svg')] bg-no-repeat bg-center bg-contain"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      ></motion.div>
    </main>
  );
}
