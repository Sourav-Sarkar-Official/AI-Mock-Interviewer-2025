import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import {
  ArrowRight,
  BarChart3,
  BrainCircuit,
  ClipboardList,
  Mic,
  ShieldCheck,
  Sparkles,
  Volume2,
} from "lucide-react";
import { Link } from "react-router-dom";

const steps = [
  {
    step: "01",
    title: "Define Your Target Role",
    description:
      "Enter the job title, job description, years of experience, and tech stack you are preparing for. Our form tailors the entire session to your exact career goal.",
    icon: ClipboardList,
    accent: "border-sky-500",
    iconColor: "text-sky-600",
  },
  {
    step: "02",
    title: "AI Generates Custom Questions",
    description:
      "Powered by Google Gemini AI, the platform creates 5 relevant technical and behavioral questions along with benchmark ideal answers.",
    icon: BrainCircuit,
    accent: "border-emerald-500",
    iconColor: "text-emerald-600",
  },
  {
    step: "03",
    title: "Practice with Voice or Text",
    description:
      "Listen to each question via text-to-speech, optionally enable your webcam preview, and respond naturally using live speech-to-text or typed answers.",
    icon: Mic,
    accent: "border-purple-500",
    iconColor: "text-purple-600",
  },
  {
    step: "04",
    title: "Review Detailed Feedback & Ratings",
    description:
      "Each response is evaluated against the expected answer with a 1–10 rating, actionable improvement tips, and an overall interview score saved to your dashboard.",
    icon: BarChart3,
    accent: "border-amber-500",
    iconColor: "text-amber-600",
  },
];

const highlights = [
  {
    title: "Speech & Text Flexibility",
    description:
      "Practice speaking out loud with real-time transcription or switch to typing mode whenever you prefer.",
    icon: Volume2,
  },
  {
    title: "Privacy-First Webcam",
    description:
      "Your webcam preview helps simulate real interview conditions—your video is never recorded or stored.",
    icon: ShieldCheck,
  },
  {
    title: "Saved Interview History",
    description:
      "Revisit past mock interviews, re-read expected answers, and track your ratings over time from your dashboard.",
    icon: Sparkles,
  },
];

const HowItWorksPage = () => {
  return (
    <div className="flex-col w-full pb-24">
      <Container>
        {/* Hero Section */}
        <div className="my-8">
          <h2 className="text-3xl text-center md:text-left md:text-6xl">
            <span className="text-outline font-extrabold md:text-7xl">
              How it Works ?
            </span>
            <span className="text-gray-500 font-extrabold">
              {" "}
              - Four simple steps
            </span>
            <br />
            to master your next interview
          </h2>
          <p className="mt-4 text-sm md:text-base lg:text-lg text-muted-foreground max-w-3xl">
            From setting up your target job profile to receiving AI-powered
            ratings and feedback, here is how AI Interviewer helps you prepare
            smarter and build confidence.
          </p>
        </div>

        {/* 4-Step Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.step}
                className={`p-6 rounded-xl border ${item.accent} shadow-sm hover:shadow-md transition-shadow space-y-4`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-gray-100">
                      <Icon className={`w-6 h-6 ${item.iconColor}`} />
                    </div>
                    <span className="text-sm font-semibold text-muted-foreground">
                      Step {item.step}
                    </span>
                  </div>
                </div>

                <CardTitle className="text-xl text-gray-900">
                  {item.title}
                </CardTitle>
                <CardDescription className="text-sm md:text-base text-neutral-600 leading-relaxed">
                  {item.description}
                </CardDescription>
              </Card>
            );
          })}
        </div>

        {/* Key Features Section */}
        <div className="py-8 space-y-6">
          <h3 className="tracking-wide text-xl md:text-2xl text-gray-800 font-semibold">
            Built for realistic, stress-free practice
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {highlights.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="p-6 rounded-xl border bg-gray-50 space-y-3"
                >
                  <Icon className="w-6 h-6 text-emerald-600" />
                  <h4 className="text-lg font-semibold text-gray-900">
                    {feature.title}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="mt-10 p-8 rounded-xl border border-green-500 bg-gray-50 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-bold text-gray-900">
              Ready to test your skills?
            </h3>
            <p className="text-sm md:text-base text-muted-foreground">
              Create a personalized mock interview in seconds and get instant AI
              feedback on your answers.
            </p>
          </div>
          <Link to="/generate">
            <Button size="lg" className="gap-2">
              Start Your Interview <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </Container>
    </div>
  );
};

export default HowItWorksPage;
