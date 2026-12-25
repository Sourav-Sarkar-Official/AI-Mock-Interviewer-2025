import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Cpu,
  Lock,
  Target,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

const values = [
  {
    title: "Tailored to Your Role",
    description:
      "Generic question banks fall short. Every mock interview is generated around your exact job title, experience level, and tech stack.",
    icon: Target,
    border: "border-sky-500",
    iconColor: "text-sky-600",
  },
  {
    title: "Actionable AI Insights",
    description:
      "Compare your spoken or typed answers directly against ideal responses with structured ratings out of 10 and clear improvement tips.",
    icon: Cpu,
    border: "border-emerald-500",
    iconColor: "text-emerald-600",
  },
  {
    title: "Private & Safe Practice",
    description:
      "Build confidence at your own pace. Webcam previews run locally in your browser and are never recorded or uploaded.",
    icon: Lock,
    border: "border-black",
    iconColor: "text-gray-800",
  },
];

const AboutPage = () => {
  return (
    <div className="flex-col w-full pb-24">
      <Container>
        {/* Hero Section */}
        <div className="my-8">
          <h2 className="text-3xl text-center md:text-left md:text-6xl">
            <span className="text-outline font-extrabold md:text-7xl">
              About Us
            </span>
            <span className="text-gray-500 font-extrabold">
              {" "}
              - Empowering candidates
            </span>
            <br />
            with smarter interview preparation
          </h2>
          <p className="mt-4 text-sm md:text-base lg:text-lg text-muted-foreground max-w-3xl">
            AI Interviewer is built for developers, students, and job-seekers
            who want realistic, on-demand interview practice with instant,
            constructive feedback.
          </p>
        </div>

        {/* Stats Strip */}
        <div className="flex flex-wrap w-full items-center justify-center md:justify-end gap-6 md:gap-10 my-10">
          <p className="text-3xl font-semibold text-gray-900 text-center border rounded-xl border-black p-4 min-w-[170px]">
            300+
            <span className="block text-base text-muted-foreground font-normal mt-1">
              Offers Received
            </span>
          </p>
          <p className="text-3xl font-semibold text-gray-900 text-center border rounded-xl border-sky-500 p-4 min-w-[170px]">
            1.2K+
            <span className="block text-base text-muted-foreground font-normal mt-1">
              Interviews Aced
            </span>
          </p>
          <p className="text-3xl font-semibold text-gray-900 text-center border rounded-xl border-emerald-500 p-4 min-w-[170px]">
            24/7
            <span className="block text-base text-muted-foreground font-normal mt-1">
              AI Availability
            </span>
          </p>
        </div>

        {/* Mission Section */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-center my-12">
          <div className="col-span-1 md:col-span-3">
            <img
              src="/assets/img/office.jpg"
              alt="Collaborative workspace"
              className="w-full max-h-96 rounded-xl object-cover shadow-md"
            />
          </div>

          <div className="col-span-1 md:col-span-2 flex flex-col justify-center space-y-4 p-6 border rounded-xl border-green-500 bg-gray-50">
            <div className="flex items-center gap-2 text-emerald-600 font-semibold">
              <Users className="w-5 h-5" />
              <span>Our Mission</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">
              Turn interview anxiety into clarity and confidence
            </h3>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              Preparing for technical and behavioral interviews shouldn&apos;t
              require expensive coaching or guesswork. We combine modern speech
              recognition, structured question generation, and AI evaluation so
              anyone can practice like it&apos;s the real thing.
            </p>
            <ul className="space-y-2 text-sm text-gray-700 pt-1">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                Role-specific technical &amp; behavioral questions
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                Instant side-by-side answer comparison
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                Persistent session history &amp; performance tracking
              </li>
            </ul>
          </div>
        </div>

        {/* Core Values */}
        <div className="py-6 space-y-6">
          <div className="flex items-center gap-2">
            <Award className="w-6 h-6 text-gray-800" />
            <h3 className="tracking-wide text-xl md:text-2xl text-gray-800 font-semibold">
              What Sets Us Apart
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((item) => {
              const Icon = item.icon;
              return (
                <Card
                  key={item.title}
                  className={`p-6 rounded-xl border ${item.border} shadow-sm space-y-3`}
                >
                  <Icon className={`w-7 h-7 ${item.iconColor}`} />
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
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 p-8 rounded-xl border bg-gray-50 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-bold text-gray-900">
              Take the next step in your career journey
            </h3>
            <p className="text-sm md:text-base text-muted-foreground">
              Explore the step-by-step process or jump straight into your first
              mock interview.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/how-it-works">
              <Button variant="outline" size="lg">
                How it Works ?
              </Button>
            </Link>
            <Link to="/generate">
              <Button size="lg" className="gap-2">
                Start Your Interview <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default AboutPage;
