
"use client";

import { useState } from "react";
import {
  ExternalLink,
  Play,
  ChevronRight,
  Star,
} from "lucide-react";

const demos = [
  {
    title: "Customer Support Agent Version 2",
    description:
      "Interactive AI voice assistant with real-time conversation capabilities and natural language understanding.",
    image: "/image/ai-demos/customer-support-v2.png",
    category: "Assistant",
    type: "Live Demo",
    demoUrl: "#",
    directUrl: "#",
  },
  {
    title: "Customer Support Agent",
    description:
      "Conversational AI interface for customer support and interactive voice experiences.",
    image: "/image/ai-demos/customer-support.png",
    category: "Chat",
    type: "Interactive",
    demoUrl: "#",
    directUrl: "#",
  },
  {
    title: "AI Assistant Hub",
    description:
      "Voice-controlled application interface with command recognition and response system.",
    image: "/image/ai-demos/assistant-hub.png",
    category: "Commands",
    type: "Interactive",
    demoUrl: "#",
    directUrl: "#",
  },
  {
    title: "VoiceScheduler AI",
    description:
      "Enterprise-grade voice AI for intelligent calendar management. Schedule, reschedule, and manage appointments through natural conversations.",
    image: "/image/ai-demos/voice-scheduler.png",
    category: "Scheduling",
    type: "Live Demo",
    demoUrl: "#",
    directUrl: "#",
  },
  {
    title: "AI-Powered Task Management",
    description:
      "Transform your productivity with intelligent task management, seamless collaboration, and AI-powered organization.",
    image: "/image/ai-demos/task-management.png",
    category: "Productivity",
    type: "Interactive",
    demoUrl: "#",
    directUrl: "#",
  },
  {
    title: "Journal AI Agent",
    description:
      "Your intelligent companion for capturing thoughts, organizing ideas, and transforming everyday journaling into meaningful insights.",
    image: "/image/ai-demos/journal-agent.png",
    category: "Personal AI",
    type: "Interactive",
    demoUrl: "#",
    directUrl: "#",
  },
  {
    title: "AI Medical Triage",
    description:
      "Speak directly with our AI medical team for instant triage assessment and healthcare assistance.",
    image: "/image/ai-demos/medical-triage.png",
    category: "Healthcare",
    type: "Live Demo",
    demoUrl: "#",
    directUrl: "#",
  },
];

export default function AutomationDemos() {
  const [favorites, setFavorites] = useState<string[]>([]);

  const toggleFavorite = (title: string) => {
    setFavorites((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    );
  };

  return (
    <section id="automationdemos" className="min-h-screen bg-[#101a2b] text-white py-12 px-5 md:px-8">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Interactive AI Voice Demos
          </h1>
          <p className="text-gray-400 text-sm md:text-base">
            Experience our AI voice applications in action
          </p>
        </div>

        {/* Demo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {demos.map((demo) => {
            const isFavorite = favorites.includes(demo.title);

            return (
              <article
                key={demo.title}
                className="group bg-gradient-to-br from-[#0c1423] to-[#080c15] border border-[#263247] rounded-xl p-5 flex flex-col transition-all duration-300 hover:border-emerald-500/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20"
              >
                {/* Card Header */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <h2 className="text-sm md:text-base font-semibold tracking-tight text-gray-100">
                    {demo.title}
                  </h2>

                  <button
                    type="button"
                    onClick={() => toggleFavorite(demo.title)}
                    aria-label={
                      isFavorite
                        ? "Remove from favorites"
                        : "Add to favorites"
                    }
                    aria-pressed={isFavorite}
                    className="shrink-0 text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    <Star
                      size={19}
                      fill={isFavorite ? "currentColor" : "none"}
                    />
                  </button>
                </div>

                {/* Description */}
                <p className="text-gray-400 text-xs leading-6 line-clamp-2 min-h-12 mb-4">
                  {demo.description}
                </p>

                {/* Category and Type */}
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-emerald-500/10 border border-emerald-500/15 text-emerald-400 text-[10px] font-medium px-3 py-2 rounded-full">
                    {demo.category}
                  </span>

                  <span className="text-gray-500 text-xs">
                    {demo.type}
                  </span>
                </div>

                {/* Screenshot / Preview */}
                <a
                  href={demo.demoUrl}
                  target={demo.demoUrl !== "#" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="relative block w-full aspect-[16/9] bg-[#080d16] border border-[#293447] rounded-lg overflow-hidden mb-3 group/image"
                  aria-label={`Preview ${demo.title}`}
                >
                  <img
                    src={demo.image}
                    alt={`${demo.title} preview`}
                    className="w-full h-full object-cover opacity-80 group-hover/image:opacity-100 group-hover/image:scale-105 transition-all duration-500"
                  />

                  <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover/image:bg-black/30 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400 group-hover/image:bg-emerald-500/30 transition-all">
                      <Play size={19} fill="currentColor" />
                    </div>
                  </div>
                </a>

                {/* Actions */}
                <div className="mt-auto space-y-1.5">
                  <a
                    href={demo.demoUrl}
                    target={demo.demoUrl !== "#" ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-gradient-to-r from-emerald-500 to-green-500 text-[#04130d] text-xs font-semibold hover:from-emerald-400 hover:to-green-400 transition-all duration-300"
                  >
                    Try Demo
                    <ChevronRight size={15} />
                  </a>

                  <a
                    href={demo.directUrl}
                    target={demo.directUrl !== "#" ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-[#141c29] border border-[#303b4d] text-gray-300 text-xs font-medium hover:bg-[#202b3b] hover:border-gray-500 transition-all duration-300"
                  >
                    Open Direct Link
                    <ExternalLink size={12} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Footer */}
        <div className="text-center mt-14">
          <p className="text-gray-500 text-xs">
            Built with AI, automation, and a passion for solving real-world problems.
          </p>
        </div>

      </div>
    </section>
  );
}
