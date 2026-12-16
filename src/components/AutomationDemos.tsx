import {
  AudioLines,
  MessageSquare,
  Mic,
  CalendarClock,
  ListChecks,
  NotebookPen,
  Stethoscope,
} from "lucide-react";

const AutomationDemos = () => {
  const demos = [
    {
      icon: <AudioLines className="text-blue-500" size={32} />,
      title: "Customer Support Agent V2",
      description:
        "A voice assistant that holds real-time conversations in natural language.",
      category: "AI Voice",
    },
    {
      icon: <MessageSquare className="text-green-500" size={32} />,
      title: "Customer Support Agent",
      description: "Conversational customer support, including voice.",
      category: "Customer Support",
    },
    {
      icon: <Mic className="text-purple-500" size={32} />,
      title: "AI Assistant Hub",
      description:
        "A voice-controlled interface that recognizes commands and responds.",
      category: "AI Assistant",
    },
    {
      icon: <CalendarClock className="text-orange-500" size={32} />,
      title: "VoiceScheduler AI",
      description:
        "Manages appointments and calendars through conversation.",
      category: "Scheduling",
    },
    {
      icon: <ListChecks className="text-red-500" size={32} />,
      title: "AI-Powered Task Management",
      description: "Organizes tasks and workflows for daily operations.",
      category: "Productivity",
    },
    {
      icon: <NotebookPen className="text-yellow-500" size={32} />,
      title: "Journal AI Agent",
      description:
        "Captures thoughts, organizes ideas and draws insights from them.",
      category: "Personal AI",
    },
    {
      icon: <Stethoscope className="text-teal-500" size={32} />,
      title: "AI Medical Triage",
      description:
        "Supports preliminary patient triage and healthcare inquiries.",
      category: "Healthcare",
    },
  ];

  return (
    <section id="automationdemos" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">
            AI & Automation Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Seven AI applications built for a single client, covering support,
            scheduling, productivity, journaling and healthcare.
          </p>
        </div>

        <ul className="max-w-4xl mx-auto border-y border-gray-200 divide-y divide-gray-200">
          {demos.map((demo) => (
            <li
              key={demo.title}
              className="flex items-start gap-5 py-7 sm:px-4 transition-colors hover:bg-gray-50"
            >
              <div className="shrink-0 pt-1">{demo.icon}</div>

              <div className="flex-1 sm:flex sm:items-start sm:justify-between sm:gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">
                    {demo.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {demo.description}
                  </p>
                </div>

                <span className="mt-2 sm:mt-1 inline-block shrink-0 text-sm text-gray-500 sm:w-36 sm:text-right">
                  {demo.category}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default AutomationDemos;