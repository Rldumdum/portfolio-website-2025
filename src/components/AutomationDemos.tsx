
"use client";

const clientWork = {
  title: "AI & Automation Solutions",
  subtitle:
    "A collection of AI-powered applications and automation systems developed for a single client engagement.",
  description:
    "Designed and developed intelligent solutions spanning customer support, voice assistance, scheduling, productivity, personal AI, and healthcare workflows.",

  demos: [
    {
      title: "Customer Support Agent V2",
      description:
        "An interactive AI voice assistant with real-time conversation capabilities and natural language understanding.",
      image: "/image/ai-demos/customer-support-v2.png",
      category: "AI Voice",
    },
    {
      title: "Customer Support Agent",
      description:
        "A conversational AI solution for customer support and interactive voice experiences.",
      image: "/image/ai-demos/customer-support.png",
      category: "Customer Support",
    },
    {
      title: "AI Assistant Hub",
      description:
        "A voice-controlled assistant interface with command recognition and intelligent responses.",
      image: "/image/ai-demos/assistant-hub.png",
      category: "AI Assistant",
    },
    {
      title: "VoiceScheduler AI",
      description:
        "An intelligent scheduling assistant for managing appointments and calendars through natural conversations.",
      image: "/image/ai-demos/voice-scheduler.png",
      category: "Scheduling",
    },
    {
      title: "AI-Powered Task Management",
      description:
        "An intelligent productivity application for organizing tasks, managing workflows, and simplifying daily operations.",
      image: "/image/ai-demos/task-management.png",
      category: "Productivity",
    },
    {
      title: "Journal AI Agent",
      description:
        "An AI-powered journaling companion for capturing thoughts, organizing ideas, and generating meaningful insights.",
      image: "/image/ai-demos/journal-agent.png",
      category: "Personal AI",
    },
    {
      title: "AI Medical Triage",
      description:
        "A conversational healthcare assistant designed to support preliminary patient triage and healthcare inquiries.",
      image: "/image/ai-demos/medical-triage.png",
      category: "Healthcare",
    },
  ],
};

export default function AutomationDemos() {
  return (
    <section
      id="client-works"
      className="bg-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            Client Work
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {clientWork.title}
          </h1>

          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {clientWork.subtitle}
          </p>
        </div>

        {/* Client Engagement Overview */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-gray-50 border border-gray-100 rounded-2xl p-7 md:p-9">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
                <span className="text-emerald-700 text-lg font-bold">
                  AI
                </span>
              </div>

              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  AI & Automation Development
                </h2>
                <p className="text-xs text-emerald-700 font-medium">
                  Client Engagement
                </p>
              </div>
            </div>

            <p className="text-gray-600 text-sm leading-7">
              {clientWork.description}
            </p>
          </div>
        </div>

        {/* Application Gallery */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Applications & Solutions
          </h2>

          <p className="text-gray-500 text-sm">
            A closer look at the applications developed during this engagement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {clientWork.demos.map((demo) => (
            <article
              key={demo.title}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              {/* Application Screenshot */}
              <div className="aspect-[16/9] overflow-hidden bg-gray-100">
                <img
                  src={demo.image}
                  alt={`${demo.title} application screenshot`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Application Details */}
              <div className="p-7 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {demo.title}
                </h3>

                <p className="text-sm text-gray-600 leading-7 mb-6 flex-1">
                  {demo.description}
                </p>

                <div className="pt-4 border-t border-gray-100">
                  <span className="inline-flex items-center bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-medium px-3 py-2 rounded-full">
                    {demo.category}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-16">
          <p className="text-sm text-gray-500">
            Delivering practical AI solutions through intelligent automation and software development.
          </p>
        </div>

      </div>
    </section>
  );
}
