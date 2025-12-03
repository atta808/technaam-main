"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Globe, Cpu, Check } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#020617] text-white selection:bg-indigo-500 selection:text-white font-sans">
      {/* 1. NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-[#020617]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tighter">
            TECH<span className="text-indigo-500">NAAM</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
            <a href="#" className="hover:text-white transition-colors">
              Solutions
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Pricing
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Contact
            </a>
          </div>
          <button className="bg-white text-black px-5 py-2 rounded-full font-bold text-sm hover:bg-cyan-400 transition-colors">
            Get Started
          </button>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center mt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            The Future of Digital Identity is Here
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-bold tracking-tight mb-8 leading-tight"
          >
            Digital Identity <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-cyan-400">
              Reimagined.
            </span>
          </motion.h1>

          {/* 🟢 YOUR NEW POWERFUL HEADLINE */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10"
          >
            TechNaam empowers professionals across every industry. From Smart
            Digital Identity to AI-Driven Business Automation.
          </motion.p>

          {/* Linked Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col md:flex-row gap-4 justify-center"
          >
            {/* Button 1: Goes to the App Login/Home */}
            <a 
              href="https://card.technaam.com" 
              target="_blank" 
              className="px-8 py-4 bg-indigo-600 rounded-full font-bold text-lg hover:bg-indigo-500 transition-all flex items-center justify-center gap-2 group text-white"
            >
              Explore Our Apps
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>

            {/* Button 2: Goes to YOUR Live Card as a Demo */}
            <a 
              href="https://card.technaam.com/card/923226616029" 
              target="_blank" 
              className="px-8 py-4 bg-white/5 border border-white/10 rounded-full font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center text-white"
            >
              View Demo
            </a>
          </motion.div>

        {/* 3. FEATURE GRID */}
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6 mt-32">
          <FeatureCard
            icon={<Shield className="text-indigo-400" size={32} />}
            title="Secure Identity"
            desc="Bank-grade encryption for all your digital visiting cards and business data."
          />
          <FeatureCard
            icon={<Cpu className="text-cyan-400" size={32} />}
            title="AI Automation"
            desc="Draft legal documents and business contracts in seconds using our proprietary AI."
          />
          <FeatureCard
            icon={<Globe className="text-purple-400" size={32} />}
            title="Global Reach"
            desc="Connect with clients worldwide through our seamless web platform."
          />
        </div>

        {/* 4. PRICING SECTION (New) */}
        <div className="max-w-7xl mx-auto mt-32 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-16">
            Simple, Transparent Pricing
          </h2>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Plan */}
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 text-left">
              <h3 className="text-2xl font-bold mb-2">Starter</h3>
              <p className="text-slate-400 mb-6">Perfect for individuals.</p>
              <div className="text-4xl font-bold mb-6">Free</div>
              <ul className="space-y-4 mb-8 text-slate-300">
                <li className="flex gap-3">
                  <Check className="text-indigo-500" /> Digital Visiting Card
                </li>
                <li className="flex gap-3">
                  <Check className="text-indigo-500" /> Basic Profile Sharing
                </li>
                <li className="flex gap-3">
                  <Check className="text-indigo-500" /> 1 AI Draft / Month
                </li>
              </ul>
              <button className="w-full py-4 rounded-xl border border-white/20 hover:bg-white/10 font-bold transition-all">
                Get Started
              </button>
            </div>

            {/* Pro Plan */}
            <div className="p-8 rounded-3xl bg-indigo-600 border border-indigo-400 text-left relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-white text-indigo-900 text-xs font-bold px-3 py-1 rounded-bl-xl">
                POPULAR
              </div>
              <h3 className="text-2xl font-bold mb-2">Professional</h3>
              <p className="text-indigo-200 mb-6">
                For serious business growth.
              </p>
              <div className="text-4xl font-bold mb-6">
                Rs. 1,000{" "}
                <span className="text-lg font-normal opacity-70">/ year</span>
              </div>
              <ul className="space-y-4 mb-8 text-white">
                <li className="flex gap-3">
                  <Check className="text-white" /> Custom Domain Link
                </li>
                <li className="flex gap-3">
                  <Check className="text-white" /> Banking & Social Integrations
                </li>
                <li className="flex gap-3">
                  <Check className="text-white" /> Unlimited AI Drafting
                </li>
                <li className="flex gap-3">
                  <Check className="text-white" /> 24/7 Priority Support
                </li>
              </ul>
              <button className="w-full py-4 rounded-xl bg-white text-indigo-900 font-bold hover:bg-slate-100 transition-all">
                Upgrade to Pro
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* 5. FOOTER (New) */}
      <footer className="border-t border-white/10 bg-[#020617] mt-20 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-2xl font-bold tracking-tighter">
            TECH<span className="text-indigo-500">NAAM</span>
          </div>
          <div className="text-slate-500 text-sm">
            © 2025 TechNaam Inc. All rights reserved.
          </div>
          <div className="flex gap-6 text-slate-400">
            <a href="#" className="hover:text-white">
              Privacy
            </a>
            <a href="#" className="hover:text-white">
              Terms
            </a>
            <a href="#" className="hover:text-white">
              Twitter
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Helper Component
function FeatureCard({ icon, title, desc }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-indigo-500/50 transition-colors"
    >
      <div className="mb-6 p-4 rounded-2xl bg-white/5 w-fit">{icon}</div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-slate-400 leading-relaxed">{desc}</p>
    </motion.div>
  );
}
